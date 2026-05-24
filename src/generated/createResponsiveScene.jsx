import { lazy } from "react";
import useMediaQuery from "../hooks/useMediaQuery";

function resolveMatch(query, mediaOptions = {}) {
  const { defaultValue = false, getMatch = null } = mediaOptions;

  if (typeof getMatch === "function") {
    const resolved = getMatch();
    if (typeof resolved === "boolean") {
      return resolved;
    }
  }

  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return defaultValue;
  }

  return window.matchMedia(query).matches;
}

export function preloadResponsiveScene({
  query,
  desktopLoader,
  mobileLoader,
  mediaOptions,
}) {
  return resolveMatch(query, mediaOptions) ? mobileLoader() : desktopLoader();
}

export function createResponsiveScene({
  name,
  query,
  desktopLoader,
  mobileLoader,
  mediaOptions,
}) {
  const DesktopScene = lazy(desktopLoader);
  const MobileScene = lazy(mobileLoader);

  function ResponsiveScene() {
    const isMobile = useMediaQuery(query, mediaOptions);
    return isMobile ? <MobileScene /> : <DesktopScene />;
  }

  ResponsiveScene.displayName = name;

  return ResponsiveScene;
}
