import { useCallback, useEffect, useRef, useState } from "react";

const INITIAL_SLOTS = ["center", "left", "right"];
const AUTO_SWAP_INTERVAL_MS = 4500;
const TRANSITION_DURATION_MS = 1200;

const ITEM_BASE_SIZES = {
  desktop: { width: 231, height: 222 },
  mobile: { width: 205, height: 198 },
};

const ITEM_CLASSES = {
  desktop: [
    "figma-node node-services-rectangle_116-296-950",
    "figma-node node-services-rectangle_117-296-951",
    "figma-node node-services-rectangle_118-296-952",
  ],
  mobile: [
    "figma-node node-services-slide4-rectangle_116-2-148",
    "figma-node node-services-slide4-rectangle_117-2-149",
    "figma-node node-services-slide4-rectangle_118-2-150",
  ],
};

const ITEM_TITLES = {
  desktop: [
    "Rectangle 116 (296:950)",
    "Rectangle 117 (296:951)",
    "Rectangle 118 (296:952)",
  ],
  mobile: [
    "Rectangle 116 (2:148)",
    "Rectangle 117 (2:149)",
    "Rectangle 118 (2:150)",
  ],
};

const SLOT_STYLES = {
  desktop: {
    left: {
      left: 685,
      top: 1589,
      scale: 192 / 231,
      filter: "grayscale(1) contrast(1.12) brightness(0.93)",
      zIndex: 2,
    },
    center: {
      left: 887,
      top: 1571,
      scale: 1,
      filter: "none",
      zIndex: 3,
    },
    right: {
      left: 1128,
      top: 1589,
      scale: 192 / 231,
      filter: "grayscale(1) contrast(1.3) brightness(0.91)",
      zIndex: 2,
    },
  },
  mobile: {
    left: {
      left: 0,
      top: 177,
      scale: 192 / 205,
      filter: "grayscale(1) contrast(1.12) brightness(0.93)",
      zIndex: 2,
    },
    center: {
      left: 196,
      top: 171,
      scale: 1,
      filter: "none",
      zIndex: 3,
    },
    right: {
      left: 405,
      top: 177,
      scale: 192 / 205,
      filter: "grayscale(1) contrast(1.3) brightness(0.91)",
      zIndex: 2,
    },
  },
};

function figmaUnit(value) {
  return value === 0 ? 0 : `calc(${value} * var(--figma-scale))`;
}

function buildItemStyle(slotName, variant, imageSrc) {
  const slot = SLOT_STYLES[variant][slotName];
  const baseSize = ITEM_BASE_SIZES[variant];
  const style = {
    left: figmaUnit(slot.left),
    top: figmaUnit(slot.top),
    width: figmaUnit(baseSize.width),
    height: figmaUnit(baseSize.height),
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
    backgroundSize: "contain",
    filter: slot.filter,
    transform: `scale(${slot.scale})`,
    transformOrigin: "top left",
    zIndex: slot.zIndex,
    cursor: slotName === "center" ? "default" : "pointer",
    transition:
      `left ${TRANSITION_DURATION_MS}ms cubic-bezier(0.22, 1, 0.36, 1), top ${TRANSITION_DURATION_MS}ms cubic-bezier(0.22, 1, 0.36, 1), transform ${TRANSITION_DURATION_MS}ms cubic-bezier(0.22, 1, 0.36, 1), filter ${TRANSITION_DURATION_MS}ms ease`,
    willChange: "left, top, transform, filter",
    backgroundImage: imageSrc ? `url("${imageSrc}")` : "none",
  };

  return style;
}

