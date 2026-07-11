const assert = require("node:assert/strict");
const { spawn } = require("node:child_process");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const bcrypt = require("bcrypt");
const sharp = require("sharp");

const PORT = 3467;
const BASE_URL = `http://127.0.0.1:${PORT}`;
const PASSWORD = "release-test-password";

function makeService(index) {
  return {
    id: `service-${index}`,
    title: `Услуга ${index}`,
    description: "Описание услуги",
    goal: "Цель услуги",
    approach: Array.from({ length: 3 }, (_, itemIndex) => ({
      id: `service-${index}-approach-${itemIndex}`,
      title: `Подход ${itemIndex + 1}`,
      description: "Описание подхода",
    })),
    results: Array.from({ length: 3 }, (_, itemIndex) => ({
      id: `service-${index}-result-${itemIndex}`,
      title: `Результат ${itemIndex + 1}`,
      description: "Описание результата",
    })),
    resultImageSrc: "",
    toolsDescription: "Описание оборудования",
    toolsButtonLabel: "Подробнее",
    toolsLink: "#equipment",
    equipmentDisplayMode: index === 2 ? "static" : "carousel",
    equipmentImages: Array.from({ length: 3 }, (_, imageIndex) => ({
      id: `service-${index}-image-${imageIndex}`,
      src: "",
    })),
  };
}

const TEST_CONTENT = {
  schemaVersion: 2,
  services: [makeService(1), makeService(2), makeService(3)],
  vacanciesIntro: "Вводный текст",
  vacancies: [{
    id: "vacancy-1",
    title: "Инженер",
    requirements: ["Опыт", "Знания", "Командировки"],
    details: "Описание вакансии",
    applyLabel: "Отправить резюме",
    applyLink: "mailto:test@example.com",
  }],
  projects: Array.from({ length: 3 }, (_, index) => ({
    id: `project-${index + 1}`,
    title: `Проект ${index + 1}`,
    summary: "Краткое описание",
    story: "История",
    equipment: "Оборудование",
    imageSrc: "",
  })),
  partners: [{ id: "partner-1", name: "Партнер", imageSrc: "", width: 200, height: 80 }],
  teamMembers: [{
    id: "member-1",
    lastName: "Иванов",
    firstName: "Иван",
    middleName: "",
    name: "Иванов Иван",
    role: "Инженер",
    photoClass: "",
    photoSrc: "",
  }],
  certificates: [{
    id: "certificate-1",
    title: "Сертификат",
    className: "figma-node",
    imageSrc: "",
    description: "Описание сертификата",
    downloadSrc: "",
  }],
  contacts: {
    phone: "+79999999999",
    email: "test@example.com",
    telegram: "@test",
    address: "Адрес",
    longitude: 72.6,
    latitude: 61.1,
  },
};

function wait(milliseconds) {
  return new Promise((resolve) => setTimeout(resolve, milliseconds));
}

async function waitForServer(processHandle, output) {
  for (let attempt = 0; attempt < 50; attempt += 1) {
    if (processHandle.exitCode !== null) {
      throw new Error(`CMS server exited early.\n${output.join("")}`);
    }
    try {
      const response = await fetch(`${BASE_URL}/api/cms/health`);
      if (response.ok) return;
    } catch (_) {
      // Server is still starting.
    }
    await wait(100);
  }
  throw new Error(`Timed out waiting for CMS server.\n${output.join("")}`);
}

async function jsonRequest(pathname, options = {}) {
  const response = await fetch(`${BASE_URL}${pathname}`, options);
  const body = await response.json().catch(() => null);
  return { response, body };
}

