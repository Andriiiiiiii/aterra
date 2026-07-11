const express = require("express");
const multer = require("multer");
const bcrypt = require("bcrypt");
const sharp = require("sharp");
const crypto = require("node:crypto");
const fs = require("node:fs");
const path = require("node:path");
const { validateContent } = require("./content-schema");

const explicitEnvFile = process.env.CMS_ENV_FILE;
if (explicitEnvFile) {
  require("dotenv").config({ path: explicitEnvFile, quiet: true });
} else if (process.env.NODE_ENV !== "production") {
  require("dotenv").config({ path: path.join(__dirname, ".env.local"), quiet: true });
}

const ROOT = path.resolve(__dirname, "..");

const PASSWORD_HASH = process.env.CMS_PASSWORD_HASH || "";
const DATA_FILE = process.env.CMS_DATA_FILE || path.join(ROOT, "cms-data", "content.json");
const UPLOADS_DIR = process.env.CMS_UPLOADS_DIR || path.join(ROOT, "cms-data", "uploads");
const CONTENT_BACKUP_FILE = `${DATA_FILE}.bak`;

function readBoundedInteger(name, fallback, min, max) {
  const raw = process.env[name];
  if (raw === undefined || raw === "") return fallback;
  const parsed = Number.parseInt(raw, 10);
  if (!Number.isFinite(parsed) || String(parsed) !== String(raw).trim() || parsed < min || parsed > max) {
    console.error(`ERROR: ${name} must be an integer between ${min} and ${max}.`);
    process.exit(1);
  }
  return parsed;
}

const PORT = readBoundedInteger("CMS_PORT", 3456, 1, 65_535);
const TOKEN_TTL_MS = readBoundedInteger("CMS_TOKEN_TTL_MS", 8 * 60 * 60 * 1000, 60_000, 7 * 24 * 60 * 60 * 1000);
const MAX_UPLOAD_BYTES = readBoundedInteger("CMS_MAX_UPLOAD_BYTES", 20 * 1024 * 1024, 1024, 50 * 1024 * 1024);
const IMAGE_MAX_EDGE = readBoundedInteger("CMS_IMAGE_MAX_EDGE", 2400, 320, 8_000);
const IMAGE_QUALITY = readBoundedInteger("CMS_IMAGE_QUALITY", 84, 30, 100);
const MAX_INPUT_PIXELS = readBoundedInteger("CMS_MAX_INPUT_PIXELS", 50_000_000, 1_000_000, 100_000_000);
const MAX_UPLOAD_CONCURRENCY = readBoundedInteger("CMS_MAX_UPLOAD_CONCURRENCY", 2, 1, 8);
const ORPHAN_GRACE_MS = readBoundedInteger("CMS_ORPHAN_GRACE_MS", 24 * 60 * 60 * 1000, 60_000, 30 * 24 * 60 * 60 * 1000);
const ORPHAN_SCAN_INTERVAL_MS = readBoundedInteger("CMS_ORPHAN_SCAN_INTERVAL_MS", 60 * 60 * 1000, 60_000, 24 * 60 * 60 * 1000);
const LOGIN_WINDOW_MS = readBoundedInteger("CMS_LOGIN_WINDOW_MS", 15 * 60 * 1000, 60_000, 24 * 60 * 60 * 1000);
const LOGIN_MAX_ATTEMPTS = readBoundedInteger("CMS_LOGIN_MAX_ATTEMPTS", 5, 1, 100);
const ALLOWED_IMAGE_FORMATS = new Set(["jpeg", "png", "webp", "gif"]);
const ALLOWED_IMAGE_MIME_TYPES = new Set(["image/jpeg", "image/png", "image/webp", "image/gif"]);

if (!PASSWORD_HASH) {
  console.error("ERROR: CMS_PASSWORD_HASH env var is not set.");
  console.error("Generate it with: node -e \"require('bcrypt').hash('YOUR_PASSWORD', 12).then(console.log)\"");
  process.exit(1);
}

