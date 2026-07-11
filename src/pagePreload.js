import { preloadAterraAndResponsiveScene } from "./generated/AterraAndResponsiveScene";
import { preloadHomeResponsiveScene } from "./generated/HomeResponsiveScene";

const loadAboutScene = () => import("./generated/AboutScene");
const loadEquipmentResponsiveScene = () => import("./generated/EquipmentResponsiveScene");

const PAGE_PRELOADERS = {
  about: loadAboutScene,
  // Main/brand page (root URL, key "")
  "": preloadAterraAndResponsiveScene,
  // Legacy aliases
  and: preloadAterraAndResponsiveScene,
  aterra_and: preloadAterraAndResponsiveScene,
  services: preloadHomeResponsiveScene,
  equipment: () => loadEquipmentResponsiveScene().then((module) => module.preloadEquipmentResponsiveScene?.()),
};

const preloadedPages = new Set();

export function preloadPageScene(page) {
  // Normalize: "home"→"services" legacy alias; undefined/null → ""
  const preloaderKey = page == null ? "" : (page === "home" ? "services" : page);
  const preloader = PAGE_PRELOADERS[preloaderKey];

  if (!preloader || preloadedPages.has(preloaderKey)) {
    return Promise.resolve();
  }

  preloadedPages.add(preloaderKey);

  return Promise.resolve(preloader()).catch((error) => {
    preloadedPages.delete(preloaderKey);
    throw error;
  });
}
