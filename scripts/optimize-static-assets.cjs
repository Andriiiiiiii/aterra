#!/usr/bin/env node

const fs = require("node:fs");
const path = require("node:path");
const sharp = require("../server/node_modules/sharp");

const PROJECT_ROOT = path.resolve(__dirname, "..");
const OUTPUT_DIR = path.join(PROJECT_ROOT, "public", "generated-assets", "optimized");

const JOBS = [
  {
    input: "public/generated-assets/named/main/photo_2026-04-10_12-04-50-Photoroom_1.png",
    output: "project-equipment.webp",
    quality: 86,
  },
  {
    input: "public/generated-assets/named/main/Rectangle_120.webp",
    output: "perspective-project-1.webp",
    extract: { left: 0, top: 1594, width: 3024, height: 1260 },
    resize: { width: 1462, withoutEnlargement: true },
    quality: 86,
  },
  {
    input: "public/generated-assets/named/main/Mask_group/земля-8_1.png",
    output: "earth-mask.webp",
    quality: 86,
  },
  {
    input: "public/generated-assets/vectors/1_868.png",
    output: "mobile-group-29.webp",
    quality: 90,
  },
  {
    input: "public/generated-assets/named/main_v2_mobile/Rectangle_127.png",
    output: "contacts-background.webp",
    quality: 86,
  },
  {
    input: "public/generated-assets/named/services/Rectangle_117.png",
    output: "shared-equipment-frame.webp",
    quality: 86,
  },
  {
    input: "public/generated-assets/named/equipment/Group_99/Group_98/Group_97/photo_2026-04-10_12-04-50_1.webp",
    output: "equipment-hero.webp",
    quality: 76,
  },
  {
    input: "public/generated-assets/named/services/Rectangle_118.jpg",
    output: "shared-equipment-side.webp",
    quality: 82,
  },
  {
    input: "public/generated-assets/named/services/photo_2026-04-10_12-04-50_1.jpg",
    output: "services-hero.webp",
    quality: 82,
  },
  {
    input: "public/generated-assets/named/services/Rectangle_116.jpg",
    output: "services-equipment-side.webp",
    quality: 86,
  },
  {
    input: "public/generated-assets/named/services_v2_mobile/slide3/Subtract.jpg",
    output: "services-result-background.webp",
    quality: 80,
  },
  {
    input: "public/generated-assets/Subtract-about-desk.png",
    output: "about-hero-desktop.webp",
    quality: 86,
  },
  {
    input: "public/generated-assets/Subtract-about.png",
    output: "about-hero-mobile.webp",
    quality: 86,
  },
  {
    input: "public/generated-assets/named/about/photo_2026-04-10_12-04-50_1.jpg",
    output: "about-photo.webp",
    quality: 82,
  },
  {
    input: "public/generated-assets/named/about/Rectangle_152.jpg",
    output: "about-history.webp",
    quality: 86,
  },
  {
    input: "public/generated-assets/vectors/338_251.png",
    output: "about-timeline.webp",
    quality: 90,
  },
];

function formatKilobytes(bytes) {
  return `${(bytes / 1024).toFixed(1)} KiB`;
}

async function optimize(job) {
  const inputPath = path.join(PROJECT_ROOT, job.input);
  const outputPath = path.join(OUTPUT_DIR, job.output);
  const inputStats = fs.statSync(inputPath);

  let pipeline = sharp(inputPath, { failOn: "error", limitInputPixels: 50_000_000 });
  if (job.extract) pipeline = pipeline.extract(job.extract);
  if (job.resize) pipeline = pipeline.resize(job.resize);

  await pipeline.webp({
      quality: job.quality,
      alphaQuality: 100,
      effort: 6,
      smartSubsample: true,
    })
    .toFile(outputPath);

  const outputStats = fs.statSync(outputPath);
  const savedPercent = Math.round((1 - outputStats.size / inputStats.size) * 100);
  console.log(
    `${job.output}: ${formatKilobytes(inputStats.size)} -> ${formatKilobytes(outputStats.size)} (${savedPercent}% smaller)`,
  );
}

async function main() {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
  for (const job of JOBS) await optimize(job);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
