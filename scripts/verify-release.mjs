#!/usr/bin/env node

import { access, readdir, readFile, stat } from "node:fs/promises";
import { constants as fsConstants } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const SCRIPT_DIR = path.dirname(fileURLToPath(import.meta.url));
const PROJECT_ROOT = path.dirname(SCRIPT_DIR);
const SRC_DIR = path.join(PROJECT_ROOT, "src");
const PUBLIC_DIR = path.join(PROJECT_ROOT, "public");
const DIST_DIR = path.join(PROJECT_ROOT, "dist");

const ENTRY_DOCUMENTS = ["index.html", "cms/index.html"];
const SOURCE_EXTENSIONS = new Set([
  ".css",
  ".html",
  ".js",
  ".jsx",
  ".mjs",
  ".cjs",
  ".ts",
  ".tsx",
  ".json",
]);
const TEXT_DIST_EXTENSIONS = new Set([".css", ".html", ".js", ".mjs"]);
const ASSET_URL_PATTERN =
  /(?<![A-Za-z0-9_:/.])\/(?!\/)[^"'`\s(){}<>?#]+\.(?:avif|png|jpe?g|gif|svg|webp|woff2?)(?:[?#][^"'`\s(){}<>]*)?/giu;

const DEFAULT_ENTRY_BUDGETS = {
  maxSingleJs: 1024 * 1024,
  maxSingleCss: 1024 * 1024,
  maxTotalJs: 1536 * 1024,
  maxTotalCss: 1536 * 1024,
};

const errors = [];
const notes = [];

function addError(message) {
  errors.push(message);
}

function formatBytes(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KiB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MiB`;
}

function readPositiveIntegerEnvironment(name, fallback) {
  const rawValue = process.env[name];
  if (rawValue === undefined || rawValue === "") return fallback;

  const parsedValue = Number(rawValue);
  if (!Number.isSafeInteger(parsedValue) || parsedValue <= 0) {
    addError(`${name} must be a positive integer number of bytes (received ${JSON.stringify(rawValue)}).`);
    return fallback;
  }

  return parsedValue;
}

const entryBudgets = {
  maxSingleJs: readPositiveIntegerEnvironment(
    "RELEASE_MAX_ENTRY_JS_BYTES",
    DEFAULT_ENTRY_BUDGETS.maxSingleJs,
  ),
  maxSingleCss: readPositiveIntegerEnvironment(
    "RELEASE_MAX_ENTRY_CSS_BYTES",
    DEFAULT_ENTRY_BUDGETS.maxSingleCss,
  ),
  maxTotalJs: readPositiveIntegerEnvironment(
    "RELEASE_MAX_TOTAL_ENTRY_JS_BYTES",
    DEFAULT_ENTRY_BUDGETS.maxTotalJs,
  ),
  maxTotalCss: readPositiveIntegerEnvironment(
    "RELEASE_MAX_TOTAL_ENTRY_CSS_BYTES",
    DEFAULT_ENTRY_BUDGETS.maxTotalCss,
  ),
};

async function pathExists(targetPath) {
  try {
    await access(targetPath, fsConstants.F_OK);
    return true;
  } catch {
    return false;
  }
}

async function walkFiles(rootDir) {
  const files = [];

  async function visit(currentDir) {
    let entries;
    try {
      entries = await readdir(currentDir, { withFileTypes: true });
    } catch (error) {
      addError(`Cannot read ${path.relative(PROJECT_ROOT, currentDir) || "."}: ${error.message}`);
      return;
    }

    for (const entry of entries) {
      const entryPath = path.join(currentDir, entry.name);
      if (entry.isDirectory()) {
        await visit(entryPath);
      } else if (entry.isFile()) {
        files.push(entryPath);
      }
    }
  }

  await visit(rootDir);
  return files;
}

function lineNumberAt(source, index) {
  let line = 1;
  for (let cursor = 0; cursor < index; cursor += 1) {
    if (source.charCodeAt(cursor) === 10) line += 1;
  }
  return line;
}

function normalizeLocalUrl(rawUrl) {
  const withoutQueryOrHash = rawUrl.split(/[?#]/, 1)[0];

  if (
    !withoutQueryOrHash.startsWith("/") ||
    withoutQueryOrHash.startsWith("//") ||
    withoutQueryOrHash.startsWith("/cms-uploads/")
  ) {
    return null;
  }

  try {
    return decodeURIComponent(withoutQueryOrHash);
  } catch {
    return { invalid: true, value: rawUrl };
  }
}

async function verifyEntryDocuments() {
  const initialAssets = new Map();

  for (const documentPath of ENTRY_DOCUMENTS) {
    const absoluteDocumentPath = path.join(DIST_DIR, ...documentPath.split("/"));
    if (!(await pathExists(absoluteDocumentPath))) {
      addError(`Missing build entry: dist/${documentPath}. Run the production build first.`);
      continue;
    }

    const html = await readFile(absoluteDocumentPath, "utf8");
    const tags = html.match(/<(?:script|link)\b[^>]*>/giu) ?? [];

    for (const tag of tags) {
      const tagName = /^<([a-z]+)/iu.exec(tag)?.[1]?.toLowerCase();
      const rel = readHtmlAttribute(tag, "rel")?.toLowerCase() ?? "";
      const rawUrl = tagName === "script" ? readHtmlAttribute(tag, "src") : readHtmlAttribute(tag, "href");
      const isInitialCode =
        (tagName === "script" && rawUrl?.match(/\.m?js(?:[?#]|$)/iu)) ||
        (tagName === "link" && rel.split(/\s+/u).some((value) => value === "stylesheet" || value === "modulepreload"));

      if (!rawUrl || !isInitialCode || rawUrl.startsWith("http:") || rawUrl.startsWith("https:") || rawUrl.startsWith("//")) {
        continue;
      }

      const normalizedUrl = normalizeLocalUrl(rawUrl);
      if (!normalizedUrl || normalizedUrl.invalid) {
        addError(`Invalid initial asset URL ${JSON.stringify(rawUrl)} in dist/${documentPath}.`);
        continue;
      }

      const distAssetPath = path.join(DIST_DIR, ...normalizedUrl.slice(1).split("/"));
      if (!(await pathExists(distAssetPath))) {
        addError(`Missing initial asset ${normalizedUrl}, referenced by dist/${documentPath}.`);
        continue;
      }

      initialAssets.set(normalizedUrl, distAssetPath);
    }
  }

  let totalJs = 0;
  let totalCss = 0;

  for (const [assetUrl, assetPath] of initialAssets) {
    const assetSize = (await stat(assetPath)).size;
    const extension = path.extname(assetPath).toLowerCase();

    if (extension === ".js" || extension === ".mjs") {
      totalJs += assetSize;
      if (assetSize > entryBudgets.maxSingleJs) {
        addError(
          `Initial JavaScript ${assetUrl} is ${formatBytes(assetSize)}; budget is ${formatBytes(entryBudgets.maxSingleJs)}.`,
        );
      }
    } else if (extension === ".css") {
      totalCss += assetSize;
      if (assetSize > entryBudgets.maxSingleCss) {
        addError(
          `Initial CSS ${assetUrl} is ${formatBytes(assetSize)}; budget is ${formatBytes(entryBudgets.maxSingleCss)}.`,
        );
      }
    }
  }

  if (totalJs > entryBudgets.maxTotalJs) {
    addError(
      `Combined initial JavaScript is ${formatBytes(totalJs)}; budget is ${formatBytes(entryBudgets.maxTotalJs)}.`,
    );
  }
  if (totalCss > entryBudgets.maxTotalCss) {
    addError(
      `Combined initial CSS is ${formatBytes(totalCss)}; budget is ${formatBytes(entryBudgets.maxTotalCss)}.`,
    );
  }

  notes.push(
    `Build entries found; initial code is ${formatBytes(totalJs)} JS and ${formatBytes(totalCss)} CSS across ${initialAssets.size} unique files.`,
  );
}

function readHtmlAttribute(tag, attributeName) {
  const expression = new RegExp(
    `(?:^|\\s)${attributeName}\\s*=\\s*(?:"([^"]*)"|'([^']*)'|([^\\s>]+))`,
    "iu",
  );
  const match = expression.exec(tag);
  return match ? match[1] ?? match[2] ?? match[3] : null;
}