const passwordHashMatch = /^\$2[aby]\$(\d{2})\$/.exec(PASSWORD_HASH);
if (!passwordHashMatch || (process.env.NODE_ENV === "production" && Number(passwordHashMatch[1]) < 10)) {
  console.error("ERROR: CMS_PASSWORD_HASH must be a valid bcrypt hash with cost 10 or higher in production.");
  process.exit(1);
}

fs.mkdirSync(path.dirname(DATA_FILE), { recursive: true });
fs.mkdirSync(UPLOADS_DIR, { recursive: true });

const tokens = new Map();
const loginAttempts = new Map();
let contentCache = null;
let activeUploads = 0;

function getRevision(raw) {
  return `"${crypto.createHash("sha256").update(raw).digest("hex")}"`;
}

function readJsonFile(filepath) {
  const stats = fs.statSync(filepath);
  if (
    filepath === DATA_FILE
    && contentCache
    && contentCache.mtimeMs === stats.mtimeMs
    && contentCache.size === stats.size
  ) {
    return contentCache.value;
  }

  const raw = fs.readFileSync(filepath, "utf8");
  const value = { data: JSON.parse(raw), raw, revision: getRevision(raw) };
  if (filepath === DATA_FILE) {
    contentCache = { mtimeMs: stats.mtimeMs, size: stats.size, value };
  }
  return value;
}

function readContent() {
  if (!fs.existsSync(DATA_FILE)) {
    if (fs.existsSync(CONTENT_BACKUP_FILE)) {
      console.warn("Primary CMS content is missing; serving the latest backup.");
      const backup = readJsonFile(CONTENT_BACKUP_FILE);
      const validationError = validateContent(backup.data);
      if (validationError) throw new Error(`CMS backup validation failed: ${validationError}`);
      return { ...backup, recovered: true };
    }
    throw new Error("CMS content file does not exist");
  }

  try {
    const primary = readJsonFile(DATA_FILE);
    const validationError = validateContent(primary.data);
    if (validationError) throw new Error(`CMS content validation failed: ${validationError}`);
    return primary;
  } catch (error) {
    console.error(`Failed to read CMS content: ${error.message}`);
    if (fs.existsSync(CONTENT_BACKUP_FILE)) {
      console.warn("Serving the latest CMS backup instead.");
      const backup = readJsonFile(CONTENT_BACKUP_FILE);
      const validationError = validateContent(backup.data);
      if (validationError) throw new Error(`CMS backup validation failed: ${validationError}`);
      return { ...backup, recovered: true };
    }
    throw error;
  }
}

function contentReferencesValue(value, target) {
  if (value === target) return true;
  if (Array.isArray(value)) return value.some((item) => contentReferencesValue(item, target));
  if (value && typeof value === "object") {
    return Object.values(value).some((item) => contentReferencesValue(item, target));
  }
  return false;
}

function fsyncDirectory(directory) {
  let descriptor;
  try {
    descriptor = fs.openSync(directory, "r");
    fs.fsyncSync(descriptor);
  } finally {
    if (descriptor !== undefined) fs.closeSync(descriptor);
  }
}

function writeFileAtomic(filepath, data, mode = 0o640) {
  const temporaryFile = `${filepath}.${process.pid}.${Date.now()}.${crypto.randomBytes(4).toString("hex")}.tmp`;
  let descriptor;
  try {
    descriptor = fs.openSync(temporaryFile, "wx", mode);
    fs.writeFileSync(descriptor, data);
    fs.fsyncSync(descriptor);
    fs.closeSync(descriptor);
    descriptor = undefined;
    fs.renameSync(temporaryFile, filepath);
    fsyncDirectory(path.dirname(filepath));
  } finally {
    if (descriptor !== undefined) fs.closeSync(descriptor);
    if (fs.existsSync(temporaryFile)) fs.unlinkSync(temporaryFile);
  }
}

function writeContentAtomic(content, { preserveBackup = false } = {}) {
  const serialized = JSON.stringify(content, null, 2);
  if (!preserveBackup && fs.existsSync(DATA_FILE)) {
    writeFileAtomic(CONTENT_BACKUP_FILE, fs.readFileSync(DATA_FILE));
  }
  writeFileAtomic(DATA_FILE, serialized);

  contentCache = null;
  return { serialized, revision: getRevision(serialized) };
}

