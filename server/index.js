const express = require("express");
const cors = require("cors");
const multer = require("multer");
const bcrypt = require("bcrypt");
const crypto = require("node:crypto");
const fs = require("node:fs");
const path = require("node:path");

const ROOT = path.resolve(__dirname, "..");

const PORT = process.env.CMS_PORT || 3456;
const PASSWORD_HASH = process.env.CMS_PASSWORD_HASH || "";
const DATA_FILE = process.env.CMS_DATA_FILE || path.join(ROOT, "cms-data", "content.json");
const UPLOADS_DIR = process.env.CMS_UPLOADS_DIR || path.join(ROOT, "dist", "cms-uploads");
const TOKEN_TTL_MS = 8 * 60 * 60 * 1000;

if (!PASSWORD_HASH) {
  console.error("ERROR: CMS_PASSWORD_HASH env var is not set.");
  console.error("Generate it with: node -e \"require('bcrypt').hash('YOUR_PASSWORD', 12).then(console.log)\"");
  process.exit(1);
}

fs.mkdirSync(path.dirname(DATA_FILE), { recursive: true });
fs.mkdirSync(UPLOADS_DIR, { recursive: true });

const tokens = new Map();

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
  const token = req.headers["x-cms-token"] || req.query.token;
  if (!isValidToken(token)) {
    return res.status(401).json({ error: "Unauthorized" });
  }
  next();
}

const upload = multer({
  storage: multer.diskStorage({
    destination(_req, _file, cb) {
      cb(null, UPLOADS_DIR);
    },
    filename(_req, file, cb) {
      const ext = path.extname(file.originalname).toLowerCase() || ".bin";
      cb(null, `${crypto.randomBytes(16).toString("hex")}${ext}`);
    },
  }),
  limits: { fileSize: 20 * 1024 * 1024 },
  fileFilter(_req, file, cb) {
    if (file.mimetype.startsWith("image/")) {
      cb(null, true);
      return;
    }
    cb(new Error("Only images allowed"));
  },
});

const app = express();

app.use(cors({
  origin: true,
  allowedHeaders: ["Content-Type", "x-cms-token"],
}));
app.use(express.json({ limit: "4mb" }));
app.use("/cms-uploads", express.static(UPLOADS_DIR));

app.get("/api/cms/health", (_req, res) => {
  res.json({ ok: true });
});

app.post("/api/cms/login", async (req, res) => {
  const { password } = req.body || {};
  if (!password) return res.status(400).json({ error: "Password required" });

  const isValid = await bcrypt.compare(String(password), PASSWORD_HASH);
  if (!isValid) return res.status(401).json({ error: "Invalid password" });

  res.json({ token: createToken() });
});

app.post("/api/cms/logout", authMiddleware, (req, res) => {
  const token = req.headers["x-cms-token"];
  tokens.delete(token);
  res.json({ ok: true });
});

app.get("/api/cms/content", (_req, res) => {
  try {
    if (!fs.existsSync(DATA_FILE)) {
      res.json(null);
      return;
    }
    const raw = fs.readFileSync(DATA_FILE, "utf8");
    res.json(JSON.parse(raw));
  } catch {
    res.json(null);
  }
});

app.put("/api/cms/content", authMiddleware, (req, res) => {
  try {
    fs.writeFileSync(DATA_FILE, JSON.stringify(req.body, null, 2), "utf8");
    res.json({ ok: true });
  } catch {
    res.status(500).json({ error: "Failed to save content" });
  }
});

app.post("/api/cms/upload", authMiddleware, (req, res) => {
  upload.single("file")(req, res, (err) => {
    if (err) return res.status(400).json({ error: err.message });
    if (!req.file) return res.status(400).json({ error: "No file" });
    res.json({ src: `/cms-uploads/${req.file.filename}` });
  });
});

app.delete("/api/cms/upload", authMiddleware, (req, res) => {
  const { src } = req.body || {};
  if (!src || !src.startsWith("/cms-uploads/")) {
    return res.status(400).json({ error: "Invalid src" });
  }

  const filename = path.basename(src);
  const filepath = path.join(UPLOADS_DIR, filename);
  try {
    if (fs.existsSync(filepath)) {
      fs.unlinkSync(filepath);
    }
    res.json({ ok: true });
  } catch {
    res.status(500).json({ error: "Failed to delete file" });
  }
});

app.listen(PORT, "127.0.0.1", () => {
  console.log(`CMS API server running on http://127.0.0.1:${PORT}`);
});