async function verifySourceAssetUrls() {
  const sourceFiles = (await walkFiles(SRC_DIR)).filter((filePath) =>
    SOURCE_EXTENSIONS.has(path.extname(filePath).toLowerCase()),
  );
  const references = new Map();

  for (const sourcePath of sourceFiles) {
    const source = await readFile(sourcePath, "utf8");
    const relativeSourcePath = path.relative(PROJECT_ROOT, sourcePath).split(path.sep).join("/");

    for (const match of source.matchAll(ASSET_URL_PATTERN)) {
      const rawUrl = match[0];
      const normalizedUrl = normalizeLocalUrl(rawUrl);
      if (!normalizedUrl) continue;

      const location = `${relativeSourcePath}:${lineNumberAt(source, match.index ?? 0)}`;
      if (normalizedUrl.invalid) {
        addError(`Invalid URL encoding in ${rawUrl} at ${location}.`);
        continue;
      }

      const locations = references.get(normalizedUrl) ?? [];
      locations.push(location);
      references.set(normalizedUrl, locations);
    }
  }

  let validReferenceCount = 0;
  for (const [assetUrl, locations] of references) {
    const publicAssetPath = path.join(PUBLIC_DIR, ...assetUrl.slice(1).split("/"));
    if (await pathExists(publicAssetPath)) {
      validReferenceCount += locations.length;
      continue;
    }

    const shownLocations = locations.slice(0, 3).join(", ");
    const remainder = locations.length > 3 ? ` (+${locations.length - 3} more)` : "";
    addError(`Missing public asset ${assetUrl}, referenced at ${shownLocations}${remainder}.`);
  }

  notes.push(
    `Checked ${references.size} unique local asset URLs (${validReferenceCount} valid literal references) in ${sourceFiles.length} source files.`,
  );
}

