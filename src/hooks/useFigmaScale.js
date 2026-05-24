import { useLayoutEffect } from "react";

export default function useFigmaScale(rootRef, breakpointPx = 1024) {
  useLayoutEffect(() => {
    const rootElement = rootRef.current;
    if (!rootElement) {
      return undefined;
    }

    const cachedBaseWidths = new Map();
    let lastScale = null;

    const readBaseWidth = (mode) => {
      if (cachedBaseWidths.has(mode)) {
        return cachedBaseWidths.get(mode);
      }

      const computedStyles = window.getComputedStyle(rootElement);
      const baseWidth = Number.parseFloat(computedStyles.getPropertyValue("--figma-base-width"));
      if (!Number.isFinite(baseWidth) || baseWidth <= 0) {
        return null;
      }

      cachedBaseWidths.set(mode, baseWidth);
      return baseWidth;
    };

    const updateScale = () => {
      const viewportWidth = window.visualViewport?.width || window.innerWidth;
      const parentWidth = rootElement.parentElement?.clientWidth;
      const isMobilePage = Boolean(rootElement.closest(".figma-mobile-page"));
      const containerWidth = isMobilePage
        ? viewportWidth
        : Math.min(
          Number.isFinite(parentWidth) && parentWidth > 0 ? parentWidth : viewportWidth,
          viewportWidth,
        );
      if (!Number.isFinite(containerWidth) || containerWidth <= 0) {
        return;
      }

      const nextMode = containerWidth <= breakpointPx ? "mobile" : "desktop";
      if (rootElement.dataset.figmaMode !== nextMode) {
        rootElement.dataset.figmaMode = nextMode;
      }

      const baseWidth = readBaseWidth(nextMode);
      if (!baseWidth) {
        return;
      }

      const nextScale = containerWidth / baseWidth;
      if (lastScale !== null && Math.abs(lastScale - nextScale) < 0.0001) {
        return;
      }

      lastScale = nextScale;
      rootElement.style.setProperty("--figma-scale", `${nextScale}px`);
    };

    updateScale();

    const resizeObserver = typeof ResizeObserver === "function"
      ? new ResizeObserver(updateScale)
      : null;

    if (resizeObserver && rootElement.parentElement) {
      resizeObserver.observe(rootElement.parentElement);
    }

    window.addEventListener("resize", updateScale);
    window.visualViewport?.addEventListener("resize", updateScale);

    return () => {
      resizeObserver?.disconnect();
      window.removeEventListener("resize", updateScale);
      window.visualViewport?.removeEventListener("resize", updateScale);
    };
  }, [breakpointPx, rootRef]);
}
