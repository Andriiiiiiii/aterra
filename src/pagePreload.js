const loadAboutScene = () => import("./generated/AboutScene");
const loadAterraAndResponsiveScene = () => import("./generated/AterraAndResponsiveScene");
const loadEquipmentResponsiveScene = () => import("./generated/EquipmentResponsiveScene");

const PAGE_PRELOADERS = {
  about: loadAboutScene,
  // Main/brand page (root URL, key "")
  "": () => loadAterraAndResponsiveScene().then((module) => module.preloadAterraAndResponsiveScene?.()),
  // Legacy aliases
  and: () => loadAterraAndResponsiveScene().then((module) => module.preloadAterraAndResponsiveScene?.()),
  aterra_and: () => loadAterraAndResponsiveScene().then((module) => module.preloadAterraAndResponsiveScene?.()),
  equipment: () => loadEquipmentResponsiveScene().then((module) => module.preloadEquipmentResponsiveScene?.()),
};

const preloadedPages = new Set();

export function preloadPageScene(page) {
  // Normalize: "home"→"services" legacy alias; undefined/null → ""
  const normalizedPage = page == null ? "" : (page === "home" ? "services" : page);
  const preloaderKey = normalizedPage === "services" ? "" : normalizedPage;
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
