import { useLayoutEffect } from "react";

const MOBILE_SLIDE_SELECTOR = ".node-services-slide3-2-41";
const MOBILE_IMAGE_SELECTOR = ".node-slide3-subtract-image_43-2-43";
const OVERLAY_CLASS = "service-result-scroll-reveal-overlay";
const WHEEL_PROGRESS_DISTANCE = 900;
const MOBILE_DIM_OPACITY = 0;

const DESKTOP_RESULT_SCENE_CONFIGS = [
  {
    imageSelector: ".node-services-subtract-340-359",
    textGroupSelectors: [
      [
        ".node-services-296-934",
      ],
      [
        ".node-services-1-296-947",
        ".node-services-296-941",
        ".node-services--_-_-_-_-_-296-942",
      ],
      [
        ".node-services-2-296-948",
        ".node-services--_-296-943",
        ".node-services--_-_-_-_-_-296-944",
      ],
      [
        ".node-services-3-296-949",
        ".node-services-296-945",
        ".node-services--_-_-_-_-_-_-296-946",
      ],
    ],
  },
  {
    imageSelector: ".node-services-subtract-669-258",
    textGroupSelectors: [
      [
        ".node-services-296-1006",
      ],
      [
        ".node-services-1-296-1023",
        ".node-services-296-1011",
        ".node-services-c-_-_-_-_-_-_-_-_-296-1018",
      ],
      [
        ".node-services-2-296-1024",
        ".node-services-296-1012",
        ".node-services--_-_-_-296-1019",
      ],
      [
        ".node-services-3-296-1025",
        ".node-services-296-1013",
        ".node-services--_-_-_-_-_-296-1020",
      ],
    ],
  },
  {
    imageSelector: ".node-services-subtract-669-442",
    textGroupSelectors: [
      [
        ".node-services-296-1052",
      ],
      [
        ".node-services-1-296-1069",
        ".node-services--_-296-1057",
        ".node-services--_-_-_-_-_-_-_-296-1064",
      ],
      [
        ".node-services-2-296-1070",
        ".node-services-296-1058",
        ".node-services--_-_-_-_-296-1065",
      ],
      [
        ".node-services-3-296-1071",
        ".node-services-296-1059",
        ".node-services--_-_-_-296-1066",
      ],
    ],
  },
];

const MOBILE_TEXT_GROUP_SELECTORS = [
  [
    ".node-services-slide3-1-2-52",
    ".node-services-slide3-2-46",
    ".node-services-slide3--_-_-_-_-_-2-49",
  ],
  [
    ".node-services-slide3-2-2-53",
    ".node-services-slide3--_-2-47",
    ".node-services-slide3--_-_-_-_-_-2-50",
  ],
  [
    ".node-services-slide3-3-2-54",
    ".node-services-slide3-2-48",
    ".node-services-slide3--_-_-_-_-_-_-2-51",
  ],
];

function clamp(value, min = 0, max = 1) {
  return Math.min(max, Math.max(min, value));
}

function smootherStep(value) {
  const t = clamp(value);
  return t * t * t * (t * (t * 6 - 15) + 10);
}

function getContainerForDesktopImage(imageElement, rootElement) {
  return imageElement.closest(".service-extra-wrapper") || rootElement;
}

function collectTextElements(container, selectors, rootElement) {
  const elements = selectors.flatMap((selector) => Array.from(container.querySelectorAll(selector)));

  if (container !== rootElement) {
    return elements;
  }

  return elements.filter((element) => !element.closest(".service-extra-wrapper"));
}

function collectTextGroups(container, selectorGroups, rootElement = null) {
  return selectorGroups
    .map((selectors) => collectTextElements(container, selectors, rootElement))
    .filter((group) => group.length);
}

function flattenTextGroups(textGroups) {
  return textGroups.flatMap((group) => group);
}

function stripGradientBackground(element) {
  const computedBackground = getComputedStyle(element).backgroundImage;
  const urlMatch = computedBackground.match(/url\([^)]+\)/);
  if (!urlMatch) {
    return;
  }

  element.dataset.resultRevealBackground = urlMatch[0];
  element.style.backgroundImage = urlMatch[0];
}

