import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { useCmsContent } from "../cms/CmsContentContext";
import { buildPartnerLogos, buildPerspectiveProjects, formatContactsText, getActiveVacancy } from "../cms/cmsAdapters";
import { openActionLink } from "../actionLinks";
import {
  getButtonLikeProps,
  navigateToAboutPage,
  navigateToBrandPage,
  navigateToEquipmentPage,
  navigateToHomePage,
  navigateToService,
  scrollToPageBottom,
  scrollToPageTop,
} from "../components/navigation/navigationUtils";
import SiteHeader from "./SiteHeader";
import useFigmaScale from "../hooks/useFigmaScale";
import usePartnersMarquee from "../hooks/usePartnersMarquee";
import { getVisibleServices } from "../cms/useHomeServicesBindings";
import "./aterraandmobilev2scene.css";
import ContactsSlide from "../components/contacts/ContactsSlide";
import PerspectiveProject from "./PerspectiveProject";

const defaultPartnerLogos = [
  {
    src: "/generated-assets/partners/partn1.png",
    alt: "Партнер 1",
    left: 0,
    top: 14.9366,
    width: 335.0004,
    height: 96.4827,
  },
  {
    src: "/generated-assets/partners/partn2.png",
    alt: "Партнер 2",
    left: 384.945,
    top: 29.1978,
    width: 226.8662,
    height: 67.9604,
  },
  {
    src: "/generated-assets/partners/partn3.png",
    alt: "Партнер 3",
    left: 661.7558,
    top: 42.8724,
    width: 226.8672,
    height: 40.6111,
  },
  {
    src: "/generated-assets/partners/partn4.png",
    alt: "Партнер 4",
    left: 938.5676,
    top: 18.5137,
    width: 226.8662,
    height: 89.3286,
  },
  {
    src: "/generated-assets/partners/partn5.png",
    alt: "Партнер 5",
    left: 1215.3784,
    top: 27.73,
    width: 226.8662,
    height: 70.8958,
  },
  {
    src: "/generated-assets/partners/partn6.png",
    alt: "Партнер 6",
    left: 1492.1892,
    top: 44.6868,
    width: 226.8662,
    height: 36.9824,
  },
  {
    src: "/generated-assets/partners/partn7.png",
    alt: "Партнер 7",
    left: 1769,
    top: 5.213,
    width: 226.8662,
    height: 115.9299,
  },
];

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

function easeOutCubic(progress) {
  return 1 - ((1 - progress) ** 3);
}

const SERVICES_TITLE_PIN_VIEWPORT_RATIO = 116 / 900;
const SERVICES_CRACK_PHASE_DISTANCE = 180;
const SERVICES_CRACK_SPREAD_MULTIPLIER = 0.5;
const PROJECT_TITLE_CAPTURE_LEAD_Y = 14;
const PROJECT_STACK_VISIBLE_GAP_Y = 12;
const PROJECT_SCROLL_SCRUB_MULTIPLIER = 2.1;
const PROJECT_SCROLL_MAX_EVENT_DELTA_PX = 160;
const PROJECT_SCROLL_CAPTURE_EPSILON = 1;
const PROJECT_SCROLL_RELEASE_HOLD_Y = 0;
const PROJECT_REENTRY_HEADER_CLEARANCE_PX = 12;
const PROJECT_TOUCH_MOMENTUM_CAPTURE_MS = 2500;
const PROJECT_PIN_SETTLE_MIN_MS = 150;
const PROJECT_PIN_SETTLE_MAX_MS = 240;
const PROJECT_UPWARD_RELEASE_THRESHOLD_PX = 8;
const MOBILE_POST_PROJECT_START_Y = 3805;
const MOBILE_PROJECT_LAYOUT_COLLAPSE_Y = 1023;

const servicesCrackGroups = [
  [
    { x: 12, y: 7, rotate: 2.5 },
    { x: -6, y: -13, rotate: -4 },
    { x: -12, y: 6, rotate: -2 },
    { x: 9, y: 11, rotate: 3.2 },
  ],
  [
    { x: -13, y: -6, rotate: -2.5 },
    { x: 8, y: -12, rotate: 3.5 },
    { x: 14, y: 10, rotate: 3 },
    { x: -10, y: 11, rotate: -3.5 },
  ],
  [
    { x: 11, y: 8, rotate: 2.5 },
    { x: -5, y: -11, rotate: -3.5 },
    { x: -13, y: 5, rotate: -2.8 },
    { x: 12, y: 11, rotate: 3.8 },
  ],
];

const CMS_TEXT_STYLE = {
  whiteSpace: "pre-line",
  overflowWrap: "anywhere",
};

const defaultPerspectiveProjects = [
  {
    projectId: "project-1",
    wrapperTitle: "Перспективный проект 1",
    backgroundNode: (
      <div className="figma-node node-main-vector_7-1-112" title="Vector 7 (1:112)">
      </div>
    ),
    heading: {
      className: "node-main--_-1-115",
      title: "Электрическая лаборатория (1:115)",
      text: "Электрическая лаборатория",
    },
    descriptionLines: [
      {
        className: "node-main--_-_-_-1-118",
        title: "Описание, подробнее раскрывающее заголовок (1:118)",
        text: "Описание, подробнее раскрывающее заголовок",
      },
      {
        className: "node-main--_-_-_-_-_-_-_-_-_-1-128",
        title: "Текст о поставленных задачах проекта, упоминание заказчика, рассказ о перспективах. (1:128)",
        text: "Текст о поставленных задачах проекта, упоминание заказчика, рассказ о перспективах.",
      },
      {
        className: "node-main--_-_-_-_-_-_-_-_-_-_-_-_-1-131",
        title: "Информация об оборудовании, использующемся на проекте, расклад по затраченному времени и стадиях готовности (1:131)",
        text: "Информация об оборудовании, использующемся на проекте, расклад по затраченному времени и стадиях готовности",
      },
    ],
    photoNode: (
      <div className="figma-node node-main-rectangle_120-1-134" title="Rectangle 120 (1:134)" />
    ),
  },
  {
    projectId: "project-2",
    wrapperTitle: "Перспективный проект 2",
    backgroundNode: (
      <div className="figma-node node-main-vector_8-1-113" title="Vector 8 (1:113)">
      </div>
    ),
    heading: {
      className: "node-main--_2-1-116",
      title: "Проект 2 (1:116)",
      text: "Проект 2",
    },
    descriptionLines: [
      {
        className: "node-main--_-_-_-1-119",
        title: "Описание, подробнее раскрывающее заголовок (1:119)",
        text: "Описание, подробнее раскрывающее заголовок",
      },
      {
        className: "node-main--_-_-_-_-_-_-_-_-_-1-129",
        title: "Текст о поставленных задачах проекта, упоминание заказчика, рассказ о перспективах. (1:129)",
        text: "Текст о поставленных задачах проекта, упоминание заказчика, рассказ о перспективах.",
      },
      {
        className: "node-main--_-_-_-_-_-_-_-_-_-_-_-_-1-132",
        title: "Информация об оборудовании, использующемся на проекте, расклад по затраченному времени и стадиях готовности (1:132)",
        text: "Информация об оборудовании, использующемся на проекте, расклад по затраченному времени и стадиях готовности",
      },
    ],
    photoNode: (
      <div className="figma-node node-main-rectangle_121-1-135" title="Rectangle 121 (1:135)" />
    ),
  },
  {
    projectId: "project-3",
    wrapperTitle: "Перспективный проект 3",
    backgroundNode: (
      <div className="figma-node node-main-vector_9-1-114" title="Vector 9 (1:114)">
      </div>
    ),
    heading: {
      className: "node-main--_2-1-117",
      title: "Проект 2 (1:117)",
      text: "Проект 2",
    },
    descriptionLines: [
      {
        className: "node-main--_-_-_-1-120",
        title: "Описание, подробнее раскрывающее заголовок (1:120)",
        text: "Описание, подробнее раскрывающее заголовок",
      },
      {
        className: "node-main--_-_-_-_-_-_-_-_-_-1-130",
        title: "Текст о поставленных задачах проекта, упоминание заказчика, рассказ о перспективах. (1:130)",
        text: "Текст о поставленных задачах проекта, упоминание заказчика, рассказ о перспективах.",
      },
      {
        className: "node-main--_-_-_-_-_-_-_-_-_-_-_-_-1-133",
        title: "Информация об оборудовании, использующемся на проекте, расклад по затраченному времени и стадиях готовности (1:133)",
        text: "Информация об оборудовании, использующемся на проекте, расклад по затраченному времени и стадиях готовности",
      },
    ],
    photoNode: (
      <div className="figma-node node-main-rectangle_122-1-136" title="Rectangle 122 (1:136)" />
    ),
  },
];

