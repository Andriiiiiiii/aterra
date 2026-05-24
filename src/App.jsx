import { Suspense, lazy, useEffect, useState } from "react";
import HomeResponsiveScene from "./generated/HomeResponsiveScene";
import { getHashPage } from "./pageRouting";

const loadAboutScene = () => import("./generated/AboutScene");
const loadAterraAndResponsiveScene = () => import("./generated/AterraAndResponsiveScene");
const loadEquipmentResponsiveScene = () => import("./generated/EquipmentResponsiveScene");
const preloadAterraAndResponsiveScene = () => (
  loadAterraAndResponsiveScene().then((module) => module.preloadAterraAndResponsiveScene())
);
const preloadEquipmentResponsiveScene = () => (
  loadEquipmentResponsiveScene().then((module) => module.preloadEquipmentResponsiveScene())
);

const AboutScene = lazy(loadAboutScene);
const AterraAndResponsiveScene = lazy(loadAterraAndResponsiveScene);
const EquipmentResponsiveScene = lazy(loadEquipmentResponsiveScene);

const PAGES = {
  // Main/brand page: no hash (root URL)
  "": AterraAndResponsiveScene,
  // Services page
  services: HomeResponsiveScene,
  equipment: EquipmentResponsiveScene,
  about: AboutScene,
  // Legacy aliases — kept for back-compat
  home: HomeResponsiveScene,
  and: AterraAndResponsiveScene,
  aterra_and: AterraAndResponsiveScene,
};

export default function App() {
  const [page, setPage] = useState(getHashPage);

  useEffect(() => {
    const updatePage = () => setPage(getHashPage());
    window.addEventListener("hashchange", updatePage);
    return () => {
      window.removeEventListener("hashchange", updatePage);
    };
  }, []);

  useEffect(() => {
    const isScrollable = (element) => {
      const overflowY = window.getComputedStyle(element).overflowY;
      return /(auto|scroll|overlay)/.test(overflowY) && element.scrollHeight > element.clientHeight;
    };

    const onWheel = (event) => {
      const wheelInterceptor = window.__figmaWheelInterceptor;

      if (event.defaultPrevented) {
        return;
      }

      let current = event.target instanceof Element ? event.target : null;
      while (current && current !== document.body && current !== document.documentElement) {
        if (isScrollable(current)) {
          return;
        }
        current = current.parentElement;
      }

      if (event.deltaX === 0 && event.deltaY === 0) {
        return;
      }

      if (typeof wheelInterceptor === "function" && wheelInterceptor(event)) {
        return;
      }

      if (event.defaultPrevented) {
        return;
      }

      event.preventDefault();
      window.scrollBy({
        left: event.deltaX,
        top: event.deltaY,
        behavior: "auto",
      });
    };

    window.addEventListener("wheel", onWheel, { capture: true, passive: false });
    return () => window.removeEventListener("wheel", onWheel, true);
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, [page]);

  const Scene = PAGES[page] ?? HomeResponsiveScene;

  return (
    <Suspense fallback={null}>
      <Scene />
    </Suspense>
  );
}
