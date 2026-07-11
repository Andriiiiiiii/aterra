import assert from "node:assert/strict";
import {
  createCertificate,
  createPartner,
  createService,
  createTeamMember,
  createVacancy,
  getDefaultCmsContent,
  normalizeCmsContent,
} from "../src/cms/cmsContent.js";
import { buildPartnerLogos, buildPerspectiveProjects } from "../src/cms/cmsAdapters.js";
import { normalizeActionLink } from "../src/actionLinks.js";

const defaults = getDefaultCmsContent();

const filledServices = normalizeCmsContent({ ...defaults, services: [defaults.services[0]] }).services;
assert.equal(filledServices.length, 3, "desktop and mobile require at least three shared services");
assert.equal(new Set(filledServices.map((service) => service.id)).size, 3);

const legacyService = structuredClone(defaults.services[0]);
delete legacyService.equipmentImages[0].src;
legacyService.equipmentImages[0].desktopSrc = "/generated-assets/services-1.png";
legacyService.equipmentImages[0].mobileSrc = "/cms-uploads/aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa.webp";
delete legacyService.resultImageSrc;
legacyService.resultImage = {
  desktopSrc: "/generated-assets/vectors/340_359.webp",
  mobileSrc: "/cms-uploads/bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb.webp",
};
const normalizedLegacy = normalizeCmsContent({ ...defaults, services: [legacyService, ...defaults.services.slice(1)] });
assert.equal(normalizedLegacy.services[0].equipmentImages[0].src, legacyService.equipmentImages[0].mobileSrc);
assert.equal(normalizedLegacy.services[0].resultImageSrc, legacyService.resultImage.mobileSrc);

const explicitlyCleared = structuredClone(defaults.services[0]);
explicitlyCleared.resultImageSrc = "";
explicitlyCleared.equipmentImages[0].src = "";
const normalizedCleared = normalizeCmsContent({ ...defaults, services: [explicitlyCleared, ...defaults.services.slice(1)] });
assert.equal(normalizedCleared.services[0].resultImageSrc, "");
assert.equal(normalizedCleared.services[0].equipmentImages[0].src, "");

const certificate = createCertificate();
certificate.description = "Описание";
certificate.imageSrc = "/cms-uploads/cccccccccccccccccccccccccccccccc.webp";
certificate.downloadSrc = certificate.imageSrc;
const normalizedCertificate = normalizeCmsContent({ ...defaults, certificates: [certificate] }).certificates[0];
assert.equal(normalizedCertificate.description, "Описание");
assert.equal(normalizedCertificate.downloadSrc, certificate.imageSrc);

const coordinates = normalizeCmsContent({
  ...defaults,
  contacts: { ...defaults.contacts, longitude: 73.25, latitude: 60.75 },
}).contacts;
assert.deepEqual([coordinates.longitude, coordinates.latitude], [73.25, 60.75]);

const blankPartner = createPartner();
const normalizedPartner = normalizeCmsContent({ ...defaults, partners: [blankPartner] }).partners[0];
assert.equal(normalizedPartner.imageSrc, "");
const partnerLogos = buildPartnerLogos([normalizedPartner], [{ src: "/fallback.png", width: 10, height: 10, top: 0 }]);
assert.equal(partnerLogos.logos.length, 0, "an empty partner must not borrow another logo");

const emptyProject = { ...defaults.projects[0], summary: "", story: "", equipment: "", imageSrc: "" };
const fallbackProject = {
  heading: { text: "Fallback" },
  descriptionLines: [{ text: "A" }, { text: "B" }, { text: "C" }],
  photoStyle: { backgroundImage: "url(\"/fallback.webp\")" },
};
const [projectBinding] = buildPerspectiveProjects([emptyProject], [fallbackProject]);
assert.deepEqual(projectBinding.descriptionLines.map((line) => line.text), ["", "", ""]);
assert.equal(projectBinding.photoStyle.backgroundImage, "none");

const invalidDimensions = normalizeCmsContent({
  ...defaults,
  partners: [{ ...blankPartner, width: -100, height: 100_000 }],
}).partners[0];
assert.deepEqual([invalidDimensions.width, invalidDimensions.height], [1, 5000]);

for (const created of [createService(), createVacancy(), createPartner(), createTeamMember(), createCertificate()]) {
  assert.match(created.id, /^[a-z-]+-[a-z0-9]+-[a-z0-9]+$/);
}

assert.equal(normalizeActionLink("javascript:alert(1)", "#equipment"), "#equipment");
assert.equal(normalizeActionLink("https://example.com", ""), "https://example.com");

console.log("CMS content tests passed.");