export default function EquipmentImageCarousel({ variant = "desktop", images = [] }) {
  const [slotsByIndex, setSlotsByIndex] = useState(INITIAL_SLOTS);
  const [isAutoPlayEnabled, setIsAutoPlayEnabled] = useState(false);
  const nextAutoSlotRef = useRef("left");
  const itemRefs = useRef([]);
  const itemClasses = ITEM_CLASSES[variant] || ITEM_CLASSES.desktop;
  const itemTitles = ITEM_TITLES[variant] || ITEM_TITLES.desktop;

  const swapWithCenter = useCallback((itemIndex) => {
    setSlotsByIndex((currentSlots) => {
      const clickedSlot = currentSlots[itemIndex];
      if (clickedSlot === "center") {
        return currentSlots;
      }

      const centerIndex = currentSlots.findIndex((slot) => slot === "center");
      if (centerIndex < 0) {
        return currentSlots;
      }

      const nextSlots = [...currentSlots];
      nextSlots[itemIndex] = "center";
      nextSlots[centerIndex] = clickedSlot;
      return nextSlots;
    });
  }, []);

  const handleKeyDown = useCallback((event, itemIndex) => {
    if (event.key !== "Enter" && event.key !== " ") {
      return;
    }

    event.preventDefault();
    swapWithCenter(itemIndex);
  }, [swapWithCenter]);

  useEffect(() => {
    setSlotsByIndex(INITIAL_SLOTS);
    nextAutoSlotRef.current = "left";
  }, [variant]);

  useEffect(() => {
    const firstItem = itemRefs.current.find(Boolean);
    if (!firstItem) return undefined;

    const reducedMotionQuery = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    let isNearViewport = false;

    const syncAutoPlay = () => {
      setIsAutoPlayEnabled(
        isNearViewport
        && document.visibilityState !== "hidden"
        && !reducedMotionQuery?.matches,
      );
    };

    const observer = typeof IntersectionObserver === "function"
      ? new IntersectionObserver((entries) => {
        isNearViewport = entries.some((entry) => entry.isIntersecting);
        syncAutoPlay();
      }, { rootMargin: "300px 0px" })
      : null;

    if (observer) {
      observer.observe(firstItem);
    } else {
      isNearViewport = true;
      syncAutoPlay();
    }

    document.addEventListener("visibilitychange", syncAutoPlay);
    reducedMotionQuery?.addEventListener?.("change", syncAutoPlay);

    return () => {
      observer?.disconnect();
      document.removeEventListener("visibilitychange", syncAutoPlay);
      reducedMotionQuery?.removeEventListener?.("change", syncAutoPlay);
    };
  }, [variant]);

  useEffect(() => {
    if (!isAutoPlayEnabled) return undefined;

    const intervalId = window.setInterval(() => {
      setSlotsByIndex((currentSlots) => {
        const targetSlot = nextAutoSlotRef.current;
        nextAutoSlotRef.current = targetSlot === "left" ? "right" : "left";

        const targetIndex = currentSlots.findIndex((slot) => slot === targetSlot);
        const centerIndex = currentSlots.findIndex((slot) => slot === "center");
        if (targetIndex < 0 || centerIndex < 0) {
          return currentSlots;
        }

        const nextSlots = [...currentSlots];
        nextSlots[targetIndex] = "center";
        nextSlots[centerIndex] = targetSlot;
        return nextSlots;
      });
    }, AUTO_SWAP_INTERVAL_MS);

    return () => {
      window.clearInterval(intervalId);
    };
  }, [isAutoPlayEnabled]);

  return (
    <>
      {itemClasses.map((className, itemIndex) => {
        const slotName = slotsByIndex[itemIndex] || INITIAL_SLOTS[itemIndex];
        const isCenter = slotName === "center";

        return (
          <div
            key={className}
            ref={(node) => {
              itemRefs.current[itemIndex] = node;
            }}
            className={className}
            title={itemTitles[itemIndex]}
            role={isCenter ? undefined : "button"}
            tabIndex={isCenter ? undefined : 0}
            onClick={isCenter ? undefined : () => swapWithCenter(itemIndex)}
            onKeyDown={isCenter ? undefined : (event) => handleKeyDown(event, itemIndex)}
            style={buildItemStyle(slotName, variant, images[itemIndex])}
          />
        );
      })}
    </>
  );
}
