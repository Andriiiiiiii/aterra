import {
  createResponsiveScene,
  preloadResponsiveScene,
} from "./createResponsiveScene";

const MOBILE_QUERY = "(max-width: 1024px)";

function getForcedMobile() {
  if (typeof window === "undefined") return false;
  try {
    const params = new URLSearchParams(window.location.search);
    if (params.get("mobile") === "1") return true;
    const hash = window.location.hash || "";
    if (hash.includes("mobile=1")) return true;
  } catch (_) {}
  return false;
}

function getIsMobile() {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return false;
  }

  if (getForcedMobile()) return true;

  return window.matchMedia(MOBILE_QUERY).matches;
}

const config = {
  name: "AterraAndResponsiveScene",
  query: MOBILE_QUERY,
  desktopLoader: () => import("./AterraAndScene"),
  mobileLoader: () => import("./AterraAndMobileV2Scene"),
  mediaOptions: {
    getMatch: getIsMobile,
    watchLocation: true,
  },
};

export function preloadAterraAndResponsiveScene() {
  return preloadResponsiveScene(config);
}

export default createResponsiveScene(config);