async function verifyNoSourceMaps() {
  if (!(await pathExists(DIST_DIR))) {
    addError("Missing dist directory. Run the production build first.");
    return;
  }

  const distFiles = await walkFiles(DIST_DIR);
  const sourceMapFiles = distFiles.filter((filePath) => filePath.toLowerCase().endsWith(".map"));

  for (const sourceMapPath of sourceMapFiles) {
    addError(`Source map must not be shipped: ${path.relative(PROJECT_ROOT, sourceMapPath).split(path.sep).join("/")}.`);
  }

  for (const distPath of distFiles) {
    if (!TEXT_DIST_EXTENSIONS.has(path.extname(distPath).toLowerCase())) continue;
    const contents = await readFile(distPath, "utf8");
    if (/(?:#|@)\s*sourceMappingURL\s*=/iu.test(contents)) {
      addError(
        `Embedded source-map reference found in ${path.relative(PROJECT_ROOT, distPath).split(path.sep).join("/")}.`,
      );
    }
  }

  if (sourceMapFiles.length === 0) notes.push("No source maps are present in dist.");
}

async function verifyNoCodexArtifacts() {
  const rootEntries = await readdir(PROJECT_ROOT, { withFileTypes: true });
  const codexArtifacts = rootEntries.filter((entry) => entry.name.startsWith(".codex-"));

  for (const artifact of codexArtifacts) {
    addError(`Temporary Codex artifact remains at project root: ${artifact.name}${artifact.isDirectory() ? "/" : ""}.`);
  }

  if (codexArtifacts.length === 0) notes.push("No .codex-* artifacts are present at project root.");
}

console.log("ATERRA release verification\n");

await verifyEntryDocuments();
await verifySourceAssetUrls();
await verifyNoSourceMaps();
await verifyNoCodexArtifacts();

for (const note of notes) console.log(`OK  ${note}`);

if (errors.length > 0) {
  console.error(`\nFAILED with ${errors.length} error${errors.length === 1 ? "" : "s"}:`);
  for (const error of errors) console.error(`- ${error}`);
  process.exitCode = 1;
} else {
  console.log("\nRelease verification passed.");
}
