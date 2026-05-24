import { useEffect, useRef, useState } from "react";

const SERVICE_SOURCES = [
  "/generated-assets/services-1.png",
  "/generated-assets/services-2.png",
  "/generated-assets/services-3.png",
];

const SLOT_SELECTORS = {
  desktop: [
    ".node-services-group_22-aef068dd-0a3d-4ffb-b5f8-753652dab43c-photoroom_5-669-452",
    ".node-services-group_20-accdee97-2d0b-402d-8b8a-a52e2f062d76-photoroom_1-669-450",
    ".node-services-group_21-d3560a37-6323-4cbb-b0f3-a6c6ba1ca8f5-photoroom_1-669-454",
  ],
  mobile: [
    ".node-slide10-group_22-aef068dd-0a3d-4ffb-b5f8-753652dab43c-photoroom_5-2-170",
    ".node-slide10-group_20-accdee97-2d0b-402d-8b8a-a52e2f062d76-photoroom_1-2-173",
    ".node-slide10-group_21-d3560a37-6323-4cbb-b0f3-a6c6ba1ca8f5-photoroom_1-2-163",
  ],
};

const INITIAL_ORDER = [0, 1, 2];
const CENTER_SLOT_INDEX = 1;
const ROTATION_INTERVAL_MS = 5000;
const SWAP_TRANSITION_MS = 1200;

function swapSlots(order, firstIndex, secondIndex) {
  const nextOrder = [...order];
  [nextOrder[firstIndex], nextOrder[secondIndex]] = [nextOrder[secondIndex], nextOrder[firstIndex]];
  return nextOrder;
}

export default function useHomeServiceIllustrations(rootRef, variant) {
  const [order, setOrder] = useState(INITIAL_ORDER);
  const [phase, setPhase] = useState("idle");
  const [isActive, setIsActive] = useState(() => variant !== "desktop");
  const nextSwapSideRef = useRef("left");

  useEffect(() => {
    setOrder([...INITIAL_ORDER]);
    setPhase("idle");
    setIsActive(variant !== "desktop");
    nextSwapSideRef.current = "left";
  }, [variant]);

  useEffect(() => {
    if (variant !== "desktop") {
      setIsActive(true);
      return undefined;
    }

    const rootElement = rootRef.current;
    if (!rootElement) {
      return undefined;
    }

    const firstSelector = SLOT_SELECTORS[variant]?.[0];
    if (!firstSelector) {
      setIsActive(true);
      return undefined;
    }

    const targetElement = rootElement.querySelector(firstSelector);
    if (!targetElement) {
      setIsActive(true);
      return undefined;
    }

    if (typeof window === "undefined" || typeof IntersectionObserver !== "function") {
      setIsActive(true);
      return undefined;
    }

    const viewportHeight = window.visualViewport?.height || window.innerHeight || 0;
    if (targetElement.getBoundingClientRect().top <= viewportHeight + 1200) {
      setIsActive(true);
      return undefined;
    }

    const observer = new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.isIntersecting || entry.intersectionRatio > 0)) {
        setIsActive(true);
        observer.disconnect();
      }
    }, {
      root: null,
      rootMargin: "1200px 0px",
      threshold: 0.01,
    });

    observer.observe(targetElement);

    return () => {
      observer.disconnect();
    };
  }, [rootRef, variant]);

  useEffect(() => {
    if (variant !== "desktop" || !isActive) {
      return undefined;
    }

    let isCancelled = false;
    let startTimeoutId = null;
    let swapTimeoutId = null;
    let endTimeoutId = null;

    const scheduleNextSwap = () => {
      startTimeoutId = window.setTimeout(() => {
        if (isCancelled) {
          return;
        }

        setPhase("out");

        swapTimeoutId = window.setTimeout(() => {
          if (isCancelled) {
            return;
          }

          const sideIndex = nextSwapSideRef.current === "left" ? 0 : 2;
          nextSwapSideRef.current = nextSwapSideRef.current === "left" ? "right" : "left";
          setOrder((currentOrder) => swapSlots(currentOrder, CENTER_SLOT_INDEX, sideIndex));
          setPhase("in");
        }, SWAP_TRANSITION_MS / 2);

        endTimeoutId = window.setTimeout(() => {
          if (isCancelled) {
            return;
          }

          setPhase("idle");
          scheduleNextSwap();
        }, SWAP_TRANSITION_MS);
      }, ROTATION_INTERVAL_MS);
    };

    scheduleNextSwap();

    return () => {
      isCancelled = true;
      if (startTimeoutId !== null) {
        window.clearTimeout(startTimeoutId);
      }
      if (swapTimeoutId !== null) {
        window.clearTimeout(swapTimeoutId);
      }
      if (endTimeoutId !== null) {
        window.clearTimeout(endTimeoutId);
      }
    };
  }, [isActive, variant]);

  // Re-apply the image sources after every animation step so CMS bindings cannot restore the old assets.
  useEffect(() => {
    const rootElement = rootRef.current;
    if (!rootElement || !isActive) {
      return;
    }

    const selectors = SLOT_SELECTORS[variant] ?? [];

    selectors.forEach((selector, slotIndex) => {
      const element = rootElement.querySelector(selector);
      if (!element) {
        return;
      }

      const imageIndex = order[slotIndex] ?? slotIndex;
      const isDesktopCenter = variant === "desktop" && slotIndex === CENTER_SLOT_INDEX;
      const shouldFade = variant === "desktop" && phase === "out";
      const shouldLift = variant === "desktop" && phase === "in";
      const translateX = slotIndex === 0 ? "-6%" : (slotIndex === 2 ? "6%" : "0");

      element.style.backgroundImage = `url("${SERVICE_SOURCES[imageIndex]}")`;
      element.style.backgroundPosition = "center center";
      element.style.backgroundRepeat = "no-repeat";
      element.style.backgroundSize = "contain";
      element.style.filter = variant === "desktop" && !isDesktopCenter ? "grayscale(1)" : "none";
      element.style.opacity = shouldFade ? "0.28" : "1";
      element.style.transition = "opacity 600ms ease, filter 900ms ease, transform 900ms cubic-bezier(0.22, 1, 0.36, 1)";
      element.style.transform = shouldFade
        ? `translateX(${translateX}) scale(${isDesktopCenter ? "0.96" : "0.94"})`
        : `translateX(0) scale(${isDesktopCenter ? (shouldLift ? "1.04" : "1.02") : "1"})`;
      element.style.transformOrigin = "center center";
      element.style.willChange = "opacity, filter, transform";
    });
  }, [isActive, order, phase, rootRef, variant]);
}
