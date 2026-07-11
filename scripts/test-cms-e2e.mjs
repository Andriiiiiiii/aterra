import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { once } from "node:events";
import fs from "node:fs";
import net from "node:net";
import os from "node:os";
import path from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";
import { getDefaultCmsContent } from "../src/cms/cmsContent.js";

const SCRIPT_DIR = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(SCRIPT_DIR, "..");
const serverRequire = createRequire(path.join(ROOT, "server", "package.json"));
const bcrypt = serverRequire("bcrypt");
const sharp = serverRequire("sharp");
const PASSWORD = "cms-e2e-release-password";
const NEW_SERVICE_TITLE = "E2E новая услуга";
const UPDATED_PHONE = "+79990001122";
const PROCESS_STOP_TIMEOUT_MS = 5_000;

function delay(milliseconds) {
  return new Promise((resolve) => setTimeout(resolve, milliseconds));
}

async function getFreePort() {
  const listener = net.createServer();
  listener.unref();
  await new Promise((resolve, reject) => {
    listener.once("error", reject);
    listener.listen(0, "127.0.0.1", resolve);
  });
  const address = listener.address();
  assert.ok(address && typeof address === "object");
  const { port } = address;
  await new Promise((resolve, reject) => listener.close((error) => (error ? reject(error) : resolve())));
  return port;
}

function startProcess(command, args, options = {}) {
  const output = [];
  const child = spawn(command, args, {
    cwd: ROOT,
    env: { ...process.env, ...options.env },
    stdio: ["ignore", "pipe", "pipe"],
  });
  const record = (chunk) => {
    output.push(chunk.toString());
    if (output.length > 200) output.shift();
  };
  child.stdout.on("data", record);
  child.stderr.on("data", record);
  return { child, output };
}

async function stopProcess(child) {
  if (!child || child.exitCode !== null || child.signalCode !== null) return;
  child.kill("SIGTERM");
  const stopped = await Promise.race([
    once(child, "exit").then(() => true),
    delay(PROCESS_STOP_TIMEOUT_MS).then(() => false),
  ]);
  if (!stopped && child.exitCode === null) {
    child.kill("SIGKILL");
    await once(child, "exit").catch(() => {});
  }
}

async function waitForHttp(url, processInfo, description) {
  let lastError;
  for (let attempt = 0; attempt < 120; attempt += 1) {
    if (processInfo.child.exitCode !== null) {
      throw new Error(`${description} завершился до запуска.\n${processInfo.output.join("")}`);
    }
    try {
      const response = await fetch(url);
      if (response.ok) return;
      lastError = new Error(`HTTP ${response.status}`);
    } catch (error) {
      lastError = error;
    }
    await delay(100);
  }
  throw new Error(`${description} не запустился: ${lastError?.message || "timeout"}.\n${processInfo.output.join("")}`);
}

async function eventually(check, description, timeoutMs = 12_000) {
  const startedAt = Date.now();
  let lastError;
  while (Date.now() - startedAt < timeoutMs) {
    try {
      const result = await check();
      if (result) return result;
    } catch (error) {
      lastError = error;
    }
    await delay(100);
  }
  throw new Error(`${description}${lastError ? `: ${lastError.message}` : ""}`);
}

async function createPng(red, green, blue) {
  return sharp({
    create: {
      width: 8,
      height: 8,
      channels: 4,
      background: { r: red, g: green, b: blue, alpha: 1 },
    },
  }).png().toBuffer();
}

function imageFile(buffer, name) {
  return { buffer, name, mimeType: "image/png" };
}

async function uploadImage(imageField, file) {
  const preview = imageField.locator("img.cms-image-field__preview");
  const previousSrc = await preview.getAttribute("src").catch(() => "");
  await imageField.locator('input[type="file"]').setInputFiles(file);
  await eventually(async () => {
    const src = await preview.getAttribute("src").catch(() => "");
    return src !== previousSrc && /^\/cms-uploads\/[a-f0-9]{32}\.webp$/.test(src || "") ? src : false;
  }, `CMS не показала загруженный файл ${file.name}`, 30_000);
  return preview.getAttribute("src");
}