export default function AterraAndMobileV2Scene() {
  const rootRef = useRef(null);
  const statsAnchorRef = useRef(null);
  const carouselSlideRefs = useRef([]);
  const carouselManualIndexRef = useRef(null);
  const carouselTouchRef = useRef(null);
  const crackRefs = useRef([]);
  const projectTitleRef = useRef(null);
  const projectRefs = useRef([]);
  const lockedProgressRef = useRef(null);
  const releaseCarryRef = useRef(0);
  const releaseOriginScrollYRef = useRef(null);
  const pinnedScrollYRef = useRef(null);
  const projectExitedBottomRef = useRef(false);
  const furthestProjectProgressRef = useRef(0);
  const projectTouchRef = useRef(null);
  const whyTitleRef = useRef(null);
  const partnersTrackRef = useRef(null);
  const partnersStripRef = useRef(null);
  const { contacts, projects, services, vacancies, partners, vacanciesIntro } = useCmsContent();
  const contactsText = formatContactsText(contacts);
  const visibleServices = getVisibleServices(services);
  const perspectiveProjects = buildPerspectiveProjects(projects, defaultPerspectiveProjects);
  const { logos: partnerLogos, stripWidth: partnersStripWidth } = buildPartnerLogos(partners, defaultPartnerLogos);
  const [activeVacancyIndex, setActiveVacancyIndex] = useState(0);
  const {
    vacancy: activeVacancy,
    requirements: vacancyRequirements,
    hasMultiple: hasMultipleVacancies,
  } = getActiveVacancy(vacancies, activeVacancyIndex);


  const handleContactClick = useCallback(() => {
    scrollToPageBottom();
  }, []);

  useFigmaScale(rootRef);
  usePartnersMarquee({
    rootRef,
    trackRef: partnersTrackRef,
    stripRef: partnersStripRef,
    mode: "mobile",
    baseSpeedPxPerSecond: 60,
  });

  useEffect(() => {
    const preloadedImages = [];
    const preloadFrame = window.requestAnimationFrame(() => {
      const backgroundUrls = new Set();

      projectRefs.current.forEach((projectElement) => {
        if (!projectElement) {
          return;
        }

        [projectElement, ...projectElement.querySelectorAll("*")].forEach((element) => {
          element.classList.add("figma-background-ready");
          const backgroundImage = window.getComputedStyle(element).backgroundImage;
          for (const match of backgroundImage.matchAll(/url\(["']?(.*?)["']?\)/g)) {
            if (match[1]) {
              backgroundUrls.add(match[1]);
            }
          }
        });
      });

      backgroundUrls.forEach((source) => {
        const image = new Image();
        image.decoding = "async";
        image.src = source;
        preloadedImages.push(image);
        image.decode?.().catch(() => {});
      });
    });

    return () => {
      window.cancelAnimationFrame(preloadFrame);
      preloadedImages.length = 0;
    };
  }, [projects]);

  useEffect(() => {
    if (vacancies.length === 0 && activeVacancyIndex !== 0) {
      setActiveVacancyIndex(0);
      return;
    }

    if (vacancies.length > 0 && activeVacancyIndex >= vacancies.length) {
      setActiveVacancyIndex(0);
    }
  }, [activeVacancyIndex, vacancies.length]);

  const handleVacancyStep = (direction) => {
    if (!hasMultipleVacancies) {
      return;
    }

    setActiveVacancyIndex((current) => current + direction);
  };

  const handleVacancyApply = () => {
    openActionLink(activeVacancy?.applyLink);
  };

  useLayoutEffect(() => {
    const rootElement = rootRef.current;
    if (!rootElement) {
      return;
    }

    const isMobileMode = () => rootElement.dataset.figmaMode === "mobile";
    const scrollContainer = rootElement.closest(".figma-page");
    const servicesLastVisualSettlePosition = SERVICES_CRACK_PHASE_DISTANCE * servicesCrackGroups.length;

    const resolveScale = () => {
      const scale = Number.parseFloat(
        window.getComputedStyle(rootElement).getPropertyValue("--figma-scale"),
      );

      if (!Number.isFinite(scale) || scale <= 0) {
        return null;
      }

      return scale;
    };

    const getViewportMetrics = () => {
      if (scrollContainer) {
        const rect = scrollContainer.getBoundingClientRect();
        const height = rect.height || scrollContainer.clientHeight;
        return {
          top: rect.top,
          height: height || window.visualViewport?.height || window.innerHeight,
        };
      }

      return {
        top: 0,
        height: window.visualViewport?.height || window.innerHeight,
      };
    };

    // Returns 0..1 progress as the element travels through the viewport.
    // 0 when the element top is at the bottom of the viewport (just entered),
    // 1 when the element bottom is at the top of the viewport (about to leave).
    const measureViewportProgress = (element) => {
      const rect = element.getBoundingClientRect();
      const { top: viewportTop, height: viewportHeight } = getViewportMetrics();
      const total = rect.height + viewportHeight;
      if (total <= 0) {
        return 0;
      }
      const traveled = (viewportTop + viewportHeight) - rect.top;
      return clamp(traveled / total, 0, 1);
    };

    const MOBILE_ACTIVE_SLOT_LEFT = 57;
    const MOBILE_SLOT_GAP_X = 275;
    const MOBILE_INITIAL_ACTIVE = -1.08;
    const MOBILE_FINAL_ACTIVE = 2;
    const mobileSlideBaseLefts = [57, 332, 607];

    const getCarouselScrollActivePosition = () => {
      const firstCarouselSlide = carouselSlideRefs.current[0];
      if (!firstCarouselSlide) {
        return 0;
      }

      const progress = easeOutCubic(measureViewportProgress(firstCarouselSlide));
      return MOBILE_INITIAL_ACTIVE + (progress * (MOBILE_FINAL_ACTIVE - MOBILE_INITIAL_ACTIVE));
    };

    const getCarouselActiveIndex = () => (
      clamp(Math.round(carouselManualIndexRef.current ?? getCarouselScrollActivePosition()), 0, 2)
    );

    const renderCarousel = (activePosition) => {
      carouselSlideRefs.current.forEach((slideElement, slideIndex) => {
        if (!slideElement) return;
        const targetLeft = MOBILE_ACTIVE_SLOT_LEFT + ((slideIndex - activePosition) * MOBILE_SLOT_GAP_X);
        const shiftX = targetLeft - mobileSlideBaseLefts[slideIndex];
        const activeAmount = clamp(1 - Math.abs(slideIndex - activePosition), 0, 1);
        slideElement.style.setProperty("--equipment-shift-x", `${shiftX.toFixed(4)}`);
        slideElement.style.setProperty("--equipment-z-index", `${1 + Math.round(activeAmount * 2)}`);
        slideElement.style.opacity = "1";
        slideElement.style.filter = `saturate(${(0.05 + activeAmount * 0.95).toFixed(4)}) grayscale(${(1 - activeAmount).toFixed(4)}) contrast(${(1.02 + activeAmount * 0.08).toFixed(4)}) brightness(${(0.96 + activeAmount * 0.04).toFixed(4)})`;
      });
    };

    const resetManualCarouselIfOutOfView = () => {
      if (carouselManualIndexRef.current === null) {
        return;
      }

      const firstCarouselSlide = carouselSlideRefs.current[0];
      if (!firstCarouselSlide) {
        carouselManualIndexRef.current = null;
        return;
      }

      const rect = firstCarouselSlide.getBoundingClientRect();
      const { top: viewportTop, height: viewportHeight } = getViewportMetrics();
      const viewportBottom = viewportTop + viewportHeight;
      if (rect.bottom < viewportTop || rect.top > viewportBottom) {
        carouselManualIndexRef.current = null;
      }
    };

    const handleCarouselTouchStart = (event) => {
      if (!isMobileMode() || event.touches.length !== 1) {
        return;
      }

      const touch = event.touches[0];
      carouselTouchRef.current = {
        startX: touch.clientX,
        startY: touch.clientY,
        activeIndex: getCarouselActiveIndex(),
        isHorizontal: false,
      };
    };

    const handleCarouselTouchMove = (event) => {
      const touchState = carouselTouchRef.current;
      if (!touchState || event.touches.length !== 1) {
        return;
      }

      const touch = event.touches[0];
      const deltaX = touch.clientX - touchState.startX;
      const deltaY = touch.clientY - touchState.startY;
      if (!touchState.isHorizontal && Math.abs(deltaX) > 8 && Math.abs(deltaX) > Math.abs(deltaY) * 1.15) {
        touchState.isHorizontal = true;
      }

      if (touchState.isHorizontal) {
        event.preventDefault();
      }
    };

    const handleCarouselTouchEnd = (event) => {
      const touchState = carouselTouchRef.current;
      carouselTouchRef.current = null;
      if (!touchState) {
        return;
      }

      const touch = event.changedTouches[0];
      if (!touch) {
        return;
      }

      const deltaX = touch.clientX - touchState.startX;
      const deltaY = touch.clientY - touchState.startY;
      if (Math.abs(deltaX) < 36 || Math.abs(deltaX) < Math.abs(deltaY) * 1.2) {
        return;
      }

      const nextIndex = clamp(touchState.activeIndex + (deltaX < 0 ? 1 : -1), 0, 2);
      carouselManualIndexRef.current = nextIndex;
      renderCarousel(nextIndex);
    };

    const resetCrackGroup = (element) => {
      if (!element) {
        return;
      }

      element.style.transform = "";
      element.style.removeProperty("--services-crack-progress");
      [...element.querySelectorAll("img")].forEach((pieceElement) => {
        pieceElement.style.removeProperty("--services-piece-shift-x");
        pieceElement.style.removeProperty("--services-piece-shift-y");
        pieceElement.style.removeProperty("--services-piece-rotate");
      });
    };

    const applyServicesCrack = () => {
      const scale = resolveScale();
      const titleElement = rootElement.querySelector(".node-main-1-100");
      if (!scale || !titleElement) {
        crackRefs.current.forEach(resetCrackGroup);
        return;
      }

      const titleRect = titleElement.getBoundingClientRect();
      const { height: viewportHeight } = getViewportMetrics();
      const pinTop = viewportHeight * SERVICES_TITLE_PIN_VIEWPORT_RATIO;
      const rawProgress = (pinTop - titleRect.top) / scale;
      const visualProgress = clamp(rawProgress, 0, servicesLastVisualSettlePosition);

      servicesCrackGroups.forEach((pieceOffsets, groupIndex) => {
        const groupElement = crackRefs.current[groupIndex];
        if (!groupElement) {
          return;
        }

        const groupProgress = easeOutCubic(clamp(
          (visualProgress - (groupIndex * SERVICES_CRACK_PHASE_DISTANCE)) / SERVICES_CRACK_PHASE_DISTANCE,
          0,
          1,
        ));

        groupElement.style.setProperty("--services-crack-progress", groupProgress.toFixed(4));

        [...groupElement.querySelectorAll("img")].forEach((pieceElement, pieceIndex) => {
          const pieceOffset = pieceOffsets[pieceIndex] ?? { x: 0, y: 0, rotate: 0 };
          pieceElement.style.setProperty(
            "--services-piece-shift-x",
            `${pieceOffset.x * groupProgress * SERVICES_CRACK_SPREAD_MULTIPLIER}`,
          );
          pieceElement.style.setProperty(
            "--services-piece-shift-y",
            `${pieceOffset.y * groupProgress * SERVICES_CRACK_SPREAD_MULTIPLIER}`,
          );
          pieceElement.style.setProperty(
            "--services-piece-rotate",
            `${pieceOffset.rotate * groupProgress * SERVICES_CRACK_SPREAD_MULTIPLIER}`,
          );
        });
      });
    };

    const applyAnimations = () => {
      if (!isMobileMode()) {
        // Reset transforms when we are not in mobile mode so desktop layout is unchanged.
        carouselSlideRefs.current.forEach((el) => {
          if (!el) return;
          el.style.transform = "";
          el.style.opacity = "";
          el.style.filter = "";
          el.style.removeProperty("--equipment-shift-x");
          el.style.removeProperty("--equipment-z-index");
        });
        crackRefs.current.forEach(resetCrackGroup);
        rootElement.querySelectorAll("[data-stat-group]").forEach((el) => { el.style.opacity = ""; });
        return;
      }

      // Stats sequential reveal — each group fades in as the why section scrolls into view.
      const statsAnchor = statsAnchorRef.current;
      if (statsAnchor) {
        const statProgress = measureViewportProgress(statsAnchor);
        const g1 = clamp((statProgress - 0.05) / 0.15, 0, 1);
        const g2 = clamp((statProgress - 0.25) / 0.15, 0, 1);
        const g3 = clamp((statProgress - 0.45) / 0.15, 0, 1);
        rootElement.querySelectorAll("[data-stat-group=\"1\"]").forEach((el) => { el.style.opacity = g1; });
        rootElement.querySelectorAll("[data-stat-group=\"2\"]").forEach((el) => { el.style.opacity = g2; });
        rootElement.querySelectorAll("[data-stat-group=\"3\"]").forEach((el) => { el.style.opacity = g3; });
      }

      // 2. Three-image carousel scrolling right-to-left (like desktop equipment carousel).
      resetManualCarouselIfOutOfView();
      renderCarousel(carouselManualIndexRef.current ?? getCarouselScrollActivePosition());

      // Services crack cards mirror the desktop split animation once the
      // section heading reaches its pinned position in the viewport.
      applyServicesCrack();
    };

    let animationFrameId = 0;

    const scheduleAnimations = () => {
      if (animationFrameId !== 0) {
        return;
      }

      animationFrameId = window.requestAnimationFrame(() => {
        animationFrameId = 0;
        applyAnimations();
      });
    };

    applyAnimations();

    const carouselSlides = carouselSlideRefs.current.filter(Boolean);
    carouselSlides.forEach((slideElement) => {
      slideElement.addEventListener("touchstart", handleCarouselTouchStart, { passive: true });
      slideElement.addEventListener("touchmove", handleCarouselTouchMove, { passive: false });
      slideElement.addEventListener("touchend", handleCarouselTouchEnd, { passive: true });
      slideElement.addEventListener("touchcancel", handleCarouselTouchEnd, { passive: true });
    });

    const scrollTarget = scrollContainer || window;
    scrollTarget.addEventListener("scroll", scheduleAnimations, { passive: true });
    window.addEventListener("scroll", scheduleAnimations, { passive: true });
    window.addEventListener("resize", scheduleAnimations);
    window.visualViewport?.addEventListener("resize", scheduleAnimations);
    window.visualViewport?.addEventListener("scroll", scheduleAnimations);

    const observer = typeof MutationObserver === "function"
      ? new MutationObserver(scheduleAnimations)
      : null;
    if (observer) {
      observer.observe(rootElement, { attributes: true, attributeFilter: ["data-figma-mode"] });
    }

    return () => {
      if (animationFrameId !== 0) {
        window.cancelAnimationFrame(animationFrameId);
      }
      scrollTarget.removeEventListener("scroll", scheduleAnimations);
      window.removeEventListener("scroll", scheduleAnimations);
      window.removeEventListener("resize", scheduleAnimations);
      window.visualViewport?.removeEventListener("resize", scheduleAnimations);
      window.visualViewport?.removeEventListener("scroll", scheduleAnimations);
      carouselSlides.forEach((slideElement) => {
        slideElement.removeEventListener("touchstart", handleCarouselTouchStart);
        slideElement.removeEventListener("touchmove", handleCarouselTouchMove);
        slideElement.removeEventListener("touchend", handleCarouselTouchEnd);
        slideElement.removeEventListener("touchcancel", handleCarouselTouchEnd);
      });
      observer?.disconnect();
    };
  }, []);

  // Perspective project stack — same stacking + clip-path animation as desktop,
  // adapted to mobile geometry. Cards stack on top of each other and reveal in turn.
  useLayoutEffect(() => {
    const rootElement = rootRef.current;
    if (!rootElement) {
      return;
    }

    const STACK_OFFSET_FIGMA_2 = -413;
    const STACK_OFFSET_FIGMA_3 = -832;
    const secondProjectStackOffsetY = STACK_OFFSET_FIGMA_2 + PROJECT_STACK_VISIBLE_GAP_Y;
    const thirdProjectStackOffsetY = STACK_OFFSET_FIGMA_3 + (PROJECT_STACK_VISIBLE_GAP_Y * 2);
    const secondOverlayDistance = Math.abs(secondProjectStackOffsetY);
    const thirdOverlayDistance = Math.abs(thirdProjectStackOffsetY - secondProjectStackOffsetY);
    const lastVisualSettlePosition = Math.abs(thirdProjectStackOffsetY);
    const lastLockedPosition = lastVisualSettlePosition + PROJECT_SCROLL_RELEASE_HOLD_Y;
    const scrollContainer = rootElement.closest(".figma-and-mobile-page") || rootElement.closest(".figma-page");
    const scrollTarget = scrollContainer || window;
    let postProjectElements = [];
    let postProjectLayoutApplied = false;
    let canonicalPinScrollY = null;
    let projectRenderFrameId = 0;
    let pendingProjectProgress = null;
    let pinSettleFrameId = 0;
    let pinSettleActive = false;

    const setStylePropertyIfChanged = (element, propertyName, value) => {
      if (element.style.getPropertyValue(propertyName) !== value) {
        element.style.setProperty(propertyName, value);
      }
    };
    let touchMomentumCleanupTimer = 0;

    const isMobileMode = () => rootElement.dataset.figmaMode === "mobile";

    const setProjectScrollPinned = (isPinned) => {
      if (scrollContainer) {
        scrollContainer.classList.toggle("project-scroll-pinned", isPinned);
      }
    };

    const resolveScale = () => {
      const scale = Number.parseFloat(
        window.getComputedStyle(rootElement).getPropertyValue("--figma-scale"),
      );
      if (!Number.isFinite(scale) || scale <= 0) {
        return null;
      }

      return scale;
    };

    const getScrollY = () => (
      scrollContainer ? scrollContainer.scrollTop : window.scrollY
    );

    const scrollToY = (top, force = false) => {
      if (scrollContainer) {
        const nextTop = clamp(top, 0, Math.max(0, scrollContainer.scrollHeight - scrollContainer.clientHeight));
        if (
          !force
          && Math.abs(scrollContainer.scrollTop - nextTop) <= PROJECT_SCROLL_CAPTURE_EPSILON
        ) {
          return;
        }
        scrollContainer.scrollTop = nextTop;
        return;
      }

      if (!force && Math.abs(window.scrollY - top) <= PROJECT_SCROLL_CAPTURE_EPSILON) {
        return;
      }
      window.scrollTo({ top, left: window.scrollX, behavior: "auto" });
    };

    const calculateCanonicalPinScrollY = () => {
      const scale = resolveScale();
      const titleElement = projectTitleRef.current;
      if (!scale || !titleElement) {
        return null;
      }

      const viewportTop = scrollContainer?.getBoundingClientRect().top ?? 0;
      const headerElement = document.querySelector(".figma-siteheader");
      const headerHeight = headerElement?.offsetHeight ?? (60 * scale);
      const targetTitleTop = viewportTop
        + headerHeight
        + PROJECT_REENTRY_HEADER_CLEARANCE_PX
        + (PROJECT_TITLE_CAPTURE_LEAD_Y * scale);

      return getScrollY() + titleElement.getBoundingClientRect().top - targetTitleTop;
    };

    const getCanonicalPinScrollY = () => {
      if (canonicalPinScrollY === null) {
        canonicalPinScrollY = calculateCanonicalPinScrollY();
      }

      return canonicalPinScrollY;
    };

    const cancelPinSettle = () => {
      if (pinSettleFrameId !== 0) {
        window.cancelAnimationFrame(pinSettleFrameId);
        pinSettleFrameId = 0;
      }
      pinSettleActive = false;
    };

    const settleScrollAtProjectPin = (targetScrollY) => {
      cancelPinSettle();

      const startScrollY = getScrollY();
      const distance = targetScrollY - startScrollY;
      if (distance <= PROJECT_SCROLL_CAPTURE_EPSILON) {
        scrollToY(targetScrollY, true);
        return;
      }

      const startedAt = window.performance.now();
      const duration = clamp(
        PROJECT_PIN_SETTLE_MIN_MS + (Math.abs(distance) * 0.25),
        PROJECT_PIN_SETTLE_MIN_MS,
        PROJECT_PIN_SETTLE_MAX_MS,
      );
      pinSettleActive = true;

      const renderSettleFrame = (timestamp) => {
        const progress = clamp((timestamp - startedAt) / duration, 0, 1);
        scrollToY(startScrollY + (distance * easeOutCubic(progress)));

        if (progress < 1) {
          pinSettleFrameId = window.requestAnimationFrame(renderSettleFrame);
          return;
        }

        pinSettleFrameId = 0;
        pinSettleActive = false;
        scrollToY(targetScrollY, true);
      };

      pinSettleFrameId = window.requestAnimationFrame(renderSettleFrame);
    };

    const getProjectAnimationMetrics = () => {
      const scale = resolveScale();
      const pinScrollY = getCanonicalPinScrollY();
      if (!scale || pinScrollY === null) {
        return null;
      }

      const rawProgress = (getScrollY() - pinScrollY) / scale;

      return {
        scale,
        pinScrollY,
        rawProgress,
        clampedProgress: clamp(rawProgress, 0, lastLockedPosition),
      };
    };

    const collectPostProjectElements = () => {
      const scale = resolveScale();
      if (!scale || !isMobileMode()) {
        postProjectElements.forEach((element) => {
          element.classList.remove("post-project-layout-offset");
        });
        postProjectElements = [];
        return;
      }

      if (
        postProjectElements.length > 0
        && postProjectElements.every((element) => element.isConnected)
      ) {
        return;
      }

      postProjectElements.forEach((element) => {
        element.classList.remove("post-project-layout-offset");
      });

      postProjectElements = [...rootElement.children].filter((element) => {
        if (!(element instanceof HTMLElement)) {
          return false;
        }

        if (element.classList.contains("perspective-project")) {
          return false;
        }

        const styles = window.getComputedStyle(element);
        if (styles.position !== "absolute") {
          return false;
        }

        const topPx = Number.parseFloat(styles.top);
        if (!Number.isFinite(topPx)) {
          return false;
        }

        return (topPx / scale) >= MOBILE_POST_PROJECT_START_Y;
      });

      postProjectElements.forEach((element) => {
        element.classList.add("post-project-layout-offset");
      });
    };

    const applyStaticPostProjectLayout = () => {
      if (postProjectLayoutApplied) {
        return;
      }

      rootElement.style.setProperty(
        "--post-project-collapse-y",
        MOBILE_PROJECT_LAYOUT_COLLAPSE_Y.toFixed(4),
      );
      rootElement.style.setProperty(
        "--post-project-offset-y",
        (-MOBILE_PROJECT_LAYOUT_COLLAPSE_Y).toFixed(4),
      );
      postProjectLayoutApplied = true;
    };

    const getProjectReentryThreshold = (projectMetrics) => {
      const scale = projectMetrics?.scale ?? resolveScale();
      const whyTitleElement = whyTitleRef.current;
      if (!scale || !whyTitleElement) {
        return lastLockedPosition + 400;
      }

      const headerElement = document.querySelector(".figma-siteheader");
      const headerBottom = (headerElement?.getBoundingClientRect().bottom ?? 0)
        + PROJECT_REENTRY_HEADER_CLEARANCE_PX;
      const whyTitleRect = whyTitleElement.getBoundingClientRect();

      return projectMetrics.rawProgress + ((whyTitleRect.top - headerBottom) / scale);
    };

    const renderProjectStack = (scrollOffsetY) => {
      const visualProgress = Math.min(Math.max(scrollOffsetY, 0), lastVisualSettlePosition);
      const secondPhaseProgress = clamp(visualProgress / Math.max(secondOverlayDistance, 1), 0, 1);
      const thirdPhaseProgress = clamp(
        (visualProgress - secondOverlayDistance) / Math.max(thirdOverlayDistance, 1),
        0,
        1,
      );

      collectPostProjectElements();
      applyStaticPostProjectLayout();

      projectRefs.current.forEach((projectElement, projectIndex) => {
        if (!projectElement) {
          return;
        }

        let shiftY = 0;
        let activationAmount = 0;

        if (projectIndex === 0) {
          activationAmount = 1 - secondPhaseProgress;
        } else if (projectIndex === 1) {
          shiftY = secondProjectStackOffsetY * secondPhaseProgress;
          activationAmount = clamp(secondPhaseProgress - thirdPhaseProgress, 0, 1);
        } else if (projectIndex === 2) {
          shiftY = (secondProjectStackOffsetY * secondPhaseProgress)
            + ((thirdProjectStackOffsetY - secondProjectStackOffsetY) * thirdPhaseProgress);
          activationAmount = thirdPhaseProgress;
        }

        setStylePropertyIfChanged(
          projectElement,
          "--project-shift-y",
          shiftY.toFixed(4),
        );
        setStylePropertyIfChanged(
          projectElement,
          "--project-active",
          activationAmount.toFixed(4),
        );
      });
    };

    const applyProjectStack = (scrollOffsetY) => {
      pendingProjectProgress = scrollOffsetY;
      if (projectRenderFrameId !== 0) {
        return;
      }

      projectRenderFrameId = window.requestAnimationFrame(() => {
        projectRenderFrameId = 0;
        const nextProgress = pendingProjectProgress;
        pendingProjectProgress = null;
        if (nextProgress !== null) {
          renderProjectStack(nextProgress);
        }
      });
    };

    const resetProjectStack = () => {
      cancelPinSettle();
      if (projectRenderFrameId !== 0) {
        window.cancelAnimationFrame(projectRenderFrameId);
        projectRenderFrameId = 0;
      }
      pendingProjectProgress = null;
      projectRefs.current.forEach((element) => {
        if (!element) return;
        element.style.removeProperty("--project-shift-y");
        element.style.removeProperty("--project-background-shift-y");
        element.style.removeProperty("--project-active");
        element.style.removeProperty("--project-z-index");
      });
      postProjectElements.forEach((element) => {
        element.classList.remove("post-project-layout-offset");
      });
      postProjectElements = [];
      postProjectLayoutApplied = false;
      canonicalPinScrollY = null;
      rootElement.style.removeProperty("--post-project-collapse-y");
      rootElement.style.removeProperty("--post-project-offset-y");
      lockedProgressRef.current = null;
      releaseCarryRef.current = 0;
      releaseOriginScrollYRef.current = null;
      pinnedScrollYRef.current = null;
      projectExitedBottomRef.current = false;
      furthestProjectProgressRef.current = 0;
      projectTouchRef.current = null;
      if (touchMomentumCleanupTimer !== 0) {
        window.clearTimeout(touchMomentumCleanupTimer);
        touchMomentumCleanupTimer = 0;
      }
      setProjectScrollPinned(false);
    };

    const enterProjectPin = ({ touchState = null, consumeGesture = false } = {}) => {
      if (lockedProgressRef.current !== null || projectExitedBottomRef.current) {
        return false;
      }

      const metrics = getProjectAnimationMetrics();
      if (!metrics) {
        return false;
      }

      if (touchState) {
        touchState.captureConsumesGesture = consumeGesture;
        touchState.startedBeforeProject = false;
        touchState.momentumUntil = 0;
      }

      releaseCarryRef.current = 0;
      releaseOriginScrollYRef.current = null;
      const entryProgress = furthestProjectProgressRef.current;
      pinnedScrollYRef.current = metrics.pinScrollY;
      lockedProgressRef.current = entryProgress;
      setProjectScrollPinned(true);
      applyProjectStack(entryProgress);
      settleScrollAtProjectPin(metrics.pinScrollY);
      return true;
    };

    const syncProjectStack = () => {
      if (!isMobileMode()) {
        resetProjectStack();
        return;
      }

      if (lockedProgressRef.current !== null) {
        setProjectScrollPinned(true);
        if (
          !pinSettleActive
          && pinnedScrollYRef.current !== null
          && Math.abs(getScrollY() - pinnedScrollYRef.current) > PROJECT_SCROLL_CAPTURE_EPSILON
        ) {
          scrollToY(pinnedScrollYRef.current);
        }
        applyProjectStack(Math.max(
          lockedProgressRef.current,
          furthestProjectProgressRef.current,
        ));
        return;
      }

      const metrics = getProjectAnimationMetrics();
      if (!metrics) {
        return;
      }

      const touchState = projectTouchRef.current;
      const touchCaptureIsActive = Boolean(
        touchState?.eligible
        && (
          touchState.active
          || (
            touchState.momentumUntil > 0
            && window.performance.now() <= touchState.momentumUntil
          )
        )
      );
      const crossedFromAbove = Boolean(
        touchState?.startedBeforeProject
        && metrics.rawProgress >= 0
      );

      if (
        touchCaptureIsActive
        && touchState.lastDeltaY > 0
        && !projectExitedBottomRef.current
        && crossedFromAbove
      ) {
        enterProjectPin({
          touchState,
          consumeGesture: touchState.active,
        });
        return;
      }

      if (projectExitedBottomRef.current) {
        setProjectScrollPinned(false);
        applyProjectStack(furthestProjectProgressRef.current);
        return;
      }

      if (furthestProjectProgressRef.current > PROJECT_SCROLL_CAPTURE_EPSILON) {
        setProjectScrollPinned(false);
        applyProjectStack(furthestProjectProgressRef.current);
        return;
      }

      setProjectScrollPinned(false);
      applyProjectStack(metrics.clampedProgress);
    };

    const handlePinnedScrollDelta = ({ deltaY, preventDefault }) => {
      if (!isMobileMode()) {
        lockedProgressRef.current = null;
        releaseCarryRef.current = 0;
        releaseOriginScrollYRef.current = null;
        pinnedScrollYRef.current = null;
        projectTouchRef.current = null;
        setProjectScrollPinned(false);
        return false;
      }

      if (deltaY === 0) {
        return lockedProgressRef.current !== null;
      }

      if (pinSettleActive) {
        preventDefault();
        return true;
      }

      if (projectExitedBottomRef.current) {
        lockedProgressRef.current = null;
        releaseCarryRef.current = 0;
        releaseOriginScrollYRef.current = null;
        pinnedScrollYRef.current = null;
        setProjectScrollPinned(false);

        const touchState = projectTouchRef.current;
        if (touchState?.active && touchState.releaseScrollManually) {
          preventDefault();
          scrollToY(getScrollY() + clamp(
            deltaY,
            -PROJECT_SCROLL_MAX_EVENT_DELTA_PX,
            PROJECT_SCROLL_MAX_EVENT_DELTA_PX,
          ));
          return true;
        }

        return false;
      }

      const inputDeltaY = clamp(
        deltaY,
        -PROJECT_SCROLL_MAX_EVENT_DELTA_PX,
        PROJECT_SCROLL_MAX_EVENT_DELTA_PX,
      );

      if (releaseCarryRef.current !== 0) {
        const carryRemaining = releaseCarryRef.current;
        const continuingInCarryDirection = (carryRemaining > 0 && inputDeltaY > 0)
          || (carryRemaining < 0 && inputDeltaY < 0);

        if (!continuingInCarryDirection) {
          releaseCarryRef.current = 0;
          if (
            lockedProgressRef.current !== null
            && releaseOriginScrollYRef.current !== null
          ) {
            pinnedScrollYRef.current = releaseOriginScrollYRef.current;
            scrollToY(releaseOriginScrollYRef.current);
            projectExitedBottomRef.current = false;
            setProjectScrollPinned(true);
          }
          releaseOriginScrollYRef.current = null;
        } else {
          const carryScrollY = Math.sign(carryRemaining)
            * Math.min(Math.abs(inputDeltaY), Math.abs(carryRemaining));
          const residualScrollY = inputDeltaY - carryScrollY;

          preventDefault();
          setProjectScrollPinned(true);
          pinnedScrollYRef.current = null;
          scrollToY(getScrollY() + carryScrollY);

          releaseCarryRef.current = carryRemaining - carryScrollY;

          if (Math.abs(releaseCarryRef.current) <= PROJECT_SCROLL_CAPTURE_EPSILON) {
            releaseCarryRef.current = 0;
            lockedProgressRef.current = null;
            releaseOriginScrollYRef.current = null;
            setProjectScrollPinned(false);

            if (residualScrollY !== 0) {
              scrollToY(getScrollY() + residualScrollY);
            }
          }

          return true;
        }
      }

      const metrics = getProjectAnimationMetrics();
      if (!metrics) {
        return false;
      }

      const reentryThreshold = getProjectReentryThreshold(metrics);
      const scrollingDown = inputDeltaY > 0;
      const scrollingUp = inputDeltaY < 0;
      const naturalScrollDelta = inputDeltaY / metrics.scale;
      const rawNaturalScrollDelta = deltaY / metrics.scale;
      const deltaProgress = naturalScrollDelta * PROJECT_SCROLL_SCRUB_MULTIPLIER;
      const nextNaturalProgress = metrics.rawProgress + deltaProgress;
      const nextNaturalScrollProgress = metrics.rawProgress + rawNaturalScrollDelta;

      if (
        scrollingUp
        && lockedProgressRef.current !== null
        && furthestProjectProgressRef.current > PROJECT_SCROLL_CAPTURE_EPSILON
      ) {
        const touchState = projectTouchRef.current;
        if (touchState?.active) {
          touchState.upwardReleaseDistance += Math.abs(inputDeltaY);
          if (touchState.upwardReleaseDistance < PROJECT_UPWARD_RELEASE_THRESHOLD_PX) {
            preventDefault();
            return true;
          }
        }

        lockedProgressRef.current = null;
        releaseCarryRef.current = 0;
        releaseOriginScrollYRef.current = null;
        pinnedScrollYRef.current = null;
        projectExitedBottomRef.current = true;
        setProjectScrollPinned(false);
        applyProjectStack(furthestProjectProgressRef.current);

        if (touchState?.active) {
          touchState.releaseScrollManually = true;
          preventDefault();
          scrollToY(getScrollY() - touchState.upwardReleaseDistance);
          return true;
        }

        return false;
      }

      const crossingTouchState = projectTouchRef.current;
      const crossingFromAbove = lockedProgressRef.current === null
        && scrollingDown
        && (
          (
            crossingTouchState?.startedBeforeProject
            && (metrics.rawProgress >= 0 || nextNaturalScrollProgress >= 0)
          )
          || (
            !crossingTouchState
            && metrics.rawProgress < 0
            && nextNaturalScrollProgress >= 0
          )
        );

      if (crossingFromAbove) {
        preventDefault();
        enterProjectPin({
          touchState: crossingTouchState,
          consumeGesture: Boolean(crossingTouchState?.active),
        });
        return true;
      }

      let currentProgress = lockedProgressRef.current;
      let nextProgress = null;
      let boundaryScrollY = null;

      if (currentProgress !== null) {
        nextProgress = clamp(currentProgress + deltaProgress, 0, lastLockedPosition);
      } else if (
        (scrollingDown
          && !projectExitedBottomRef.current
          && metrics.rawProgress >= 0
          && metrics.rawProgress < (lastLockedPosition - PROJECT_SCROLL_CAPTURE_EPSILON))
        || (scrollingUp
          && metrics.rawProgress > PROJECT_SCROLL_CAPTURE_EPSILON
          && metrics.rawProgress <= lastLockedPosition
          && !(projectExitedBottomRef.current && metrics.rawProgress > reentryThreshold))
      ) {
        const wasPostExit = projectExitedBottomRef.current;
        currentProgress = wasPostExit ? lastLockedPosition : metrics.clampedProgress;
        if (projectExitedBottomRef.current) projectExitedBottomRef.current = false;
        nextProgress = clamp(nextNaturalProgress, 0, lastLockedPosition);
        if (!wasPostExit) {
          boundaryScrollY = metrics.pinScrollY;
        }
      } else if (
        scrollingUp
        && metrics.rawProgress > reentryThreshold
        && nextNaturalScrollProgress <= reentryThreshold
      ) {
        projectExitedBottomRef.current = false;
        currentProgress = lastLockedPosition;
        const capturedOvershoot = Math.min(
          Math.max(reentryThreshold - nextNaturalScrollProgress, 0),
          Math.abs(naturalScrollDelta),
        );
        nextProgress = clamp(
          lastLockedPosition
            - (capturedOvershoot * PROJECT_SCROLL_SCRUB_MULTIPLIER),
          0,
          lastLockedPosition,
        );
        boundaryScrollY = getScrollY() + ((reentryThreshold - metrics.rawProgress) * metrics.scale);
      }

      if (nextProgress === null) {
        lockedProgressRef.current = null;
        releaseOriginScrollYRef.current = null;
        pinnedScrollYRef.current = null;
        setProjectScrollPinned(false);
        return false;
      }

      const leavingAnimationRange = (nextProgress === 0 && scrollingUp)
        || (nextProgress === lastLockedPosition && scrollingDown);

      preventDefault();

      if (boundaryScrollY !== null) {
        scrollToY(boundaryScrollY);
      }

      if (pinnedScrollYRef.current === null || boundaryScrollY !== null) {
        pinnedScrollYRef.current = boundaryScrollY ?? getScrollY();
      }
      if (scrollingDown) {
        if (projectTouchRef.current) {
          projectTouchRef.current.upwardReleaseDistance = 0;
        }
        furthestProjectProgressRef.current = Math.max(
          furthestProjectProgressRef.current,
          nextProgress,
        );
      }

      const visualProgress = Math.max(
        nextProgress,
        furthestProjectProgressRef.current,
      );
      lockedProgressRef.current = visualProgress;
      setProjectScrollPinned(true);
      applyProjectStack(visualProgress);

      if (leavingAnimationRange) {
        if (scrollingDown) projectExitedBottomRef.current = true;
        const releaseBaseProgress = boundaryScrollY !== null && currentProgress !== null
          ? currentProgress
          : metrics.rawProgress;
        const rawReleaseCarry = (nextProgress - releaseBaseProgress) * metrics.scale;
        const maxReleaseCarry = PROJECT_SCROLL_RELEASE_HOLD_Y * metrics.scale;
        releaseCarryRef.current = Math.sign(rawReleaseCarry)
          * Math.min(Math.abs(rawReleaseCarry), maxReleaseCarry);
        releaseOriginScrollYRef.current = pinnedScrollYRef.current ?? getScrollY();
        pinnedScrollYRef.current = null;

        if (Math.abs(releaseCarryRef.current) <= PROJECT_SCROLL_CAPTURE_EPSILON) {
          releaseCarryRef.current = 0;
          lockedProgressRef.current = null;
          releaseOriginScrollYRef.current = null;
          setProjectScrollPinned(false);
        }
      }

      return true;
    };

    const handleProjectWheel = (event) => {
      handlePinnedScrollDelta({
        deltaY: event.deltaY,
        preventDefault: () => event.preventDefault(),
      });
    };

    const handleProjectTouchStart = (event) => {
      if (!isMobileMode() || event.touches.length !== 1) {
        projectTouchRef.current = null;
        return;
      }

      if (touchMomentumCleanupTimer !== 0) {
        window.clearTimeout(touchMomentumCleanupTimer);
        touchMomentumCleanupTimer = 0;
      }

      const eventTarget = event.target;
      const hasBlockingFormBehavior = eventTarget instanceof Element
        && eventTarget.closest(
          "input, textarea, select",
        );
      const startMetrics = getProjectAnimationMetrics();
      projectTouchRef.current = {
        lastY: event.touches[0].clientY,
        eligible: !hasBlockingFormBehavior,
        active: true,
        lastDeltaY: 0,
        momentumUntil: 0,
        startedBeforeProject: Boolean(startMetrics && startMetrics.rawProgress < 0),
        captureConsumesGesture: false,
        upwardReleaseDistance: 0,
        releaseScrollManually: false,
      };
    };

    const handleProjectTouchMove = (event) => {
      const touchState = projectTouchRef.current;
      if (!touchState || event.touches.length !== 1) {
        return;
      }

      if (!touchState.eligible) {
        return;
      }

      const nextY = event.touches[0].clientY;
      const deltaY = touchState.lastY - nextY;
      if (Math.abs(deltaY) < 0.5) {
        return;
      }

      touchState.lastDeltaY = deltaY;

      if (!event.cancelable) {
        touchState.lastY = nextY;
        return;
      }

      if (touchState.captureConsumesGesture && lockedProgressRef.current !== null) {
        event.preventDefault();
        touchState.lastY = nextY;
        if (!pinSettleActive && pinnedScrollYRef.current !== null) {
          scrollToY(pinnedScrollYRef.current);
        }
        return;
      }

      const handled = handlePinnedScrollDelta({
        deltaY,
        preventDefault: () => event.preventDefault(),
      });

      touchState.lastY = nextY;

      if (handled && !pinSettleActive && pinnedScrollYRef.current !== null) {
        scrollToY(pinnedScrollYRef.current);
      }
    };

    const handleProjectTouchEnd = () => {
      const touchState = projectTouchRef.current;
      if (!touchState) {
        return;
      }

      touchState.active = false;
      if (!touchState.eligible || touchState.lastDeltaY === 0) {
        projectTouchRef.current = null;
        return;
      }

      touchState.momentumUntil = window.performance.now() + PROJECT_TOUCH_MOMENTUM_CAPTURE_MS;
      touchMomentumCleanupTimer = window.setTimeout(() => {
        touchMomentumCleanupTimer = 0;
        if (
          projectTouchRef.current === touchState
          && lockedProgressRef.current === null
        ) {
          projectTouchRef.current = null;
        }
      }, PROJECT_TOUCH_MOMENTUM_CAPTURE_MS + 100);
    };

    let frameId = 0;

    const scheduleApply = () => {
      if (frameId !== 0) {
        return;
      }

      frameId = window.requestAnimationFrame(() => {
        frameId = 0;
        syncProjectStack();
      });
    };

    const handleProjectResize = () => {
      if (lockedProgressRef.current === null) {
        canonicalPinScrollY = null;
      }
      scheduleApply();
    };

    const handleProjectScroll = () => {
      if (
        lockedProgressRef.current !== null
        && !pinSettleActive
        && pinnedScrollYRef.current !== null
        && Math.abs(getScrollY() - pinnedScrollYRef.current) > PROJECT_SCROLL_CAPTURE_EPSILON
      ) {
        scrollToY(pinnedScrollYRef.current);
      }
      scheduleApply();
    };

    syncProjectStack();
    const wheelOptions = { capture: true, passive: false };
    const touchOptions = { capture: true, passive: false };
    scrollTarget.addEventListener("scroll", handleProjectScroll, { passive: true });
    scrollTarget.addEventListener("wheel", handleProjectWheel, wheelOptions);
    scrollTarget.addEventListener("touchstart", handleProjectTouchStart, { capture: true, passive: false });
    scrollTarget.addEventListener("touchmove", handleProjectTouchMove, touchOptions);
    scrollTarget.addEventListener("touchend", handleProjectTouchEnd, { capture: true, passive: true });
    scrollTarget.addEventListener("touchcancel", handleProjectTouchEnd, { capture: true, passive: true });
    window.addEventListener("scroll", scheduleApply, { passive: true });
    window.addEventListener("resize", handleProjectResize);
    window.visualViewport?.addEventListener("resize", handleProjectResize);
    window.visualViewport?.addEventListener("scroll", scheduleApply);

    const observer = typeof MutationObserver === "function"
      ? new MutationObserver(() => {
        if (lockedProgressRef.current === null) {
          canonicalPinScrollY = null;
        }
        scheduleApply();
      })
      : null;
    if (observer) {
      observer.observe(rootElement, { attributes: true, attributeFilter: ["data-figma-mode"] });
    }

    return () => {
      if (frameId !== 0) {
        window.cancelAnimationFrame(frameId);
      }
      scrollTarget.removeEventListener("scroll", handleProjectScroll);
      scrollTarget.removeEventListener("wheel", handleProjectWheel, true);
      scrollTarget.removeEventListener("touchstart", handleProjectTouchStart, true);
      scrollTarget.removeEventListener("touchmove", handleProjectTouchMove, true);
      scrollTarget.removeEventListener("touchend", handleProjectTouchEnd, true);
      scrollTarget.removeEventListener("touchcancel", handleProjectTouchEnd, true);
      window.removeEventListener("scroll", scheduleApply);
      window.removeEventListener("resize", handleProjectResize);
      window.visualViewport?.removeEventListener("resize", handleProjectResize);
      window.visualViewport?.removeEventListener("scroll", scheduleApply);
      if (touchMomentumCleanupTimer !== 0) {
        window.clearTimeout(touchMomentumCleanupTimer);
      }
      observer?.disconnect();
      resetProjectStack();
    };
  }, []);

  return (
    <main className="figma-page figma-and-mobile-page">
      <div ref={rootRef} data-figma-mode="desktop" className="figma-root figma-node figma-and-mobile-root scene-root-1-10" title={"main (1:10)"}>
        <SiteHeader />
        <img loading="lazy" decoding="async" className="figma-node node-main-group_33-1-813" title={"Group 33 (1:813)"} src="/generated-assets/vectors/1_813.png" alt={"Group 33"} />
        <img loading="lazy" decoding="async" className="figma-node node-main-group_34-1-820-static" title={"Group 34 static"} src="/generated-assets/static-img-main.png" alt={"static-img-main"} />
        <img loading="lazy" decoding="async" className="figma-node node-main-group_34-1-820" title={"Group 34 (1:820)"} src="/generated-assets/dynamic-img-main.png" alt={"dynamic-img-main"} />
        <div className="figma-node node-main-rectangle_111-1-11" title={"Rectangle 111 (1:11)"} />
        <img loading="lazy" decoding="async" className="figma-node node-main-group_51-1-12" title={"Group 51 (1:12)"} src="/generated-assets/vectors/1_12.png" alt={"Group 51"} />
        <div className="figma-node node-main-vector_1-1-15" title={"Vector 1 (1:15)"}>
          <img loading="lazy" decoding="async" className="figma-vec-desktop node-main-vector_1-1-15-vec-d" src="/generated-assets/vectors/1_15.png" alt={"Vector 1"} />
          <img loading="lazy" decoding="async" className="figma-vec-mobile node-main-vector_1-1-15-vec-m" src="/generated-assets/vectors/1_862.png" alt={"Vector 1"} />
        </div>
        <div className="figma-node node-main-photo_2026-04-10_12-04-50_1-1-863" title={"photo_2026-04-10_12-04-50 1 (1:863)"} />
        <img loading="lazy" decoding="async" className="figma-node node-main-mask_group-1-16" title={"Mask group (1:16)"} src="/generated-assets/vectors/1_16.png" alt={"Mask group"} />
        <img loading="lazy" decoding="async" className="figma-node node-main--_-_1-1-19" title={"часть статика 1 (1:19)"} src="/generated-assets/vectors/1_19.png" alt={"часть статика 1"} />
        <div className="figma-node node-main-image_40-1-60" title={"image 40 (1:60)"} />
        <div className="figma-node node-main-photo_2026-04-10_12-04-50-photoroom_1-1-61" title={"photo_2026-04-10_12-04-50-Photoroom 1 (1:61)"} />
        <p className="figma-node node-main--_-_-1-62" title={"сила русской земли (1:62)"}>{"сила русской земли"}</p>
        <img loading="lazy" decoding="async" className="figma-node node-main-vector_5-1-867" title={"Vector 5 (1:867)"} src="/generated-assets/vectors/1_867.png" alt={"Vector 5"} />
        <img loading="lazy" decoding="async" className="figma-node node-main-group_29-1-868" title={"Group 29 (1:868)"} src="/generated-assets/optimized/mobile-group-29.webp" alt={"Group 29"} />
        <img loading="lazy" decoding="async" className="figma-node node-main-vector_6-1-875" title={"Vector 6 (1:875)"} src="/generated-assets/vectors/1_875.png" alt={"Vector 6"} />
        <p className="figma-node node-main--_-_-_-_-1-63" title={"Инжиниринговые услуги для нефтегазовой промышленности (1:63)"}>{"Инжиниринговые услуги \nдля нефтегазовой промышленности"}</p>
        <p className="figma-node node-main--_-_---_-_-_-_-1-64" title={"Текст в две-три строчки, подробнее раскрывающий заголовок (1:64)"}>{"Текст в две-три строчки, подробнее раскрывающий заголовок"}</p>
        <div
          className="figma-node node-main-frame_30-1-65"
          title={"Frame 30 (1:65)"}
          {...getButtonLikeProps(handleContactClick, { label: "Связаться" })}
          style={{ cursor: "pointer" }}
        >
          <p className="figma-node node-main-frame_30-1-66" title={"Связаться (1:66)"}>{"Связаться"}</p>
        </div>
        <div ref={(node) => { carouselSlideRefs.current[0] = node; }} className="figma-node node-main-rectangle_116-1-67 mobile-carousel__item" title={"Rectangle 116 (1:67)"} />
        <div className="figma-node node-main-rectangle_117-1-68" title={"Rectangle 117 (1:68)"} />
        <div ref={(node) => { carouselSlideRefs.current[1] = node; }} className="figma-node node-main-rectangle_118-1-69 mobile-carousel__item" title={"Rectangle 118 (1:69)"} />
        <div ref={(node) => { carouselSlideRefs.current[2] = node; }} className="figma-node node-main-rectangle_119-1-70 mobile-carousel__item" title={"Rectangle 119 (1:70)"} />
        <img loading="lazy" decoding="async" className="figma-node node-main-mask_group-1-72" title={"Mask group (1:72)"} src="/generated-assets/vectors/1_72.png" alt={"Mask group"} />
        <img loading="lazy" decoding="async" className="figma-node node-main-serv" src="/generated-assets/main-serv.png" alt={"Main services"} />
        <img loading="lazy" decoding="async" className="figma-node node-main-group_9-1-78" title={"Group 9 (1:78)"} src="/generated-assets/vectors/1_78.png" alt={"Group 9"} />
        <div
          className="figma-node node-main-frame_32-1-83"
          title={"Frame 32 (1:83)"}
          {...getButtonLikeProps(() => navigateToService(1), { label: "Подробнее о второй услуге" })}
          style={{ cursor: "pointer" }}
        >
          <p className="figma-node node-main-frame_32-1-84" title={"Подробнее (1:84)"}>{"Подробнее"}</p>
          <p className="figma-node node-main-frame_32-1-881" title={"Подробнее (1:881)"}>{"Подробнее"}</p>
        </div>
        <div
          className="figma-node node-main-frame_33-1-85"
          title={"Frame 33 (1:85)"}
          {...getButtonLikeProps(() => navigateToService(2), { label: "Подробнее о третьей услуге" })}
          style={{ cursor: "pointer" }}
        >
          <p className="figma-node node-main-frame_33-1-86" title={"Подробнее (1:86)"}>{"Подробнее"}</p>
          <p className="figma-node node-main-frame_33-1-883" title={"Подробнее (1:883)"}>{"Подробнее"}</p>
        </div>
        <div
          className="figma-node node-main-frame_34-1-87"
          title={"Frame 34 (1:87)"}
          {...getButtonLikeProps(navigateToEquipmentPage, { label: "Подробнее об оборудовании" })}
          style={{ cursor: "pointer" }}
        >
          <p className="figma-node node-main-frame_34-1-88" title={"Подробнее (1:88)"}>{"Подробнее"}</p>
        </div>
        <div
          className="figma-node node-main-frame_31-1-89"
          title={"Frame 31 (1:89)"}
          {...getButtonLikeProps(() => navigateToService(0), { label: "Подробнее о первой услуге" })}
          style={{ cursor: "pointer" }}
        >
          <p className="figma-node node-main-frame_31-1-90" title={"Подробнее (1:90)"}>{"Подробнее"}</p>
          <p className="figma-node node-main-frame_31-1-879" title={"Подробнее (1:879)"}>{"Подробнее"}</p>
        </div>
        <div
          className="figma-node node-main-frame_35-1-91"
          title={"Frame 35 (1:91)"}
          {...getButtonLikeProps(navigateToAboutPage, { label: "Подробнее о компании" })}
          style={{ cursor: "pointer" }}
        >
          <p className="figma-node node-main-frame_35-1-92" title={"Подробнее (1:92)"}>{"Подробнее"}</p>
        </div>
        <p className="figma-node node-main--_-_-_-_2021_-_-_-_-_-_-_-_-_-_-_-_-_-_-_-_-_-_-1-93" title={"Краткая история: основана в 2021 г. в Нефтеюганске. Основная специализация – решения для снижения рисков и повышения эффективности при заканчивании и ремонте скважин. (1:93)"}>{"Краткая история: основана в 2021 г. в Нефтеюганске. Основная специализация – решения для снижения рисков и повышения эффективности при заканчивании и ремонте скважин."}</p>
        <p className="figma-node node-main--_-_-_-_-_-_-_-_-_-1-94" title={"Снижение пластового давления до проектных значений. Автоматизированный контроль и безопасность. (1:94)"}>{"Снижение пластового давления \nдо проектных значений. Автоматизированный контроль\nи безопасность."}</p>
        <p className="figma-node node-main--_-_-_-1-95" title={"Описание, подробнее раскрывающее заголовок (1:95)"}>{"Описание, подробнее раскрывающее заголовок"}</p>
        <p className="figma-node node-main--_-_-_-_-_-_-_-_-_-_-1-96" title={"Спуск колонн в сложных условиях с применением моментоповышающих колец и спецоборудования (1:96)"}>{"Спуск колонн в сложных условиях \nс применением моментоповышающих колец и спецоборудования"}</p>
        <p className="figma-node node-main--_-_-_-_-_-_-_-_-_-_-_-_-_logan_120_-1-97" title={"Зарезка боковых стволов, вырезка окон в обсадной колонне. Мобильное звено на базе привода LOGAN 120 т (1:97)"}>{"Зарезка боковых стволов, вырезка окон в обсадной колонне. Мобильное звено на базе привода LOGAN 120 т"}</p>
        <p className="figma-node node-main--_-1-99" title={"о нас (1:99)"}>{"о нас"}</p>
        <p className="figma-node node-main-1-100" title={"услуги (1:100)"}>{"услуги"}</p>
        <p className="figma-node node-main--_-_-1-101" title={"Инструменты и оборудование (1:101)"}>{"Инструменты\nи оборудование"}</p>
        <p ref={projectTitleRef} className="figma-node node-main--_-1-102" title={"перспективные проекты (1:102)"}>{"перспективные проекты"}</p>
        <p ref={whyTitleRef} className="figma-node node-main--_-_-1-103" title={"почему выбирают нас (1:103)"}>{"почему выбирают нас"}</p>
        <p className="figma-node node-main--_-_-1-104" title={"почему выбирают нас (1:104)"}>{"почему выбирают нас"}</p>
        <p className="figma-node node-main-1-105" title={"Вакансии (1:105)"}>{"Вакансии"}</p>
        <p className="figma-node node-main-1-106" title={"Контакты (1:106)"}>{"Контакты"}</p>
        <p ref={statsAnchorRef} data-stat-group="1" className="figma-node node-main-850-1-107" title={"850 (1:107)"}>{"850"}</p>
        <p data-stat-group="2" className="figma-node node-main-130-1-108" title={"130 (1:108)"}>{"130"}</p>
        <p data-stat-group="3" className="figma-node node-main-30-1-109" title={"30 (1:109)"}>{"30"}</p>
        <p className="figma-node node-main--_-_-_-1-111" title={visibleServices[0]?.title || ""} style={CMS_TEXT_STYLE}>{visibleServices[0]?.title || ""}</p>
        <p data-stat-group="1" className="figma-node node-main--_-_-_-1-121" title={"успешных операций по разрядке (1:121)"}>{"успешных операций по разрядке"}</p>
        <p className="figma-node node-main--_-_-_-_-_-1-122" title={"Собственная производственная база в г. Нефтеюганск. (1:122)"}>{"Собственная производственная база в г. Нефтеюганск."}</p>
        <p className="figma-node node-main--_-_-_-_-_-_-_-_-_-_-_-_-_-_-_-_-1-123" title={vacanciesIntro || "Вводный текст вакансий"} style={CMS_TEXT_STYLE}>{vacanciesIntro}</p>
        <p className="figma-node node-main--79999999999_email-mail-ru_-tg12345_-_---_-_12-1-124" title={contactsText} style={CMS_TEXT_STYLE}>{contactsText}</p>
        <p className="figma-node node-main--_-_-1-125" title={"Опытный партнер «РН-Юганскнефтегаз» (1:125)"}>{"Опытный партнер «РН-Юганскнефтегаз»"}</p>
        <p data-stat-group="2" className="figma-node node-main-1-126" title={"специалистов (1:126)"}>{"специалистов"}</p>
        <p data-stat-group="3" className="figma-node node-main--_-1-127" title={"единиц техники (1:127)"}>{"единиц техники"}</p>
        {perspectiveProjects.map((project, projectIndex) => (
          <PerspectiveProject
            key={project.projectId}
            projectId={project.projectId}
            wrapperTitle={project.wrapperTitle}
            backgroundNode={project.backgroundNode}
            heading={project.heading}
            descriptionLines={project.descriptionLines}
            photoNode={project.photoNode}
            photoStyle={project.photoStyle}
            projectRef={(node) => { projectRefs.current[projectIndex] = node; }}
          />
        ))}
        <div
          className="figma-node node-main-group_8-1-137"
          title={"Предыдущая вакансия"}
          {...getButtonLikeProps(() => handleVacancyStep(-1), {
            disabled: !hasMultipleVacancies,
            label: "Предыдущая вакансия",
          })}
          style={{ cursor: hasMultipleVacancies ? "pointer" : "default", opacity: hasMultipleVacancies ? 1 : 0.45 }}
        >
          <img loading="lazy" decoding="async" className="vacancy-arrow-btn" src="/generated-assets/left_button.png" alt={"left"} />
        </div>
        <div
          className="figma-node node-main-group_7-1-140"
          title={"Следующая вакансия"}
          {...getButtonLikeProps(() => handleVacancyStep(1), {
            disabled: !hasMultipleVacancies,
            label: "Следующая вакансия",
          })}
          style={{ cursor: hasMultipleVacancies ? "pointer" : "default", opacity: hasMultipleVacancies ? 1 : 0.45 }}
        >
          <img loading="lazy" decoding="async" className="vacancy-arrow-btn" src="/generated-assets/right_button.png" alt={"right"} />
        </div>
        <div className="figma-node node-main-rectangle_125-1-143" title={"Rectangle 125 (1:143)"} />
        <div className="figma-node node-main-rectangle_127-1-144" title={"Rectangle 127 (1:144)"} />
        <p className="figma-node node-main--_-1-145" title={activeVacancy?.title || ""} style={CMS_TEXT_STYLE}>{activeVacancy?.title || ""}</p>
        <p className="figma-node node-main--_1-1-146" title={vacancyRequirements[0] || "Требование 1"} style={CMS_TEXT_STYLE}>{vacancyRequirements[0] || "Требование 1"}</p>
        <p className="figma-node node-main--_2-1-147" title={vacancyRequirements[1] || "Требование 2"} style={CMS_TEXT_STYLE}>{vacancyRequirements[1] || "Требование 2"}</p>
        <p className="figma-node node-main--_3-1-148" title={vacancyRequirements[2] || "Требование 3"} style={CMS_TEXT_STYLE}>{vacancyRequirements[2] || "Требование 3"}</p>
        <p className="figma-node node-main--_-_-_-_-1-149" title={activeVacancy?.details || ""} style={CMS_TEXT_STYLE}>{activeVacancy?.details || ""}</p>
        <div
          className="figma-node node-main-frame_39-1-150"
          title={activeVacancy?.applyLabel || ""}
          {...getButtonLikeProps(handleVacancyApply, {
            disabled: !activeVacancy?.applyLink,
            label: activeVacancy?.applyLabel || "Вакансий нет",
          })}
          style={{ cursor: activeVacancy?.applyLink ? "pointer" : "default", opacity: activeVacancy?.applyLink ? 1 : 0.55 }}
        >
          <p className="figma-node node-main-frame_39--_-1-151" title={activeVacancy?.applyLabel || ""} style={CMS_TEXT_STYLE}>{activeVacancy?.applyLabel || ""}</p>
        </div>
        <div
          className="figma-node node-main-menu-1-886"
          title={"Menu (1:886)"}
        >
          <img loading="lazy" decoding="async" className="figma-node node-main-menu-vector_7-i1-886-880-1275" title={"Vector 7 (I1:886;880:1275)"} src="/generated-assets/vectors/I1_886_880_1275.png" alt={"Vector 7"} />
          <img loading="lazy" decoding="async" className="figma-node node-main-menu-vector_8-i1-886-880-1276" title={"Vector 8 (I1:886;880:1276)"} src="/generated-assets/vectors/I1_886_880_1276.png" alt={"Vector 8"} />
          <img loading="lazy" decoding="async" className="figma-node node-main-menu-vector_9-i1-886-880-1277" title={"Vector 9 (I1:886;880:1277)"} src="/generated-assets/vectors/I1_886_880_1277.png" alt={"Vector 9"} />
        </div>
        <div className="figma-node node-main-group_28-1-904" title={"Group 28 (1:904)"}>
          <div ref={(node) => { crackRefs.current[0] = node; }} className="figma-node node-main-group_28-group_9-1-905 services-crack__group" title={"Group 9 (1:905)"}>
            <img loading="lazy" decoding="async" className="figma-node node-main-group_9-vector_18-221-80" title={"Vector 18 (221:80)"} src="/generated-assets/vectors/221_80.png" alt={"Vector 18"} />
            <img loading="lazy" decoding="async" className="figma-node node-main-group_9-vector_19-221-81" title={"Vector 19 (221:81)"} src="/generated-assets/vectors/221_81.png" alt={"Vector 19"} />
            <img loading="lazy" decoding="async" className="figma-node node-main-group_9-vector_20-221-82" title={"Vector 20 (221:82)"} src="/generated-assets/vectors/221_82.png" alt={"Vector 20"} />
            <img loading="lazy" decoding="async" className="figma-node node-main-group_9-vector_21-221-83" title={"Vector 21 (221:83)"} src="/generated-assets/vectors/221_83.png" alt={"Vector 21"} />
          </div>
          <p className="figma-node node-main-group_28--_-_-1-910" title={visibleServices[0]?.title || ""} style={CMS_TEXT_STYLE}>{visibleServices[0]?.title || ""}</p>
          <p className="figma-node node-main-group_28-1-911" title={"скважин (1:911)"}>{"скважин "}</p>
        </div>
        <div className="figma-node node-main-group_30-1-912" title={"Group 30 (1:912)"}>
          <div ref={(node) => { crackRefs.current[1] = node; }} className="figma-node node-main-group_30-group_12-1-913 services-crack__group" title={"Group 12 (1:913)"}>
            <img loading="lazy" decoding="async" className="figma-node node-main-group_10-vector_26-221-157" title={"Vector 26 (221:157)"} src="/generated-assets/vectors/221_157.png" alt={"Vector 26"} />
            <img loading="lazy" decoding="async" className="figma-node node-main-group_10-vector_27-221-158" title={"Vector 27 (221:158)"} src="/generated-assets/vectors/221_158.png" alt={"Vector 27"} />
            <img loading="lazy" decoding="async" className="figma-node node-main-group_10-vector_28-221-159" title={"Vector 28 (221:159)"} src="/generated-assets/vectors/221_159.png" alt={"Vector 28"} />
            <img loading="lazy" decoding="async" className="figma-node node-main-group_10-vector_29-221-160" title={"Vector 29 (221:160)"} src="/generated-assets/vectors/221_160.png" alt={"Vector 29"} />
          </div>
          <p className="figma-node node-main-group_30--_-_-_-1-919" title={visibleServices[2]?.title || ""} style={CMS_TEXT_STYLE}>{visibleServices[2]?.title || ""}</p>
        </div>
        <div className="figma-node node-main-group_31-1-920" title={"Group 31 (1:920)"}>
          <div ref={(node) => { crackRefs.current[2] = node; }} className="figma-node node-main-group_31-group_11-1-921 services-crack__group" title={"Group 11 (1:921)"}>
            <img loading="lazy" decoding="async" className="figma-node node-main-group_11-vector_30-221-163" title={"Vector 30 (221:163)"} src="/generated-assets/vectors/221_163.png" alt={"Vector 30"} />
            <img loading="lazy" decoding="async" className="figma-node node-main-group_11-vector_31-221-164" title={"Vector 31 (221:164)"} src="/generated-assets/vectors/221_164.png" alt={"Vector 31"} />
            <img loading="lazy" decoding="async" className="figma-node node-main-group_11-vector_32-221-165" title={"Vector 32 (221:165)"} src="/generated-assets/vectors/221_165.png" alt={"Vector 32"} />
            <img loading="lazy" decoding="async" className="figma-node node-main-group_11-vector_33-221-166" title={"Vector 33 (221:166)"} src="/generated-assets/vectors/221_166.png" alt={"Vector 33"} />
          </div>
          <p className="figma-node node-main-group_31--_-_-1-928" title={visibleServices[1]?.title || ""} style={CMS_TEXT_STYLE}>{visibleServices[1]?.title || ""}</p>
        </div>
        <img loading="lazy" decoding="async" className="figma-node node-main-group_32-1-929" title={"Group 32 (1:929)"} src="/generated-assets/vectors/1_929.png" alt={"Group 32"} />
        <img loading="lazy" decoding="async" className="figma-node node-main-vector_10-1-945" title={"Vector 10 (1:945)"} src="/generated-assets/vectors/1_945.png" alt={"Vector 10"} />
        <p className="figma-node node-main--_-1-946" title={"Электрическая лаборатория (1:946)"}>{"Электрическая лаборатория"}</p>
        <p className="figma-node node-main--_-1-947" title={"Электрическая лаборатория (1:947)"}>{"Электрическая лаборатория"}</p>
        <div className="figma-node node-main-rectangle_126-1-152" title={"Rectangle 126 (1:152)"} />
        <p className="figma-node node-main--_-_-_-_-_-_-_-_-_-1-153" title={"О нас Услуги Оборудование Перспективные проекты Почему выбирают нас Вакансии (1:153)"}>{"О нас\n\nУслуги\n\nОборудование \n\nПерспективные проекты\n\nПочему выбирают нас\n\nВакансии"}</p>
        <img loading="lazy" decoding="async" className="figma-node node-main-group_10-1-154" title={"Group 10 (1:154)"} src="/generated-assets/vectors/1_154.png" alt={"Group 10"} />
        <p className="figma-node node-main--_-_-_-_-1-159" title={visibleServices[2]?.title || ""} style={CMS_TEXT_STYLE}>{visibleServices[2]?.title || ""}</p>
        <img loading="lazy" decoding="async" className="figma-node node-main-group_11-1-160" title={"Group 11 (1:160)"} src="/generated-assets/vectors/1_160.png" alt={"Group 11"} />
        <p className="figma-node node-main--_-_-_-_-_-1-165" title={visibleServices[1]?.title || ""} style={CMS_TEXT_STYLE}>{visibleServices[1]?.title || ""}</p>
        <div className="figma-node node-main-vector_10-1-166" title={"Vector 10 (1:166)"} />
        <p className="figma-node node-main-1-167" title={"партнеры (1:167)"}>{"партнеры"}</p>
        <div
          className="figma-node node-main-frame_40-1-168"
          title={"Frame 40 (1:168)"}
          {...getButtonLikeProps(scrollToPageTop, { label: "Наверх" })}
          style={{ cursor: "pointer" }}
        >
          <p className="figma-node node-main-frame_40-1-169" title={"Наверх (1:169)"}>{"Наверх"}</p>
        </div>
        <div className="figma-node node-main-group_23-1-170" title={"Group 23 (1:170)"}>
          <p className="figma-node node-main-group_23-1-171" title={"Услуги (1:171)"}>{"Услуги"}</p>
          <p className="figma-node node-main-group_23-1-172" title={"Оборудование (1:172)"}>{"Оборудование"}</p>
          <p className="figma-node node-main-group_23--_-1-173" title={"О компании (1:173)"}>{"О компании"}</p>
        </div>
        <div className="figma-node node-main-group_38-1-174" title={"Group 38 (1:174)"}>
          <div ref={partnersTrackRef} className="partners-marquee__track">
            <div ref={partnersStripRef} className="partners-marquee__strip" style={{ "--partners-strip-width": partnersStripWidth }}>
              {partnerLogos.map((logo, logoIndex) => (
                <img loading="lazy" decoding="async"
                  key={`${logo.alt}-${logoIndex}`}
                  className="partners-marquee__logo"
                  src={logo.src}
                  alt={logo.alt}
                  style={{
                    "--partners-logo-left": logo.left,
                    "--partners-logo-top": logo.top,
                    "--partners-logo-width": logo.width,
                    "--partners-logo-height": logo.height,
                  }}
                />
              ))}
            </div>
            <div className="partners-marquee__strip" aria-hidden="true" style={{ "--partners-strip-width": partnersStripWidth }}>
              {partnerLogos.map((logo, logoIndex) => (
                <img loading="lazy" decoding="async"
                  key={`dup-${logo.alt}-${logoIndex}`}
                  aria-hidden="true"
                  className="partners-marquee__logo"
                  src={logo.src}
                  alt=""
                  style={{
                    "--partners-logo-left": logo.left,
                    "--partners-logo-top": logo.top,
                    "--partners-logo-width": logo.width,
                    "--partners-logo-height": logo.height,
                  }}
                />
              ))}
            </div>
          </div>
        </div>
        <div
          className="figma-node node-main-logo-1-195"
          title={"logo (1:195)"}
          {...getButtonLikeProps(navigateToBrandPage, { label: "На главную" })}
          style={{ cursor: "pointer" }}
        >
          <img loading="lazy" decoding="async" className="figma-vec-desktop node-main-logo-1-195-vec-d" src="/generated-assets/vectors/1_195.png" alt={"logo"} />
          <img loading="lazy" decoding="async" className="figma-vec-mobile node-main-logo-1-195-vec-m" src="/generated-assets/vectors/1_1008.png" alt={"logo"} />
        </div>
        <div className="figma-node node-main-group_41-1-221" title={"Group 41 (1:221)"}>
          <img loading="lazy" decoding="async" className="figma-vec-desktop node-main-group_41-1-221-vec-d" src="/generated-assets/vectors/1_221.png" alt={"Group 41"} />
          <img loading="lazy" decoding="async" className="figma-vec-mobile node-main-group_41-1-221-vec-m" src="/generated-assets/vectors/1_1034.png" alt={"Group 41"} />
        </div>
        <div className="contacts-and-mobile-wrapper">
          <ContactsSlide />
        </div>
      </div>
    </main>
  );
}