function createToken() {
  const token = crypto.randomBytes(32).toString("hex");
  tokens.set(token, Date.now() + TOKEN_TTL_MS);
  return token;
}

function isValidToken(token) {
  if (!token) return false;
  const expiresAt = tokens.get(token);
  if (!expiresAt) return false;
  if (Date.now() > expiresAt) {
    tokens.delete(token);
    return false;
  }
  return true;
}

function authMiddleware(req, res, next) {
  const token = req.headers["x-cms-token"];
  if (!isValidToken(token)) {
    return res.status(401).json({ error: "Unauthorized" });
  }
  return next();
}

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: MAX_UPLOAD_BYTES, files: 1, fields: 0, parts: 2 },
  fileFilter(_req, file, cb) {
    if (ALLOWED_IMAGE_MIME_TYPES.has(file.mimetype)) {
      cb(null, true);
      return;
    }
    cb(new Error("Only JPEG, PNG, WebP and GIF images are allowed"));
  },
});

function runSingleUpload(req, res) {
  return new Promise((resolve, reject) => {
    upload.single("file")(req, res, (error) => {
      if (error) reject(error);
      else resolve();
    });
  });
}

async function optimizeUploadedImage(file) {
  const inputOptions = {
    animated: true,
    failOn: "error",
    limitInputPixels: MAX_INPUT_PIXELS,
  };
  let metadata;
  let data;
  let info;
  try {
    metadata = await sharp(file.buffer, inputOptions).metadata();
    if (!metadata.format || !ALLOWED_IMAGE_FORMATS.has(metadata.format)) {
      const error = new Error("Unsupported or invalid image");
      error.isCmsInputError = true;
      throw error;
    }

    const frameHeight = metadata.pageHeight || metadata.height || 0;
    let pipeline = sharp(file.buffer, inputOptions).rotate();
    if ((metadata.width || 0) > IMAGE_MAX_EDGE || frameHeight > IMAGE_MAX_EDGE) {
      pipeline = pipeline.resize({
        width: IMAGE_MAX_EDGE,
        height: IMAGE_MAX_EDGE,
        fit: "inside",
        withoutEnlargement: true,
      });
    }

    ({ data, info } = await pipeline
      .webp({
        quality: IMAGE_QUALITY,
        alphaQuality: 90,
        effort: 4,
        smartSubsample: true,
      })
      .toBuffer({ resolveWithObject: true }));
  } catch (error) {
    error.isCmsInputError = true;
    throw error;
  }

  const digest = crypto.createHash("sha256").update(data).digest("hex").slice(0, 32);
  const filename = `${digest}.webp`;
  const filepath = path.join(UPLOADS_DIR, filename);
  if (!fs.existsSync(filepath)) {
    try {
      writeFileAtomic(filepath, data);
    } catch (error) {
      if (error.code !== "EEXIST") throw error;
    }
  }

  return {
    src: `/cms-uploads/${filename}`,
    width: info.width,
    height: info.pageHeight || info.height,
    bytes: data.length,
  };
}

function getLoginAttemptState(clientKey) {
  const current = loginAttempts.get(clientKey);
  if (!current || current.resetAt <= Date.now()) {
    loginAttempts.delete(clientKey);
    return null;
  }
  return current;
}

function recordFailedLogin(clientKey) {
  const current = getLoginAttemptState(clientKey) || {
    count: 0,
    resetAt: Date.now() + LOGIN_WINDOW_MS,
  };
  current.count += 1;
  loginAttempts.set(clientKey, current);
  return current;
}

function retryAfterSeconds(attemptState) {
  return Math.max(1, Math.ceil((attemptState.resetAt - Date.now()) / 1000));
}

const UPLOAD_SOURCE_PATTERN = /^\/cms-uploads\/([a-f0-9]{32}\.webp)$/;
const UPLOAD_FILENAME_PATTERN = /^[a-f0-9]{32}\.webp$/;