function ensureOverlay(imageElement) {
  let overlay = imageElement.querySelector(`:scope > .${OVERLAY_CLASS}`);
  if (overlay) {
    return overlay;
  }

  overlay = document.createElement("div");
  overlay.className = OVERLAY_CLASS;
  Object.assign(overlay.style, {
    position: "absolute",
    inset: "0",
    backgroundColor: "rgba(0, 0, 0, 0.58)",
    opacity: "0",
    pointerEvents: "none",
    zIndex: "20",
  });

  imageElement.appendChild(overlay);
  return overlay;
}

function prepareTextElement(element) {
  if (!element.dataset.resultRevealBaseOpacity) {
    const computedStyle = getComputedStyle(element);
    const configuredOpacity = parseFloat(
      computedStyle.getPropertyValue("--result-reveal-base-opacity")
    );
    const baseOpacity = Number.isFinite(configuredOpacity)
      ? configuredOpacity
      : parseFloat(computedStyle.opacity);
    element.dataset.resultRevealBaseOpacity = Number.isFinite(baseOpacity) ? String(baseOpacity) : "1";
  }

  element.style.willChange = "opacity, transform";
  element.style.zIndex = "30";
}

function setSceneProgress(scene, progress) {
  const nextProgress = clamp(progress);
  scene.progress = nextProgress;

  scene.overlay.style.opacity = String(scene.dimOpacity || 0);

  scene.textGroups.forEach((group, groupIndex) => {
    const starts = [0.12, 0.30, 0.52, 0.74];
    const ends = [0.28, 0.48, 0.70, 0.92];
    const groupProgress = smootherStep(
      (nextProgress - starts[groupIndex]) / (ends[groupIndex] - starts[groupIndex])
    );

    group.forEach((element) => {
      const baseOpacity = parseFloat(element.dataset.resultRevealBaseOpacity || "1");
      element.style.visibility = scene.hasStarted || nextProgress > 0 ? "visible" : "hidden";
      element.style.opacity = String(baseOpacity * groupProgress);
      element.style.transform = `translateY(${(1 - groupProgress) * 18}px)`;
    });
  });
}

function createDesktopScenes(rootElement) {
  return DESKTOP_RESULT_SCENE_CONFIGS.flatMap((config) => (
    Array.from(rootElement.querySelectorAll(config.imageSelector))
      .map((imageElement) => {
        const container = getContainerForDesktopImage(imageElement, rootElement);
        const textGroups = collectTextGroups(container, config.textGroupSelectors, rootElement);
        const textElements = flattenTextGroups(textGroups);
        if (!textElements.length) {
          return null;
        }

        imageElement.style.overflow = "hidden";

        return {
          imageElement,
          triggerElement: imageElement,
          textGroups,
          textElements,
          overlay: ensureOverlay(imageElement),
          dimOpacity: 0,
          hasStarted: false,
          progress: 0,
        };
      })
      .filter(Boolean)
  ));
}

function createMobileScenes(rootElement) {
  return Array.from(rootElement.querySelectorAll(MOBILE_SLIDE_SELECTOR))
    .map((slideElement) => {
      const imageElement = slideElement.querySelector(MOBILE_IMAGE_SELECTOR);
      if (!imageElement) {
        return null;
      }

      const textGroups = collectTextGroups(slideElement, MOBILE_TEXT_GROUP_SELECTORS);
      const textElements = flattenTextGroups(textGroups);
      if (!textElements.length) {
        return null;
      }

      stripGradientBackground(imageElement);
      imageElement.style.overflow = "hidden";

      return {
        imageElement: slideElement,
        triggerElement: slideElement,
        textGroups,
        textElements,
        overlay: ensureOverlay(imageElement),
        dimOpacity: MOBILE_DIM_OPACITY,
        hasStarted: false,
        progress: 0,
      };
    })
    .filter(Boolean);
}

function getLockTop(rootElement, variant) {
  const headerElement = rootElement.ownerDocument.querySelector(".figma-siteheader");
  const headerBottom = headerElement?.getBoundingClientRect().bottom;
  if (Number.isFinite(headerBottom)) {
    return headerBottom;
  }

  return variant === "mobile" ? 64 : Math.max(72, window.innerHeight * 0.16);
}

