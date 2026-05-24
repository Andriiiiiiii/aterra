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

    const resetAnimation = () => {
      previousTimestamp = null;
    };

    const measureStrip = () => {
      const previousStripWidth = stripWidth;
      const nextStripWidth = stripElement.getBoundingClientRect().width;
      stripWidth = Number.isFinite(nextStripWidth) && nextStripWidth > 0 ? nextStripWidth : 0;

      if (offsetPx === null || stripWidth <= 0) {
        resetAnimation();
        return;
      }

      if (previousStripWidth > 0 && previousStripWidth !== stripWidth) {
        const progress = Math.abs(offsetPx % previousStripWidth) / previousStripWidth;
        offsetPx = -stripWidth * progress;
      }

      resetAnimation();
    };

    const animate = (timestamp) => {
      const scale = Number.parseFloat(
        window.getComputedStyle(rootElement).getPropertyValue("--figma-scale"),
      );
      const effectiveScale = Number.isFinite(scale) && scale > 0 ? scale : 1;

      if (
        document.visibilityState === "hidden"
        || rootElement.dataset.figmaMode !== mode
        || stripWidth <= 0
      ) {
        previousTimestamp = timestamp;
        frameId = window.requestAnimationFrame(animate);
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

    measureStrip();

    const resizeObserver = typeof ResizeObserver === "function"
      ? new ResizeObserver(measureStrip)
      : null;

    resizeObserver?.observe(rootElement);
    resizeObserver?.observe(stripElement);

    frameId = window.requestAnimationFrame(animate);
    window.addEventListener("resize", resetAnimation);
    window.visualViewport?.addEventListener("resize", resetAnimation);
    document.addEventListener("visibilitychange", resetAnimation);

    return () => {
      window.cancelAnimationFrame(frameId);
      resizeObserver?.disconnect();
      window.removeEventListener("resize", resetAnimation);
      window.visualViewport?.removeEventListener("resize", resetAnimation);
      document.removeEventListener("visibilitychange", resetAnimation);
    };
  }, [baseSpeedPxPerSecond, mode, rootRef, stripRef, trackRef]);
}