function collectUploadReferences(value, references = new Set()) {
  if (typeof value === "string") {
    const match = UPLOAD_SOURCE_PATTERN.exec(value);
    if (match) references.add(match[1]);
    return references;
  }
  if (Array.isArray(value)) {
    value.forEach((item) => collectUploadReferences(item, references));
    return references;
  }
  if (value && typeof value === "object") {
    Object.values(value).forEach((item) => collectUploadReferences(item, references));
  }
  return references;
}

function getProtectedUploadFilenames() {
  const references = collectUploadReferences(readContent().data);
  if (fs.existsSync(CONTENT_BACKUP_FILE)) {
    try {
      collectUploadReferences(readJsonFile(CONTENT_BACKUP_FILE).data, references);
    } catch (error) {
      console.warn(`Unable to inspect CMS backup uploads: ${error.message}`);
    }
  }
  return references;
}

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function cleanupStaleTemporaryFiles() {
  const cutoff = Date.now() - ORPHAN_GRACE_MS;
  const dataBasenames = [path.basename(DATA_FILE), path.basename(CONTENT_BACKUP_FILE)]
    .map(escapeRegExp)
    .join("|");
  const locations = [
    {
      directory: path.dirname(DATA_FILE),
      pattern: new RegExp(`^(?:${dataBasenames})\\.\\d+\\.\\d+\\.[a-f0-9]{8}\\.tmp$`),
    },
    {
      directory: UPLOADS_DIR,
      pattern: /^[a-f0-9]{32}\.webp\.\d+\.\d+\.[a-f0-9]{8}\.tmp$/,
    },
  ];

  for (const { directory, pattern } of locations) {
    let entries;
    try {
      entries = fs.readdirSync(directory, { withFileTypes: true });
    } catch (error) {
      console.warn(`Unable to inspect temporary files in ${directory}: ${error.message}`);
      continue;
    }
    for (const entry of entries) {
      if (!entry.isFile() || !pattern.test(entry.name)) continue;
      const filepath = path.join(directory, entry.name);
      try {
        if (fs.statSync(filepath).mtimeMs <= cutoff) fs.unlinkSync(filepath);
      } catch (error) {
        if (error.code !== "ENOENT") console.warn(`Failed to remove stale temporary file ${entry.name}: ${error.message}`);
      }
    }
  }
}

function cleanupOrphanUploads() {
  cleanupStaleTemporaryFiles();
  let protectedFilenames;
  try {
    protectedFilenames = getProtectedUploadFilenames();
  } catch (error) {
    console.warn(`Skipped orphan upload cleanup: ${error.message}`);
    return;
  }

  const cutoff = Date.now() - ORPHAN_GRACE_MS;
  let uploadEntries;
  try {
    uploadEntries = fs.readdirSync(UPLOADS_DIR, { withFileTypes: true });
  } catch (error) {
    console.warn(`Unable to inspect CMS uploads: ${error.message}`);
    return;
  }
  for (const entry of uploadEntries) {
    if (!entry.isFile() || !UPLOAD_FILENAME_PATTERN.test(entry.name) || protectedFilenames.has(entry.name)) continue;
    const filepath = path.join(UPLOADS_DIR, entry.name);
    try {
      if (fs.statSync(filepath).mtimeMs <= cutoff) fs.unlinkSync(filepath);
    } catch (error) {
      if (error.code !== "ENOENT") console.warn(`Failed to remove orphan upload ${entry.name}: ${error.message}`);
    }
  }
}

function ensureStorageReady() {
  const requiredAccess = fs.constants.R_OK | fs.constants.W_OK;
  fs.accessSync(path.dirname(DATA_FILE), requiredAccess);
  fs.accessSync(UPLOADS_DIR, requiredAccess);
  if (fs.existsSync(DATA_FILE)) fs.accessSync(DATA_FILE, fs.constants.R_OK);
  return readContent();
}

const app = express();

app.disable("x-powered-by");
app.set("trust proxy", "loopback");
app.use("/api/cms", (_req, res, next) => {
  res.set("Cache-Control", "no-store");
  res.set("X-Content-Type-Options", "nosniff");
  res.set("Referrer-Policy", "no-referrer");
  next();
});
app.use(express.json({ limit: "4mb" }));
app.use("/cms-uploads", express.static(UPLOADS_DIR, {
  fallthrough: false,
  immutable: true,
  maxAge: "1y",
  setHeaders(res) {
    res.set("X-Content-Type-Options", "nosniff");
    res.set("Cross-Origin-Resource-Policy", "same-origin");
  },
}));