function getSceneLockScrollY(scene, rootElement, variant) {
  const rect = scene.triggerElement.getBoundingClientRect();
  const lockTop = getLockTop(rootElement, variant);
  return window.scrollY + rect.top - lockTop;
}

function getActiveScene(scenes, rootElement, variant, direction) {
  if (direction <= 0) {
    return null;
  }

  const lockTop = getLockTop(rootElement, variant);
  const activationTolerance = variant === "mobile" ? 8 : 12;

  return scenes.find((scene) => {
    const triggerRect = scene.triggerElement.getBoundingClientRect();
    const sceneRect = scene.imageElement.getBoundingClientRect();
    const reachedLockLine = triggerRect.top <= lockTop + activationTolerance;
    const stillVisible = sceneRect.bottom >= lockTop + 80;
    return scene.progress < 1 && reachedLockLine && stillVisible;
  });
}

function resetUnstartedScenesBeforeTrigger(scenes, rootElement, variant) {
  const lockTop = getLockTop(rootElement, variant);
  const activationTolerance = variant === "mobile" ? 8 : 12;

  scenes.forEach((scene) => {
    if (scene.hasStarted || scene.progress >= 1) {
      return;
    }

    const triggerRect = scene.triggerElement.getBoundingClientRect();
    if (triggerRect.top > lockTop + activationTolerance && scene.progress !== 0) {
      setSceneProgress(scene, 0);
    }
  });
}

export default function useServiceResultScrollReveal(rootRef, variant, refreshKey = "") {
  useLayoutEffect(() => {
    const rootElement = rootRef.current;
    if (!rootElement) {
      return undefined;
    }

    const scenes = variant === "mobile"
      ? createMobileScenes(rootElement)
      : createDesktopScenes(rootElement);

    if (variant === "mobile") {
      scenes.forEach((scene) => {
        scene.overlay.style.opacity = String(scene.dimOpacity || 0);
      });

      return () => {
        scenes.forEach((scene) => {
          scene.overlay.remove();
        });
      };
    }

    scenes.forEach((scene) => {
      scene.textElements.forEach(prepareTextElement);
      setSceneProgress(scene, 0);
    });

    let lockedScene = null;
    let lockedScrollY = 0;

    const releaseLock = () => {
      lockedScene = null;
      lockedScrollY = 0;
    };

    const handleWheel = (event) => {
      if (!scenes.length || event.deltaY === 0) {
        return;
      }

      const direction = Math.sign(event.deltaY);
      if (direction < 0) {
        releaseLock();
        return;
      }

      const activeScene = lockedScene || getActiveScene(scenes, rootElement, variant, direction);
      if (!activeScene) {
        return;
      }

      if (!lockedScene) {
        lockedScene = activeScene;
        activeScene.hasStarted = true;
        lockedScrollY = getSceneLockScrollY(activeScene, rootElement, variant);
      }

      const nextProgress = activeScene.progress + (event.deltaY / WHEEL_PROGRESS_DISTANCE);
      const clampedProgress = clamp(nextProgress);

      event.preventDefault();
      window.scrollTo({ top: lockedScrollY, left: 0, behavior: "auto" });
      setSceneProgress(activeScene, clampedProgress);

      const completedForward = direction > 0 && clampedProgress >= 1 && nextProgress >= 1.04;

      if (completedForward) {
        releaseLock();
      }
    };

    const handleScroll = () => {
      if (lockedScene) {
        window.scrollTo({ top: lockedScrollY, left: 0, behavior: "auto" });
        return;
      }

      resetUnstartedScenesBeforeTrigger(scenes, rootElement, variant);
    };

    const handleResize = () => {
      if (lockedScene) {
        lockedScrollY = getSceneLockScrollY(lockedScene, rootElement, variant);
      }
    };

    window.addEventListener("wheel", handleWheel, { passive: false });
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleResize);
    window.visualViewport?.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("wheel", handleWheel);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
      window.visualViewport?.removeEventListener("resize", handleResize);

      scenes.forEach((scene) => {
        scene.textElements.forEach((element) => {
          element.style.opacity = "";
          element.style.transform = "";
          element.style.willChange = "";
          element.style.zIndex = "";
          element.style.visibility = "";
        });
        scene.overlay.remove();
      });
    };
  }, [refreshKey, rootRef, variant]);
}
