import { useLayoutEffect } from "react";

export default function usePartnersMarquee({
  rootRef,
  trackRef,
  stripRef,
  mode,
  baseSpeedPxPerSecond,
}) {
  useLayoutEffect(() => {
    const rootElement = rootRef.current;
    const trackElement = trackRef.current;
    const stripElement = stripRef.current;
    if (!rootElement || !trackElement || !stripElement) {
      return undefined;
    }

    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
      trackElement.style.transform = "translateX(0)";
      return undefined;
    }

    let frameId = 0;
    let previousTimestamp = null;
    let offsetPx = null;
    let stripWidth = 0;
    let effectiveScale = 1;
    let isNearViewport = false;

    const stopAnimation = () => {
      if (frameId) {
        window.cancelAnimationFrame(frameId);
        frameId = 0;
      }
      previousTimestamp = null;
    };

    const canAnimate = () => (
      isNearViewport
      && document.visibilityState !== "hidden"
      && rootElement.dataset.figmaMode === mode
      && stripWidth > 0
    );

    const startAnimation = () => {
      if (!frameId && canAnimate()) {
        frameId = window.requestAnimationFrame(animate);
      }
    };

    const syncAnimation = () => {
      if (canAnimate()) {
        startAnimation();
      } else {
        stopAnimation();
      }
    };

    const measureStrip = () => {
      const previousStripWidth = stripWidth;
      const nextStripWidth = stripElement.getBoundingClientRect().width;
      stripWidth = Number.isFinite(nextStripWidth) && nextStripWidth > 0 ? nextStripWidth : 0;
      const scale = Number.parseFloat(
        window.getComputedStyle(rootElement).getPropertyValue("--figma-scale"),
      );
      effectiveScale = Number.isFinite(scale) && scale > 0 ? scale : 1;

      if (offsetPx === null || stripWidth <= 0) {
        previousTimestamp = null;
        syncAnimation();
        return;
      }

      if (previousStripWidth > 0 && previousStripWidth !== stripWidth) {
        const progress = Math.abs(offsetPx % previousStripWidth) / previousStripWidth;
        offsetPx = -stripWidth * progress;
      }

      previousTimestamp = null;
      syncAnimation();
    };

    const animate = (timestamp) => {
      frameId = 0;
      if (!canAnimate()) {
        previousTimestamp = null;
        return;
      }

      if (offsetPx === null) {
        offsetPx = -stripWidth;
      }

      if (previousTimestamp !== null) {
        const deltaSeconds = Math.min((timestamp - previousTimestamp) / 1000, 0.05);
        offsetPx += baseSpeedPxPerSecond * effectiveScale * deltaSeconds;

        if (offsetPx >= 0) {
          offsetPx -= stripWidth;
        }
      }

      previousTimestamp = timestamp;
      trackElement.style.transform = `translateX(${offsetPx}px)`;
      frameId = window.requestAnimationFrame(animate);
    };

    const handleVisibilityChange = () => {
      previousTimestamp = null;
      syncAnimation();
    };

    const handleViewportResize = () => {
      measureStrip();
    };

    measureStrip();

    const resizeObserver = typeof ResizeObserver === "function"
      ? new ResizeObserver(measureStrip)
      : null;

    resizeObserver?.observe(rootElement);
    resizeObserver?.observe(stripElement);

    const intersectionObserver = typeof IntersectionObserver === "function"
      ? new IntersectionObserver((entries) => {
        isNearViewport = entries.some((entry) => entry.isIntersecting);
        syncAnimation();
      }, { rootMargin: "300px 0px" })
      : null;

    if (intersectionObserver) {
      intersectionObserver.observe(trackElement);
    } else {
      isNearViewport = true;
      syncAnimation();
    }

    const modeObserver = typeof MutationObserver === "function"
      ? new MutationObserver(syncAnimation)
      : null;
    modeObserver?.observe(rootElement, { attributes: true, attributeFilter: ["data-figma-mode"] });

    window.addEventListener("resize", handleViewportResize);
    window.visualViewport?.addEventListener("resize", handleViewportResize);
    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      stopAnimation();
      resizeObserver?.disconnect();
      intersectionObserver?.disconnect();
      modeObserver?.disconnect();
      window.removeEventListener("resize", handleViewportResize);
      window.visualViewport?.removeEventListener("resize", handleViewportResize);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, [baseSpeedPxPerSecond, mode, rootRef, stripRef, trackRef]);
}