app.get("/api/cms/health", (_req, res) => {
  try {
    const content = ensureStorageReady();
    if (content.recovered) {
      res.status(503).json({ ok: false, degraded: true, error: "CMS is serving recovered backup content" });
      return;
    }
    res.json({ ok: true });
  } catch (error) {
    console.error(`CMS health check failed: ${error.message}`);
    res.status(503).json({ ok: false, error: "CMS storage is not ready" });
  }
});

app.post("/api/cms/login", async (req, res) => {
  const { password } = req.body || {};
  if (!password) return res.status(400).json({ error: "Password required" });
  if (typeof password !== "string" || password.length > 512) {
    return res.status(400).json({ error: "Invalid password" });
  }

  const clientKey = req.ip || req.socket.remoteAddress || "unknown";
  const attemptState = getLoginAttemptState(clientKey);
  if (attemptState?.count >= LOGIN_MAX_ATTEMPTS) {
    res.set("Retry-After", String(retryAfterSeconds(attemptState)));
    return res.status(429).json({ error: "Too many login attempts. Try again later." });
  }

  try {
    const isValid = await bcrypt.compare(String(password), PASSWORD_HASH);
    if (!isValid) {
      const failedState = recordFailedLogin(clientKey);
      if (failedState.count >= LOGIN_MAX_ATTEMPTS) {
        res.set("Retry-After", String(retryAfterSeconds(failedState)));
      }
      return res.status(401).json({ error: "Invalid password" });
    }
  } catch (error) {
    console.error(`CMS login failed: ${error.message}`);
    return res.status(500).json({ error: "Login is unavailable" });
  }

  loginAttempts.delete(clientKey);
  return res.json({ token: createToken() });
});

app.post("/api/cms/logout", authMiddleware, (req, res) => {
  const token = req.headers["x-cms-token"];
  tokens.delete(token);
  res.json({ ok: true });
});

app.get("/api/cms/session", authMiddleware, (_req, res) => {
  res.json({ ok: true });
});

app.get("/api/cms/content", (_req, res) => {
  try {
    const content = readContent();
    res.set("ETag", content.revision);
    res.set("Cache-Control", "no-store");
    if (content.recovered) res.set("X-CMS-Recovered", "backup");
    res.json(content.data);
  } catch (error) {
    res.status(500).json({ error: "Failed to read content" });
  }
});

app.put("/api/cms/content", authMiddleware, (req, res) => {
  try {
    const validationError = validateContent(req.body);
    if (validationError) {
      res.status(400).json({ error: validationError });
      return;
    }

    const expectedRevision = req.headers["if-match"];
    if (!expectedRevision) {
      res.status(428).json({ error: "If-Match header is required" });
      return;
    }
    const currentContent = readContent();
    if (expectedRevision !== currentContent.revision) {
      res.status(409).json({ error: "Content was changed by another editor" });
      return;
    }

    const saved = writeContentAtomic(req.body, {
      preserveBackup: Boolean(currentContent.recovered),
    });
    res.set("ETag", saved.revision);
    res.json({ ok: true });
    setImmediate(cleanupOrphanUploads);
  } catch (error) {
    console.error(`Failed to save CMS content: ${error.message}`);
    res.status(500).json({ error: "Failed to save content" });
  }
});

app.post("/api/cms/upload", authMiddleware, async (req, res) => {
  if (activeUploads >= MAX_UPLOAD_CONCURRENCY) {
    res.set("Retry-After", "2");
    return res.status(429).json({ error: "Image processing is busy. Try again shortly." });
  }

  activeUploads += 1;
  try {
    await runSingleUpload(req, res);
    if (!req.file) return res.status(400).json({ error: "No file" });
    const optimized = await optimizeUploadedImage(req.file);
    return res.status(201).json(optimized);
  } catch (error) {
    if (error instanceof multer.MulterError || error.isCmsInputError || error.message.startsWith("Only JPEG")) {
      console.warn(`Rejected CMS upload: ${error.message}`);
      return res.status(400).json({ error: "Invalid image or upload limits exceeded" });
    }
    console.error(`CMS upload failed: ${error.message}`);
    return res.status(500).json({ error: "Failed to store image" });
  } finally {
    activeUploads -= 1;
  }
});