async function saveCms(page) {
  const saveButton = page.getByRole("button", { name: "Сохранить", exact: true });
  await eventually(async () => await saveButton.isEnabled(), "Кнопка сохранения осталась недоступной");
  const responsePromise = page.waitForResponse((response) => (
    response.request().method() === "PUT"
      && response.url().endsWith("/api/cms/content")
  ));
  await saveButton.click();
  const response = await responsePromise;
  assert.equal(response.status(), 200, `CMS save вернул HTTP ${response.status()}`);
  await eventually(async () => (
    (await page.locator(".cms-save-status").textContent())?.includes("Изменения сохранены")
  ), "CMS не подтвердила сохранение");
}

async function loadSavedContent(apiBaseUrl) {
  const response = await fetch(`${apiBaseUrl}/api/cms/content`);
  assert.equal(response.status, 200);
  return response.json();
}

async function openTab(page, tabId, title) {
  await page.locator(`[data-tab-id="${tabId}"]`).click();
  await page.locator(".cms-section__title", { hasText: title }).waitFor({ state: "visible" });
}

function watchBrowserPage(page, errors) {
  page.on("pageerror", (error) => errors.push(`pageerror: ${error.message}`));
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(`console: ${message.text()}`);
  });
}

async function assertServicePropagation(page, siteBaseUrl, mode, sharedImageSrc) {
  await page.goto(`${siteBaseUrl}/#services`, { waitUntil: "domcontentloaded" });
  const rootSelector = mode === "desktop"
    ? '[data-figma-mode="desktop"].figma-home-root'
    : '[data-figma-mode="mobile"].figma-services-root';
  await page.locator(rootSelector).waitFor({ state: "attached", timeout: 20_000 });

  const firstTitleSelector = mode === "desktop"
    ? ".node-services--_-_-_-296-912"
    : ".node-services-slide2--_-_-_-2-98";
  await eventually(async () => (
    (await page.locator(firstTitleSelector).first().textContent())?.trim().length > 0
  ), `${mode}: первая услуга не отрисовалась`);

  await eventually(async () => (
    await page.getByText(NEW_SERVICE_TITLE, { exact: true }).count() > 0
  ), `${mode}: новая CMS-услуга не появилась на сайте`, 20_000);

  const resultImageSelector = mode === "desktop"
    ? ".node-services-subtract-340-359-vec-d"
    : ".node-slide3-subtract-image_43-2-43";
  await eventually(async () => {
    const image = page.locator(resultImageSelector).first();
    const value = mode === "desktop"
      ? await image.getAttribute("src")
      : await image.evaluate((element) => element.style.backgroundImage);
    return value?.includes(sharedImageSrc);
  }, `${mode}: единое изображение услуги не применилось`, 20_000);

  await eventually(async () => (
    (await page.locator("body").textContent())?.includes(UPDATED_PHONE)
  ), `${mode}: контакты из CMS не применились`, 20_000);
}