async function main() {
  const tempRoot = fs.mkdtempSync(path.join(os.tmpdir(), "aterra-cms-test-"));
  const dataFile = path.join(tempRoot, "content.json");
  const uploadsDir = path.join(tempRoot, "uploads");
  fs.writeFileSync(dataFile, JSON.stringify(TEST_CONTENT, null, 2));
  fs.mkdirSync(uploadsDir);

  const output = [];
  const serverProcess = spawn(process.execPath, [path.join(__dirname, "index.js")], {
    env: {
      ...process.env,
      NODE_ENV: "test",
      CMS_PORT: String(PORT),
      CMS_PASSWORD_HASH: bcrypt.hashSync(PASSWORD, 4),
      CMS_DATA_FILE: dataFile,
      CMS_UPLOADS_DIR: uploadsDir,
      CMS_IMAGE_MAX_EDGE: "320",
      CMS_LOGIN_MAX_ATTEMPTS: "5",
    },
    stdio: ["ignore", "pipe", "pipe"],
  });
  serverProcess.stdout.on("data", (chunk) => output.push(chunk.toString()));
  serverProcess.stderr.on("data", (chunk) => output.push(chunk.toString()));

  try {
    await waitForServer(serverProcess, output);

    const health = await fetch(`${BASE_URL}/api/cms/health`);
    assert.equal(health.status, 200);
    assert.equal(health.headers.has("x-powered-by"), false);

    const login = await jsonRequest("/api/cms/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password: PASSWORD }),
    });
    assert.equal(login.response.status, 200);
    assert.match(login.body.token, /^[a-f0-9]{64}$/);
    const authHeaders = { "x-cms-token": login.body.token };

    const session = await jsonRequest("/api/cms/session", { headers: authHeaders });
    assert.equal(session.response.status, 200);

    const loaded = await jsonRequest("/api/cms/content");
    assert.equal(loaded.response.status, 200);
    assert.deepEqual(loaded.body, TEST_CONTENT);
    const revision = loaded.response.headers.get("etag");
    assert.ok(revision);

    const missingRevision = await jsonRequest("/api/cms/content", {
      method: "PUT",
      headers: { ...authHeaders, "Content-Type": "application/json" },
      body: JSON.stringify(TEST_CONTENT),
    });
    assert.equal(missingRevision.response.status, 428);

    const invalidContent = await jsonRequest("/api/cms/content", {
      method: "PUT",
      headers: {
        ...authHeaders,
        "Content-Type": "application/json",
        "If-Match": revision,
      },
      body: JSON.stringify({ ...TEST_CONTENT, services: [] }),
    });
    assert.equal(invalidContent.response.status, 400);

    const unsafeLinkContent = structuredClone(TEST_CONTENT);
    unsafeLinkContent.services[0].toolsLink = "javascript:alert(1)";
    const unsafeLink = await jsonRequest("/api/cms/content", {
      method: "PUT",
      headers: {
        ...authHeaders,
        "Content-Type": "application/json",
        "If-Match": revision,
      },
      body: JSON.stringify(unsafeLinkContent),
    });
    assert.equal(unsafeLink.response.status, 400);

    const invalidDimensionsContent = structuredClone(TEST_CONTENT);
    invalidDimensionsContent.partners[0].width = -1;
    const invalidDimensions = await jsonRequest("/api/cms/content", {
      method: "PUT",
      headers: {
        ...authHeaders,
        "Content-Type": "application/json",
        "If-Match": revision,
      },
      body: JSON.stringify(invalidDimensionsContent),
    });
    assert.equal(invalidDimensions.response.status, 400);

    const invalidJson = await jsonRequest("/api/cms/content", {
      method: "PUT",
      headers: {
        ...authHeaders,
        "Content-Type": "application/json",
        "If-Match": revision,
      },
      body: "{",
    });
    assert.equal(invalidJson.response.status, 400);
    assert.equal(invalidJson.body.error, "Invalid JSON");

    const oversizedBody = await jsonRequest("/api/cms/content", {
      method: "PUT",
      headers: {
        ...authHeaders,
        "Content-Type": "application/json",
        "If-Match": revision,
      },
      body: JSON.stringify({ padding: "x".repeat(4 * 1024 * 1024) }),
    });
    assert.equal(oversizedBody.response.status, 413);

    const saved = await jsonRequest("/api/cms/content", {
      method: "PUT",
      headers: {
        ...authHeaders,
        "Content-Type": "application/json",
        "If-Match": revision,
      },
      body: JSON.stringify(TEST_CONTENT),
    });
    assert.equal(saved.response.status, 200);

    const conflict = await jsonRequest("/api/cms/content", {
      method: "PUT",
      headers: {
        ...authHeaders,
        "Content-Type": "application/json",
        "If-Match": '"stale-revision"',
      },
      body: JSON.stringify(TEST_CONTENT),
    });
    assert.equal(conflict.response.status, 409);

    const queryToken = await jsonRequest(`/api/cms/content?token=${login.body.token}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(TEST_CONTENT),
    });
    assert.equal(queryToken.response.status, 401);

    const png = await sharp({
      create: {
        width: 2,
        height: 2,
        channels: 4,
        background: { r: 245, g: 130, b: 32, alpha: 1 },
      },
    }).png().toBuffer();
    const form = new FormData();
    form.append("file", new Blob([png], { type: "image/png" }), "test.png");
    const upload = await jsonRequest("/api/cms/upload", {
      method: "POST",
      headers: authHeaders,
      body: form,
    });
    assert.equal(upload.response.status, 201, `${JSON.stringify(upload.body)}\n${output.join("")}`);
    assert.match(upload.body.src, /^\/cms-uploads\/[a-f0-9]{32}\.webp$/);
    assert.ok(upload.body.bytes > 0 && upload.body.bytes < png.length * 10);

    const uploadedImage = await fetch(`${BASE_URL}${upload.body.src}`);
    const uploadedBytes = Buffer.from(await uploadedImage.arrayBuffer());
    assert.equal(uploadedImage.status, 200);
    assert.match(uploadedImage.headers.get("cache-control") || "", /immutable/);
    assert.equal(uploadedBytes.subarray(0, 4).toString("ascii"), "RIFF");
    assert.equal(uploadedBytes.subarray(8, 12).toString("ascii"), "WEBP");

    const duplicateForm = new FormData();
    duplicateForm.append("file", new Blob([png], { type: "image/png" }), "duplicate.png");
    const duplicateUpload = await jsonRequest("/api/cms/upload", {
      method: "POST",
      headers: authHeaders,
      body: duplicateForm,
    });
    assert.equal(duplicateUpload.response.status, 201);
    assert.equal(duplicateUpload.body.src, upload.body.src);
    assert.equal(fs.readdirSync(uploadsDir).filter((filename) => filename.endsWith(".webp")).length, 1);

    const widePng = await sharp({
      create: {
        width: 640,
        height: 320,
        channels: 3,
        background: { r: 20, g: 80, b: 140 },
      },
    }).png().toBuffer();
    const wideForm = new FormData();
    wideForm.append("file", new Blob([widePng], { type: "image/png" }), "wide.png");
    const resizedUpload = await jsonRequest("/api/cms/upload", {
      method: "POST",
      headers: authHeaders,
      body: wideForm,
    });
    assert.equal(resizedUpload.response.status, 201);
    assert.deepEqual([resizedUpload.body.width, resizedUpload.body.height], [320, 160]);

    const malformedForm = new FormData();
    malformedForm.append("file", new Blob([Buffer.from("not an image")], { type: "image/png" }), "bad.png");
    const malformed = await jsonRequest("/api/cms/upload", {
      method: "POST",
      headers: authHeaders,
      body: malformedForm,
    });
    assert.equal(malformed.response.status, 400);

    const referencedContent = {
      ...TEST_CONTENT,
      projects: TEST_CONTENT.projects.map((project, index) => (
        index === 0 ? { ...project, imageSrc: upload.body.src } : project
      )),
    };
    const latest = await fetch(`${BASE_URL}/api/cms/content`);
    const referenceSave = await fetch(`${BASE_URL}/api/cms/content`, {
      method: "PUT",
      headers: {
        ...authHeaders,
        "Content-Type": "application/json",
        "If-Match": latest.headers.get("etag"),
      },
      body: JSON.stringify(referencedContent),
    });
    assert.equal(referenceSave.status, 200);

    const protectedDelete = await jsonRequest("/api/cms/upload", {
      method: "DELETE",
      headers: { ...authHeaders, "Content-Type": "application/json" },
      body: JSON.stringify({ src: upload.body.src }),
    });
    assert.equal(protectedDelete.response.status, 409);

    const afterReference = await fetch(`${BASE_URL}/api/cms/content`);
    const removeReference = await fetch(`${BASE_URL}/api/cms/content`, {
      method: "PUT",
      headers: {
        ...authHeaders,
        "Content-Type": "application/json",
        "If-Match": afterReference.headers.get("etag"),
      },
      body: JSON.stringify(TEST_CONTENT),
    });
    assert.equal(removeReference.status, 200);

    const deferredDelete = await jsonRequest("/api/cms/upload", {
      method: "DELETE",
      headers: { ...authHeaders, "Content-Type": "application/json" },
      body: JSON.stringify({ src: upload.body.src }),
    });
    assert.equal(deferredDelete.response.status, 202);
    assert.equal((await fetch(`${BASE_URL}${upload.body.src}`)).status, 200);

    const rotateBackup = await fetch(`${BASE_URL}/api/cms/content`, {
      method: "PUT",
      headers: {
        ...authHeaders,
        "Content-Type": "application/json",
        "If-Match": removeReference.headers.get("etag"),
      },
      body: JSON.stringify(TEST_CONTENT),
    });
    assert.equal(rotateBackup.status, 200);

    const deleted = await jsonRequest("/api/cms/upload", {
      method: "DELETE",
      headers: { ...authHeaders, "Content-Type": "application/json" },
      body: JSON.stringify({ src: upload.body.src }),
    });
    assert.equal(deleted.response.status, 200);
    assert.equal((await fetch(`${BASE_URL}${upload.body.src}`)).status, 404);

    fs.writeFileSync(dataFile, "{");
    const recoveredCorrupt = await jsonRequest("/api/cms/content");
    assert.equal(recoveredCorrupt.response.status, 200);
    assert.equal(recoveredCorrupt.response.headers.get("x-cms-recovered"), "backup");
    assert.equal((await fetch(`${BASE_URL}/api/cms/health`)).status, 503);
    const restoreCorrupt = await jsonRequest("/api/cms/content", {
      method: "PUT",
      headers: {
        ...authHeaders,
        "Content-Type": "application/json",
        "If-Match": recoveredCorrupt.response.headers.get("etag"),
      },
      body: JSON.stringify(TEST_CONTENT),
    });
    assert.equal(restoreCorrupt.response.status, 200);
    assert.equal((await fetch(`${BASE_URL}/api/cms/health`)).status, 200);

    fs.unlinkSync(dataFile);
    const recoveredMissing = await jsonRequest("/api/cms/content");
    assert.equal(recoveredMissing.response.status, 200);
    assert.equal(recoveredMissing.response.headers.get("x-cms-recovered"), "backup");
    assert.equal((await fetch(`${BASE_URL}/api/cms/health`)).status, 503);
    const restoreMissing = await jsonRequest("/api/cms/content", {
      method: "PUT",
      headers: {
        ...authHeaders,
        "Content-Type": "application/json",
        "If-Match": recoveredMissing.response.headers.get("etag"),
      },
      body: JSON.stringify(TEST_CONTENT),
    });
    assert.equal(restoreMissing.response.status, 200);
    assert.equal((await fetch(`${BASE_URL}/api/cms/health`)).status, 200);

    for (let attempt = 0; attempt < 5; attempt += 1) {
      const failedLogin = await jsonRequest("/api/cms/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password: "wrong-password" }),
      });
      assert.equal(failedLogin.response.status, 401);
    }
    const rateLimited = await jsonRequest("/api/cms/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password: PASSWORD }),
    });
    assert.equal(rateLimited.response.status, 429);
    assert.ok(rateLimited.response.headers.get("retry-after"));

    const logout = await jsonRequest("/api/cms/logout", {
      method: "POST",
      headers: authHeaders,
    });
    assert.equal(logout.response.status, 200);
    const revokedSession = await jsonRequest("/api/cms/session", { headers: authHeaders });
    assert.equal(revokedSession.response.status, 401);

    console.log("CMS integration test passed.");
  } finally {
    serverProcess.kill("SIGTERM");
    const gracefulExit = await Promise.race([
      new Promise((resolve) => serverProcess.once("exit", (code) => resolve(code))),
      wait(2_000).then(() => null),
    ]);
    if (serverProcess.exitCode === null) serverProcess.kill("SIGKILL");
    else assert.equal(gracefulExit, 0, `CMS server did not stop gracefully.\n${output.join("")}`);
    fs.rmSync(tempRoot, { recursive: true, force: true });
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
