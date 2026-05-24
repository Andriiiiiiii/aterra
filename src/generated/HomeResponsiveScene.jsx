import {
  createResponsiveScene,
  preloadResponsiveScene,
} from "./createResponsiveScene";

const MOBILE_MEDIA_QUERY = "(max-width: 1024px)";

const config = {
  name: "HomeResponsiveScene",
  query: MOBILE_MEDIA_QUERY,
  desktopLoader: () => import("./HomeScene"),
  mobileLoader: () => import("./HomeMobileV2Scene"),
};

export function preloadHomeResponsiveScene() {
  return preloadResponsiveScene(config);
}

if (typeof window !== "undefined") {
  void preloadHomeResponsiveScene();
}

export default createResponsiveScene(config);