async function main() {
  const tempRoot = fs.mkdtempSync(path.join(os.tmpdir(), "aterra-cms-e2e-"));
  const dataFile = path.join(tempRoot, "content.json");
  const uploadsDir = path.join(tempRoot, "uploads");
  const initialContent = getDefaultCmsContent();
  fs.mkdirSync(uploadsDir, { recursive: true });
  fs.writeFileSync(dataFile, JSON.stringify(initialContent, null, 2));

  const apiPort = await getFreePort();
  const sitePort = await getFreePort();
  const apiBaseUrl = `http://127.0.0.1:${apiPort}`;
  const siteBaseUrl = `http://127.0.0.1:${sitePort}`;
  const server = startProcess(process.execPath, [path.join(ROOT, "server", "index.js")], {
    env: {
      NODE_ENV: "test",
      CMS_PORT: String(apiPort),
      CMS_PASSWORD_HASH: bcrypt.hashSync(PASSWORD, 4),
      CMS_DATA_FILE: dataFile,
      CMS_UPLOADS_DIR: uploadsDir,
      CMS_ORPHAN_GRACE_MS: "600000",
    },
  });
  const vite = startProcess(process.execPath, [
    path.join(ROOT, "node_modules", "vite", "bin", "vite.js"),
    "--host", "127.0.0.1",
    "--port", String(sitePort),
    "--strictPort",
  ], { env: { CMS_PROXY_TARGET: apiBaseUrl } });

  let browser;
  const browserErrors = [];
  try {
    await Promise.all([
      waitForHttp(`${apiBaseUrl}/api/cms/health`, server, "Изолированный CMS API"),
      waitForHttp(`${siteBaseUrl}/cms/`, vite, "Изолированный Vite"),
    ]);

    try {
      browser = await chromium.launch({ headless: true });
    } catch (error) {
      throw new Error(`Chromium для Playwright не установлен. Выполните npm exec playwright install chromium.\n${error.message}`);
    }

    const desktopContext = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    const cmsPage = await desktopContext.newPage();
    watchBrowserPage(cmsPage, browserErrors);
    await cmsPage.goto(`${siteBaseUrl}/cms/`, { waitUntil: "domcontentloaded" });
    await cmsPage.getByLabel("Пароль", { exact: true }).fill(PASSWORD);
    await cmsPage.getByRole("button", { name: "Войти", exact: true }).click();
    await cmsPage.locator('[role="tablist"]').waitFor({ state: "visible", timeout: 20_000 });

    const tabs = cmsPage.locator('[role="tab"]');
    assert.equal(await tabs.count(), 7, "CMS должна показывать семь разделов");
    assert.equal(await cmsPage.getByText("Aterra CMS", { exact: true }).count(), 0);
    assert.equal(await cmsPage.getByText("Управление контентом", { exact: true }).count(), 0);
    assert.equal(await cmsPage.getByText("Единый контент", { exact: true }).count(), 0);

    const tabSections = [
      ["services", "Услуги"],
      ["vacancies", "Вакансии"],
      ["projects", "Перспективные проекты"],
      ["partners", "Партнеры"],
      ["team", "Команда"],
      ["certificates", "Сертификаты"],
      ["contacts", "Контакты"],
    ];
    for (const [tabId, title] of tabSections) {
      await openTab(cmsPage, tabId, title);
    }

    await openTab(cmsPage, "contacts", "Контакты");
    await cmsPage.getByLabel("Телефон", { exact: true }).fill(UPDATED_PHONE);

    await openTab(cmsPage, "services", "Услуги");
    const serviceCards = cmsPage.locator(".cms-section .cms-card");
    await eventually(async () => await serviceCards.count() >= 3, "Исходные услуги не загрузились");
    const initialServiceCount = await serviceCards.count();
    await cmsPage.locator(".cms-section__header").getByRole("button", { name: "Добавить", exact: true }).click();
    await eventually(async () => await serviceCards.count() === initialServiceCount + 1, "Новая услуга не добавилась");
    const newServiceCard = serviceCards.last();
    await newServiceCard.locator("textarea").nth(0).fill(NEW_SERVICE_TITLE);
    await newServiceCard.locator("textarea").nth(1).fill("Услуга, созданная полным CMS regression-тестом.");

    await openTab(cmsPage, "vacancies", "Вакансии");
    const vacancyCards = cmsPage.locator(".cms-section .cms-card");
    await eventually(async () => await vacancyCards.count() >= 1, "Исходные вакансии не загрузились");
    const initialVacancyCount = await vacancyCards.count();
    await cmsPage.locator(".cms-section__header").getByRole("button", { name: "Добавить", exact: true }).click();
    await eventually(async () => await vacancyCards.count() === initialVacancyCount + 1, "Новая вакансия не добавилась");
    const newVacancy = vacancyCards.last();
    await newVacancy.locator("textarea").first().fill("E2E инженер");
    cmsPage.once("dialog", (dialog) => dialog.accept());
    await newVacancy.getByRole("button", { name: "Удалить", exact: true }).click();
    await eventually(async () => await vacancyCards.count() === initialVacancyCount, "Вакансия не удалилась");

    const firstPng = await createPng(245, 130, 32);
    const secondPng = await createPng(32, 130, 245);
    await openTab(cmsPage, "projects", "Перспективные проекты");
    const projectImageField = cmsPage.locator(".cms-card").first().locator(".cms-image-field");
    const firstProjectImage = await uploadImage(projectImageField, imageFile(firstPng, "project-first.png"));
    await saveCms(cmsPage);
    assert.equal((await loadSavedContent(apiBaseUrl)).projects[0].imageSrc, firstProjectImage);

    const replacementProjectImage = await uploadImage(projectImageField, imageFile(secondPng, "project-replacement.png"));
    assert.notEqual(replacementProjectImage, firstProjectImage, "Замена должна создать другой оптимизированный файл");
    await saveCms(cmsPage);
    assert.equal((await loadSavedContent(apiBaseUrl)).projects[0].imageSrc, replacementProjectImage);

    cmsPage.once("dialog", (dialog) => dialog.accept());
    await projectImageField.getByRole("button", { name: "Удалить", exact: true }).click();
    await eventually(async () => await projectImageField.locator(".cms-upload-zone").count() === 1, "Фото проекта не удалилось");
    await saveCms(cmsPage);
    assert.equal((await loadSavedContent(apiBaseUrl)).projects[0].imageSrc, "");

    await openTab(cmsPage, "services", "Услуги");
    const firstServiceCard = cmsPage.locator(".cms-section .cms-card").first();
    const resultImageField = firstServiceCard.locator(".cms-image-field").filter({ hasText: "Фото результата" });
    const sharedImageSrc = await uploadImage(resultImageField, imageFile(secondPng, "shared-service.png"));
    await saveCms(cmsPage);

    const savedContent = await loadSavedContent(apiBaseUrl);
    assert.equal(savedContent.services.length, initialServiceCount + 1);
    assert.equal(savedContent.services.at(-1).title, NEW_SERVICE_TITLE);
    assert.equal(savedContent.services[0].resultImageSrc, sharedImageSrc);
    assert.equal(savedContent.contacts.phone, UPDATED_PHONE);

    await cmsPage.getByRole("button", { name: "Выйти", exact: true }).click();
    await cmsPage.getByRole("button", { name: "Войти", exact: true }).waitFor({ state: "visible", timeout: 20_000 });

    const desktopSitePage = await desktopContext.newPage();
    watchBrowserPage(desktopSitePage, browserErrors);
    await assertServicePropagation(desktopSitePage, siteBaseUrl, "desktop", sharedImageSrc);

    const mobileContext = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true });
    const mobileSitePage = await mobileContext.newPage();
    watchBrowserPage(mobileSitePage, browserErrors);
    await assertServicePropagation(mobileSitePage, siteBaseUrl, "mobile", sharedImageSrc);
    await delay(500);

    assert.deepEqual(browserErrors, [], `Ошибки браузера:\n${browserErrors.join("\n")}`);
    await mobileContext.close();
    await desktopContext.close();
    console.log("CMS browser regression tests passed (isolated data, 7 tabs, CRUD, images, desktop/mobile). ");
  } finally {
    await browser?.close().catch(() => {});
    await Promise.all([stopProcess(vite.child), stopProcess(server.child)]);
    fs.rmSync(tempRoot, { recursive: true, force: true });
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