app.delete("/api/cms/upload", authMiddleware, (req, res) => {
  const { src } = req.body || {};
  const sourceMatch = typeof src === "string" ? UPLOAD_SOURCE_PATTERN.exec(src) : null;
  if (!sourceMatch) {
    return res.status(400).json({ error: "Invalid src" });
  }

  const filename = sourceMatch[1];
  const filepath = path.join(UPLOADS_DIR, filename);
  try {
    const currentReferences = collectUploadReferences(readContent().data);
    if (currentReferences.has(filename)) {
      res.status(409).json({ error: "Image is still used by CMS content" });
      return;
    }
    if (fs.existsSync(CONTENT_BACKUP_FILE)) {
      const backupReferences = collectUploadReferences(readJsonFile(CONTENT_BACKUP_FILE).data);
      if (backupReferences.has(filename)) {
        res.status(202).json({ ok: true, deferred: true });
        return;
      }
    }
    if (fs.existsSync(filepath)) {
      fs.unlinkSync(filepath);
    }
    res.json({ ok: true });
  } catch (error) {
    console.error(`Failed to delete CMS upload: ${error.message}`);
    res.status(500).json({ error: "Failed to delete file" });
  }
});

app.use((req, res) => {
  res.status(404).json({ error: "Not found" });
});

app.use((error, _req, res, _next) => {
  if (error instanceof SyntaxError && (error.type === "entity.parse" || error.status === 400)) {
    res.status(400).json({ error: "Invalid JSON" });
    return;
  }
  if (error?.status === 404) {
    res.status(404).json({ error: "Not found" });
    return;
  }
  if (Number.isInteger(error?.status) && error.status >= 400 && error.status < 500) {
    res.status(error.status).json({
      error: error.status === 413 ? "Request body is too large" : "Invalid request",
    });
    return;
  }
  console.error(`Unhandled CMS request error: ${error?.message || error}`);
  res.status(500).json({ error: "Internal server error" });
});

const cleanupInterval = setInterval(() => {
  const now = Date.now();
  tokens.forEach((expiresAt, token) => {
    if (expiresAt <= now) tokens.delete(token);
  });
  loginAttempts.forEach((attemptState, clientKey) => {
    if (attemptState.resetAt <= now) loginAttempts.delete(clientKey);
  });
}, 15 * 60 * 1000);
cleanupInterval.unref();

const orphanCleanupInterval = setInterval(cleanupOrphanUploads, ORPHAN_SCAN_INTERVAL_MS);
orphanCleanupInterval.unref();
const startupCleanup = setTimeout(cleanupOrphanUploads, 1_000);
startupCleanup.unref();

const server = app.listen(PORT, "127.0.0.1", () => {
  console.log(`CMS API server running on http://127.0.0.1:${PORT}`);
});

server.requestTimeout = 30_000;
server.headersTimeout = 35_000;
server.keepAliveTimeout = 5_000;

function shutdown(signal) {
  console.log(`Received ${signal}, stopping CMS API server.`);
  clearInterval(cleanupInterval);
  clearInterval(orphanCleanupInterval);
  clearTimeout(startupCleanup);
  const forceCloseTimeout = setTimeout(() => {
    console.error("CMS API graceful shutdown timed out; closing active connections.");
    server.closeAllConnections();
    process.exitCode = 1;
  }, 10_000);
  forceCloseTimeout.unref();
  server.closeIdleConnections();
  server.close((error) => {
    clearTimeout(forceCloseTimeout);
    if (error) {
      console.error(error);
      process.exitCode = 1;
    }
  });
}

process.once("SIGTERM", () => shutdown("SIGTERM"));
process.once("SIGINT", () => shutdown("SIGINT"));
