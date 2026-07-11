import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { useCmsContent } from "../cms/CmsContentContext";
import { buildPartnerLogos, buildPerspectiveProjects, formatContactsText, getActiveVacancy } from "../cms/cmsAdapters";
import { openActionLink } from "../actionLinks";
import {
  getButtonLikeProps,
  navigateToAboutPage,
  navigateToEquipmentPage,
  navigateToHomePage,
  navigateToService,
  scrollToPageTop,
} from "../components/navigation/navigationUtils";
import YandexLocationMap from "../components/maps/YandexLocationMap";
import ContactBackdrop from "../components/contacts/ContactBackdrop";
import useFigmaScale from "../hooks/useFigmaScale";
import usePartnersMarquee from "../hooks/usePartnersMarquee";
import { getVisibleServices } from "../cms/useHomeServicesBindings";
import "./aterraandscene.css";
import PerspectiveProject from "./PerspectiveProject";
import SiteHeader from "./SiteHeader";

const PROJECT_TITLE_PIN_VIEWPORT_RATIO = 0.15;
const PROJECT_STACK_VISIBLE_GAP_Y = 40;
const PROJECT_SCROLL_SCRUB_MULTIPLIER = 0.65;
const PROJECT_SCROLL_CAPTURE_EPSILON = 1;
const PROJECT_SCROLL_RELEASE_HOLD_Y = 120;
const SERVICES_TITLE_PIN_VIEWPORT_RATIO = 116 / 900;
const SERVICES_CRACK_PHASE_DISTANCE = 180;
const SERVICES_CRACK_SPREAD_MULTIPLIER = 0.5;
const EQUIPMENT_ACTIVE_SLOT_LEFT = 943;
const EQUIPMENT_SLOT_GAP_X = 338;
const EQUIPMENT_INITIAL_ACTIVE_POSITION = -1.08;
const EQUIPMENT_FINAL_ACTIVE_POSITION = 2;
const EQUIPMENT_SCROLL_RELEASE_HOLD_Y = 48;
const WHY_PHASE_DISTANCE = 200;
const WHY_MOVABLE_TOTAL_DOWN_FIGMA = 120;
const PROJECT_REENTRY_HEADER_CLEARANCE_PX = 72;
const CMS_TEXT_STYLE = {
  whiteSpace: "pre-line",
  overflowWrap: "anywhere",
};

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

function easeOutCubic(progress) {
  return 1 - ((1 - progress) ** 3);
}

const defaultPerspectiveProjects = [
  {
    projectId: "project-1",
    wrapperTitle: "Перспективный проект 1",
    stackOffsetY: 0,
    backgroundOffsetY: 0,
    backgroundNode: (
      <img loading="lazy" decoding="async" className="figma-node node-main-vector_7-221-114" title="Vector 7 (221:114)" src="/generated-assets/vectors/221_114.png" alt="Vector 7" />
    ),
    heading: {
      className: "node-main--_-221-117",
      title: "Электрическая лаборатория (221:117)",
      text: "Электрическая лаборатория",
    },
    descriptionLines: [
      {
        className: "node-main--_-_-_-221-120",
        title: "Описание, подробнее раскрывающее заголовок (221:120)",
        text: "Описание, подробнее раскрывающее заголовок",
      },
      {
        className: "node-main--_-_-_-_-_-_-_-_-_-221-130",
        title: "Текст о поставленных задачах проекта, упоминание заказчика, рассказ о перспективах. (221:130)",
        text: "Текст о поставленных задачах проекта, упоминание заказчика, рассказ о перспективах.",
      },
      {
        className: "node-main--_-_-_-_-_-_-_-_-_-_-_-_-221-133",
        title: "Информация об оборудовании, использующемся на проекте, расклад по затраченному времени и стадиях готовности (221:133)",
        text: "Информация об оборудовании, использующемся на проекте, расклад по затраченному времени и стадиях готовности",
      },
    ],
    photoNode: (
      <div className="figma-node node-main-rectangle_120-221-136" title="Rectangle 120 (221:136)" />
    ),
  },
  {
    projectId: "project-2",
    wrapperTitle: "Перспективный проект 2",
    stackOffsetY: -452 + PROJECT_STACK_VISIBLE_GAP_Y,
    backgroundOffsetY: 10,
    backgroundNode: (
      <img loading="lazy" decoding="async" className="figma-node node-main-vector_8-221-115" title="Vector 8 (221:115)" src="/generated-assets/vectors/221_115.png" alt="Vector 8" />
    ),
    heading: {
      className: "node-main--_2-221-118",
      title: "Проект 2 (221:118)",
      text: "Проект 2",
    },
    descriptionLines: [
      {
        className: "node-main--_-_-_-221-121",
        title: "Описание, подробнее раскрывающее заголовок (221:121)",
        text: "Описание, подробнее раскрывающее заголовок",
      },
      {
        className: "node-main--_-_-_-_-_-_-_-_-_-221-131",
        title: "Текст о поставленных задачах проекта, упоминание заказчика, рассказ о перспективах. (221:131)",
        text: "Текст о поставленных задачах проекта, упоминание заказчика, рассказ о перспективах.",
      },
      {
        className: "node-main--_-_-_-_-_-_-_-_-_-_-_-_-221-134",
        title: "Информация об оборудовании, использующемся на проекте, расклад по затраченному времени и стадиях готовности (221:134)",
        text: "Информация об оборудовании, использующемся на проекте, расклад по затраченному времени и стадиях готовности",
      },
    ],
    photoNode: (
      <div className="figma-node node-main-rectangle_121-221-137" title="Rectangle 121 (221:137)" />
    ),
  },
  {
    projectId: "project-3",
    wrapperTitle: "Перспективный проект 3",
    stackOffsetY: -941 + (PROJECT_STACK_VISIBLE_GAP_Y * 2),
    backgroundOffsetY: 10,
    backgroundNode: (
      <img loading="lazy" decoding="async" className="figma-node node-main-vector_9-221-116" title="Vector 9 (221:116)" src="/generated-assets/vectors/221_116.png" alt="Vector 9" />
    ),
    heading: {
      className: "node-main--_2-221-119",
      title: "Проект 2 (221:119)",
      text: "Проект 2",
    },
    descriptionLines: [
      {
        className: "node-main--_-_-_-221-122",
        title: "Описание, подробнее раскрывающее заголовок (221:122)",
        text: "Описание, подробнее раскрывающее заголовок",
      },
      {
        className: "node-main--_-_-_-_-_-_-_-_-_-221-132",
        title: "Текст о поставленных задачах проекта, упоминание заказчика, рассказ о перспективах. (221:132)",
        text: "Текст о поставленных задачах проекта, упоминание заказчика, рассказ о перспективах.",
      },
      {
        className: "node-main--_-_-_-_-_-_-_-_-_-_-_-_-221-135",
        title: "Информация об оборудовании, использующемся на проекте, расклад по затраченному времени и стадиях готовности (221:135)",
        text: "Информация об оборудовании, использующемся на проекте, расклад по затраченному времени и стадиях готовности",
      },
    ],
    photoNode: (
      <div className="figma-node node-main-rectangle_122-221-138" title="Rectangle 122 (221:138)" />
    ),
  },
];

const equipmentSlides = [
  {
    slideId: "equipment-1",
    baseLeft: 943,
  },
  {
    slideId: "equipment-2",
    baseLeft: 1281,
  },
  {
    slideId: "equipment-3",
    baseLeft: 1619,
  },
];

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

export default function AterraAndScene() {
  const rootRef = useRef(null);
  const partnersTrackRef = useRef(null);
  const partnersStripRef = useRef(null);
  const servicesTitleRef = useRef(null);
  const servicesGroupRefs = useRef([]);
  const servicesLockedProgressRef = useRef(null);
  const servicesCompletedRef = useRef(false);
  const equipmentTitleRef = useRef(null);
  const equipmentSlideRefs = useRef([]);
  const equipmentLockedProgressRef = useRef(null);
  const equipmentCompletedRef = useRef(false);
  const equipmentReleaseCarryRef = useRef(0);
  const projectTitleRef = useRef(null);
  const projectRefs = useRef([]);
  const photoRefs = useRef([]);
  const lockedProgressRef = useRef(null);
  const releaseCarryRef = useRef(0);
  const projectExitedBottomRef = useRef(false);
  const whyTitleRef = useRef(null);
  const whyMovableRef = useRef(null);
  const whyStatRefs = useRef([]);
  const whyLockedProgressRef = useRef(null);
  const whyCompletedRef = useRef(false);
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

  useFigmaScale(rootRef);
  usePartnersMarquee({
    rootRef,
    trackRef: partnersTrackRef,
    stripRef: partnersStripRef,
    mode: "desktop",
    baseSpeedPxPerSecond: 96,
  });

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

    const resolveScale = () => {
      const scale = Number.parseFloat(
        window.getComputedStyle(rootElement).getPropertyValue("--figma-scale"),
      );
      if (!Number.isFinite(scale) || scale <= 0) {
        return null;
      }

      return scale;
    };

    const secondProject = perspectiveProjects[1];
    const thirdProject = perspectiveProjects[2];
    const secondOverlayDistance = Math.abs(secondProject?.stackOffsetY ?? 0);
    const thirdOverlayDistance = Math.abs((thirdProject?.stackOffsetY ?? 0) - (secondProject?.stackOffsetY ?? 0));
    const lastVisualSettlePosition = Math.abs(thirdProject?.stackOffsetY ?? 0);
    const lastLockedPosition = lastVisualSettlePosition + PROJECT_SCROLL_RELEASE_HOLD_Y;
    const servicesLastVisualSettlePosition = SERVICES_CRACK_PHASE_DISTANCE * servicesCrackGroups.length;
    const equipmentLastVisualSettlePosition = (EQUIPMENT_FINAL_ACTIVE_POSITION - EQUIPMENT_INITIAL_ACTIVE_POSITION) * EQUIPMENT_SLOT_GAP_X;
    const equipmentLastLockedPosition = equipmentLastVisualSettlePosition + EQUIPMENT_SCROLL_RELEASE_HOLD_Y;
    const whyLastVisualSettlePosition = WHY_PHASE_DISTANCE * 3;

    const getServicesAnimationMetrics = () => {
      const scale = resolveScale();
      const titleElement = servicesTitleRef.current;
      if (!scale || !titleElement) {
        return null;
      }

      const titleRect = titleElement.getBoundingClientRect();
      const viewportHeight = window.visualViewport?.height || window.innerHeight;
      const pinTop = viewportHeight * SERVICES_TITLE_PIN_VIEWPORT_RATIO;
      const rawProgress = (pinTop - titleRect.top) / scale;

      return {
        scale,
        rawProgress,
        clampedProgress: clamp(rawProgress, 0, servicesLastVisualSettlePosition),
      };
    };

    const getEquipmentAnimationMetrics = () => {
      const scale = resolveScale();
      const titleElement = equipmentTitleRef.current;
      if (!scale || !titleElement) {
        return null;
      }

      const titleRect = titleElement.getBoundingClientRect();
      const viewportHeight = window.visualViewport?.height || window.innerHeight;
      const pinTop = Math.max(0, (viewportHeight - titleRect.height) / 2);
      const rawProgress = (pinTop - titleRect.top) / scale;

      return {
        scale,
        rawProgress,
        clampedProgress: clamp(rawProgress, 0, equipmentLastLockedPosition),
      };
    };

    const getProjectAnimationMetrics = () => {
      const scale = resolveScale();
      const titleElement = projectTitleRef.current;
      if (!scale || !titleElement) {
        return null;
      }

      const titleRect = titleElement.getBoundingClientRect();
      const viewportHeight = window.visualViewport?.height || window.innerHeight;
      const pinTop = viewportHeight * PROJECT_TITLE_PIN_VIEWPORT_RATIO;
      const rawProgress = (pinTop - titleRect.top) / scale;

      return {
        scale,
        rawProgress,
        clampedProgress: clamp(rawProgress, 0, lastLockedPosition),
      };
    };

    const getWhyAnimationMetrics = () => {
      const scale = resolveScale();
      const titleElement = whyTitleRef.current;
      if (!scale || !titleElement) {
        return null;
      }

      const titleRect = titleElement.getBoundingClientRect();
      const viewportHeight = window.visualViewport?.height || window.innerHeight;
      const pinTop = viewportHeight * PROJECT_TITLE_PIN_VIEWPORT_RATIO;
      const rawProgress = (pinTop - titleRect.top) / scale;

      return {
        scale,
        rawProgress,
        clampedProgress: clamp(rawProgress, 0, whyLastVisualSettlePosition),
      };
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

    const applyWhyAnimation = (scrollOffsetY) => {
      const visualProgress = Math.min(Math.max(scrollOffsetY, 0), whyLastVisualSettlePosition);
      const overallRatio = visualProgress / whyLastVisualSettlePosition;

      const movableElement = whyMovableRef.current;
      if (movableElement) {
        const shiftY = (WHY_MOVABLE_TOTAL_DOWN_FIGMA * easeOutCubic(overallRatio)).toFixed(4);
        movableElement.style.setProperty(
          "--why-movable-shift-y",
          shiftY,
        );
        movableElement.style.transform = `translateY(calc(${shiftY} * var(--figma-scale)))`;
      }

      whyStatRefs.current.forEach((statPair, statIndex) => {
        if (!statPair) {
          return;
        }
        const phaseProgress = easeOutCubic(clamp(
          (visualProgress - (statIndex * WHY_PHASE_DISTANCE)) / WHY_PHASE_DISTANCE,
          0,
          1,
        ));
        const opacity = phaseProgress.toFixed(4);
        const translateFigma = (20 * (1 - phaseProgress)).toFixed(4);
        statPair.forEach((element) => {
          if (!element) {
            return;
          }
          element.style.opacity = opacity;
          element.style.transform = `translateY(calc(${translateFigma} * var(--figma-scale)))`;
        });
      });
    };

    const applyServicesCrack = (scrollOffsetY) => {
      const visualProgress = Math.min(scrollOffsetY, servicesLastVisualSettlePosition);

      servicesCrackGroups.forEach((pieceOffsets, groupIndex) => {
        const groupElement = servicesGroupRefs.current[groupIndex];
        if (!groupElement) {
          return;
        }

        const groupProgress = easeOutCubic(clamp(
          (visualProgress - (groupIndex * SERVICES_CRACK_PHASE_DISTANCE)) / SERVICES_CRACK_PHASE_DISTANCE,
          0,
          1,
        ));

        groupElement.style.setProperty("--services-crack-progress", groupProgress.toFixed(4));

        [...groupElement.children].forEach((pieceElement, pieceIndex) => {
          const pieceOffset = pieceOffsets[pieceIndex] ?? { x: 0, y: 0, rotate: 0 };
          pieceElement.style.setProperty("--services-piece-shift-x", `${pieceOffset.x * groupProgress * SERVICES_CRACK_SPREAD_MULTIPLIER}`);
          pieceElement.style.setProperty("--services-piece-shift-y", `${pieceOffset.y * groupProgress * SERVICES_CRACK_SPREAD_MULTIPLIER}`);
          pieceElement.style.setProperty("--services-piece-rotate", `${pieceOffset.rotate * groupProgress * SERVICES_CRACK_SPREAD_MULTIPLIER}`);
        });
      });
    };

    const applyEquipmentCarousel = (scrollOffsetY) => {
      const visualProgress = Math.min(scrollOffsetY, equipmentLastVisualSettlePosition);
      const activePosition = EQUIPMENT_INITIAL_ACTIVE_POSITION
        + (visualProgress / Math.max(EQUIPMENT_SLOT_GAP_X, 1));

      equipmentSlides.forEach((slide, slideIndex) => {
        const slideElement = equipmentSlideRefs.current[slideIndex];
        if (!slideElement) {
          return;
        }

        const targetLeft = EQUIPMENT_ACTIVE_SLOT_LEFT + ((slideIndex - activePosition) * EQUIPMENT_SLOT_GAP_X);
        const shiftX = targetLeft - slide.baseLeft;
        const activeAmount = clamp(1 - Math.abs(slideIndex - activePosition), 0, 1);

        slideElement.style.setProperty("--equipment-shift-x", `${shiftX}`);
        slideElement.style.setProperty("--equipment-z-index", `${1 + Math.round(activeAmount * 2)}`);
        slideElement.style.opacity = "1";
        slideElement.style.filter = `saturate(${(0.05 + (activeAmount * 0.95)).toFixed(4)}) grayscale(${(1 - activeAmount).toFixed(4)}) contrast(${(1.02 + (activeAmount * 0.08)).toFixed(4)}) brightness(${(0.96 + (activeAmount * 0.04)).toFixed(4)})`;
      });
    };

    const applyProjectStack = (scrollOffsetY) => {
      const visualProgress = Math.min(scrollOffsetY, lastVisualSettlePosition);
      const secondPhaseProgress = clamp(visualProgress / Math.max(secondOverlayDistance, 1), 0, 1);
      const thirdPhaseProgress = clamp(
        (visualProgress - secondOverlayDistance) / Math.max(thirdOverlayDistance, 1),
        0,
        1,
      );

      perspectiveProjects.forEach((project, projectIndex) => {
        const projectElement = projectRefs.current[projectIndex];
        const photoElement = photoRefs.current[projectIndex];
        if (!projectElement) {
          return;
        }

        let shiftY = 0;
        let backgroundShiftY = 0;
        let activationAmount = 0;

        if (projectIndex === 0) {
          activationAmount = 1 - secondPhaseProgress;
        } else if (projectIndex === 1) {
          shiftY = project.stackOffsetY * secondPhaseProgress;
          backgroundShiftY = project.backgroundOffsetY * secondPhaseProgress;
          activationAmount = clamp(secondPhaseProgress - thirdPhaseProgress, 0, 1);
        } else if (projectIndex === 2) {
          shiftY = (secondProject.stackOffsetY * secondPhaseProgress)
            + ((project.stackOffsetY - secondProject.stackOffsetY) * thirdPhaseProgress);
          backgroundShiftY = project.backgroundOffsetY * thirdPhaseProgress;
          activationAmount = thirdPhaseProgress;
        }

        projectElement.style.setProperty("--project-shift-y", `${shiftY}`);
        projectElement.style.setProperty("--project-background-shift-y", `${backgroundShiftY}`);
        projectElement.style.setProperty("--project-active", activationAmount.toFixed(4));
        projectElement.style.setProperty("--project-z-index", `${projectIndex + 1}`);

        if (photoElement) {
          photoElement.style.filter = `contrast(1.12) brightness(0.88) grayscale(${(1 - activationAmount).toFixed(4)})`;
        }
      });
    };

    const syncPinnedSection = ({ lockedProgressRef: sectionLockedProgressRef, getMetrics, applyProgress }) => {
      if (sectionLockedProgressRef.current !== null) {
        applyProgress(sectionLockedProgressRef.current);
        return;
      }

      const metrics = getMetrics();
      if (!metrics) {
        return;
      }

      applyProgress(metrics.clampedProgress);
    };

    const handlePinnedWheelSection = ({
      event,
      lockedProgressRef: sectionLockedProgressRef,
      releaseCarryRef: sectionReleaseCarryRef,
      getMetrics,
      applyProgress,
      lastLockedPosition: sectionLastLockedPosition,
      reentryDelayAbove = 0,
      getReentryThreshold = null,
      postExitRef = null,
    }) => {
      if (sectionReleaseCarryRef.current !== 0) {
        const carryRemaining = sectionReleaseCarryRef.current;
        const continuingInCarryDirection = (carryRemaining > 0 && event.deltaY > 0)
          || (carryRemaining < 0 && event.deltaY < 0);

        if (!continuingInCarryDirection) {
          sectionReleaseCarryRef.current = 0;
        } else {
          const carryScrollY = Math.sign(carryRemaining)
            * Math.min(Math.abs(event.deltaY), Math.abs(carryRemaining));
          const residualScrollY = event.deltaY - carryScrollY;

          event.preventDefault();
          window.scrollTo({ top: window.scrollY + carryScrollY, left: window.scrollX, behavior: "auto" });

          sectionReleaseCarryRef.current = carryRemaining - carryScrollY;

          if (Math.abs(sectionReleaseCarryRef.current) <= PROJECT_SCROLL_CAPTURE_EPSILON) {
            sectionReleaseCarryRef.current = 0;
            sectionLockedProgressRef.current = null;

            if (residualScrollY !== 0) {
              window.scrollTo({ top: window.scrollY + residualScrollY, left: window.scrollX, behavior: "auto" });
            }
          }

          return true;
        }
      }

      const metrics = getMetrics();
      if (!metrics) {
        return false;
      }

      const reentryThreshold = typeof getReentryThreshold === "function"
        ? getReentryThreshold(metrics)
        : sectionLastLockedPosition + reentryDelayAbove;

      const scrollingDown = event.deltaY > 0;
      const scrollingUp = event.deltaY < 0;
      const deltaProgress = (event.deltaY / metrics.scale) * PROJECT_SCROLL_SCRUB_MULTIPLIER;
      const nextNaturalProgress = metrics.rawProgress + deltaProgress;

      let currentProgress = sectionLockedProgressRef.current;
      let nextProgress = null;
      let boundaryScrollY = null;

      if (currentProgress !== null) {
        nextProgress = clamp(currentProgress + deltaProgress, 0, sectionLastLockedPosition);
      } else if (
        (scrollingDown
          && metrics.rawProgress >= 0
          && metrics.rawProgress < (sectionLastLockedPosition - PROJECT_SCROLL_CAPTURE_EPSILON))
        || (scrollingUp
          && metrics.rawProgress > PROJECT_SCROLL_CAPTURE_EPSILON
          && metrics.rawProgress <= sectionLastLockedPosition
          && !(postExitRef?.current && metrics.rawProgress > reentryThreshold))
      ) {
        // If fast-scroll carried us past reentryThreshold from below, start animation from
        // lastLockedPosition (fully stacked) so the reversal is smooth rather than snapped.
        currentProgress = (postExitRef?.current) ? sectionLastLockedPosition : metrics.clampedProgress;
        if (postExitRef && postExitRef.current) postExitRef.current = false;
        nextProgress = clamp(nextNaturalProgress, 0, sectionLastLockedPosition);
      } else if (scrollingDown && metrics.rawProgress < 0 && nextNaturalProgress >= 0) {
        currentProgress = 0;
        nextProgress = clamp(nextNaturalProgress, 0, sectionLastLockedPosition);
        boundaryScrollY = window.scrollY + ((0 - metrics.rawProgress) * metrics.scale);
      } else if (scrollingUp && metrics.rawProgress > reentryThreshold && nextNaturalProgress <= reentryThreshold) {
        if (postExitRef) postExitRef.current = false;
        currentProgress = sectionLastLockedPosition;
        nextProgress = clamp(nextNaturalProgress, 0, sectionLastLockedPosition);
        boundaryScrollY = window.scrollY + ((reentryThreshold - metrics.rawProgress) * metrics.scale);
      }

      if (nextProgress === null) {
        sectionLockedProgressRef.current = null;
        return false;
      }

      const leavingAnimationRange = (nextProgress === 0 && scrollingUp)
        || (nextProgress === sectionLastLockedPosition && scrollingDown);

      event.preventDefault();

      if (boundaryScrollY !== null) {
        window.scrollTo({ top: boundaryScrollY, left: window.scrollX, behavior: "auto" });
      }

      sectionLockedProgressRef.current = nextProgress;
      applyProgress(nextProgress);

      if (leavingAnimationRange) {
        if (postExitRef && scrollingDown) postExitRef.current = true;
        const releaseBaseProgress = boundaryScrollY !== null && currentProgress !== null
          ? currentProgress
          : metrics.rawProgress;
        sectionReleaseCarryRef.current = (nextProgress - releaseBaseProgress) * metrics.scale;

        if (Math.abs(sectionReleaseCarryRef.current) <= PROJECT_SCROLL_CAPTURE_EPSILON) {
          sectionReleaseCarryRef.current = 0;
          sectionLockedProgressRef.current = null;
        }
      }

      return true;
    };

    const syncPinnedAnimations = () => {
      if (servicesCompletedRef.current) {
        applyServicesCrack(servicesLastVisualSettlePosition);
      } else {
        syncPinnedSection({
          lockedProgressRef: servicesLockedProgressRef,
          getMetrics: getServicesAnimationMetrics,
          applyProgress: applyServicesCrack,
        });
      }

      if (equipmentCompletedRef.current) {
        applyEquipmentCarousel(equipmentLastVisualSettlePosition);
      } else {
        syncPinnedSection({
          lockedProgressRef: equipmentLockedProgressRef,
          getMetrics: getEquipmentAnimationMetrics,
          applyProgress: applyEquipmentCarousel,
        });
      }

      if (lockedProgressRef.current !== null) {
        applyProjectStack(lockedProgressRef.current);
      } else {
        const projectMetrics = getProjectAnimationMetrics();
        if (projectMetrics) {
          if (projectExitedBottomRef.current) {
            if (projectMetrics.rawProgress < 0) {
              // Scrolled above the section entirely — reset flag and collapse
              projectExitedBottomRef.current = false;
              applyProjectStack(0);
            } else {
              // Keep fully stacked until wheel handler re-enters from above
              applyProjectStack(lastVisualSettlePosition);
            }
          } else {
            applyProjectStack(projectMetrics.clampedProgress);
          }
        }
      }

      if (whyCompletedRef.current) {
        applyWhyAnimation(whyLastVisualSettlePosition);
      } else {
        syncPinnedSection({
          lockedProgressRef: whyLockedProgressRef,
          getMetrics: getWhyAnimationMetrics,
          applyProgress: applyWhyAnimation,
        });
      }
    };

    const handleServicesWheel = (event) => {
      if (servicesCompletedRef.current || event.deltaY <= 0) {
        return false;
      }

      const metrics = getServicesAnimationMetrics();
      if (!metrics) {
        return false;
      }

      const deltaProgress = (event.deltaY / metrics.scale) * PROJECT_SCROLL_SCRUB_MULTIPLIER;
      const nextNaturalProgress = metrics.rawProgress + deltaProgress;

      let currentProgress = servicesLockedProgressRef.current;
      let nextProgress = null;
      let boundaryScrollY = null;

      if (currentProgress !== null) {
        nextProgress = clamp(currentProgress + deltaProgress, 0, servicesLastVisualSettlePosition);
      } else if (
        metrics.rawProgress >= 0
        && metrics.rawProgress < (servicesLastVisualSettlePosition - PROJECT_SCROLL_CAPTURE_EPSILON)
      ) {
        currentProgress = metrics.clampedProgress;
        nextProgress = clamp(nextNaturalProgress, 0, servicesLastVisualSettlePosition);
      } else if (metrics.rawProgress < 0 && nextNaturalProgress >= 0) {
        currentProgress = 0;
        nextProgress = clamp(nextNaturalProgress, 0, servicesLastVisualSettlePosition);
        boundaryScrollY = window.scrollY + ((0 - metrics.rawProgress) * metrics.scale);
      }

      if (nextProgress === null) {
        return false;
      }

      event.preventDefault();

      if (boundaryScrollY !== null) {
        window.scrollTo({ top: boundaryScrollY, left: window.scrollX, behavior: "auto" });
      }

      servicesLockedProgressRef.current = nextProgress;
      applyServicesCrack(nextProgress);

      if (nextProgress >= (servicesLastVisualSettlePosition - PROJECT_SCROLL_CAPTURE_EPSILON)) {
        servicesCompletedRef.current = true;
        servicesLockedProgressRef.current = null;
        applyServicesCrack(servicesLastVisualSettlePosition);
      }

      return true;
    };

    const handleEquipmentWheel = (event) => {
      if (equipmentCompletedRef.current || event.deltaY <= 0) {
        return false;
      }

      const metrics = getEquipmentAnimationMetrics();
      if (!metrics) {
        return false;
      }

      const deltaProgress = (event.deltaY / metrics.scale) * PROJECT_SCROLL_SCRUB_MULTIPLIER;
      const nextNaturalProgress = metrics.rawProgress + deltaProgress;

      let currentProgress = equipmentLockedProgressRef.current;
      let nextProgress = null;
      let boundaryScrollY = null;

      if (currentProgress !== null) {
        nextProgress = clamp(currentProgress + deltaProgress, 0, equipmentLastVisualSettlePosition);
      } else if (
        metrics.rawProgress >= 0
        && metrics.rawProgress < (equipmentLastVisualSettlePosition - PROJECT_SCROLL_CAPTURE_EPSILON)
      ) {
        currentProgress = metrics.clampedProgress;
        nextProgress = clamp(nextNaturalProgress, 0, equipmentLastVisualSettlePosition);
      } else if (metrics.rawProgress < 0 && nextNaturalProgress >= 0) {
        currentProgress = 0;
        nextProgress = clamp(nextNaturalProgress, 0, equipmentLastVisualSettlePosition);
        boundaryScrollY = window.scrollY + ((0 - metrics.rawProgress) * metrics.scale);
      }

      if (nextProgress === null) {
        return false;
      }

      event.preventDefault();

      if (boundaryScrollY !== null) {
        window.scrollTo({ top: boundaryScrollY, left: window.scrollX, behavior: "auto" });
      }

      equipmentLockedProgressRef.current = nextProgress;
      applyEquipmentCarousel(nextProgress);

      if (nextProgress >= (equipmentLastVisualSettlePosition - PROJECT_SCROLL_CAPTURE_EPSILON)) {
        equipmentCompletedRef.current = true;
        equipmentLockedProgressRef.current = null;
        equipmentReleaseCarryRef.current = 0;
        applyEquipmentCarousel(equipmentLastVisualSettlePosition);
      }

      return true;
    };

    const handleWhyWheel = (event) => {
      if (whyCompletedRef.current || event.deltaY <= 0) {
        return false;
      }

      const metrics = getWhyAnimationMetrics();
      if (!metrics) {
        return false;
      }

      const deltaProgress = (event.deltaY / metrics.scale) * PROJECT_SCROLL_SCRUB_MULTIPLIER;
      const nextNaturalProgress = metrics.rawProgress + deltaProgress;

      let currentProgress = whyLockedProgressRef.current;
      let nextProgress = null;
      let boundaryScrollY = null;

      if (currentProgress !== null) {
        nextProgress = clamp(currentProgress + deltaProgress, 0, whyLastVisualSettlePosition);
      } else if (
        metrics.rawProgress >= 0
        && metrics.rawProgress < (whyLastVisualSettlePosition - PROJECT_SCROLL_CAPTURE_EPSILON)
      ) {
        currentProgress = metrics.clampedProgress;
        nextProgress = clamp(nextNaturalProgress, 0, whyLastVisualSettlePosition);
      } else if (metrics.rawProgress < 0 && nextNaturalProgress >= 0) {
        currentProgress = 0;
        nextProgress = clamp(nextNaturalProgress, 0, whyLastVisualSettlePosition);
        boundaryScrollY = window.scrollY + ((0 - metrics.rawProgress) * metrics.scale);
      }

      if (nextProgress === null) {
        return false;
      }

      event.preventDefault();

      if (boundaryScrollY !== null) {
        window.scrollTo({ top: boundaryScrollY, left: window.scrollX, behavior: "auto" });
      }

      whyLockedProgressRef.current = nextProgress;
      applyWhyAnimation(nextProgress);

      if (nextProgress >= (whyLastVisualSettlePosition - PROJECT_SCROLL_CAPTURE_EPSILON)) {
        whyCompletedRef.current = true;
        whyLockedProgressRef.current = null;
        applyWhyAnimation(whyLastVisualSettlePosition);
      }

      return true;
    };

    const handleSceneWheel = (event) => {
      if (rootElement.dataset.figmaMode !== "desktop" || event.deltaY === 0) {
        servicesLockedProgressRef.current = null;
        equipmentLockedProgressRef.current = null;
        equipmentReleaseCarryRef.current = 0;
        lockedProgressRef.current = null;
        releaseCarryRef.current = 0;
        whyLockedProgressRef.current = null;
        return false;
      }

      if (handleServicesWheel(event)) {
        return true;
      }

      if (handleEquipmentWheel(event)) {
        return true;
      }

      if (handleWhyWheel(event)) {
        return true;
      }

      if (handlePinnedWheelSection({
        event,
        lockedProgressRef,
        releaseCarryRef,
        getMetrics: getProjectAnimationMetrics,
        applyProgress: applyProjectStack,
        lastLockedPosition,
        getReentryThreshold: getProjectReentryThreshold,
        postExitRef: projectExitedBottomRef,
      })) {
        return true;
      }

      return false;
    };

    let syncFrameId = 0;

    const schedulePinnedSync = () => {
      if (syncFrameId !== 0) {
        return;
      }

      syncFrameId = window.requestAnimationFrame(() => {
        syncFrameId = 0;
        syncPinnedAnimations();
      });
    };

    syncPinnedAnimations();
    window.addEventListener("scroll", schedulePinnedSync, { passive: true });
    window.addEventListener("resize", schedulePinnedSync);
    window.visualViewport?.addEventListener("resize", schedulePinnedSync);
    window.__figmaWheelInterceptor = handleSceneWheel;

    return () => {
      if (syncFrameId !== 0) {
        window.cancelAnimationFrame(syncFrameId);
      }
      window.removeEventListener("scroll", schedulePinnedSync);
      window.removeEventListener("resize", schedulePinnedSync);
      window.visualViewport?.removeEventListener("resize", schedulePinnedSync);

      if (window.__figmaWheelInterceptor === handleSceneWheel) {
        delete window.__figmaWheelInterceptor;
      }
    };
  }, []);

  return (
    <main className="figma-page">
      <div ref={rootRef} data-figma-mode="desktop" className="figma-root figma-node figma-and-root scene-root-221-13" title={"main (221:13)"}>
        <SiteHeader />
        <div className="figma-node node-main-group_33-221-815" title={"Group 33 (221:815)"}>
          <div className="figma-node node-main-group_33-mask_group-221-816" title={"Mask group (221:816)"}>
            <div className="figma-node node-group_33-mask_group---8_1-221-818" title={"земля-8 1 (221:818)"} />
          </div>
          <div className="figma-node node-main-group_33-mask_group-221-819" title={"Mask group (221:819)"}>
            <div className="figma-node node-group_33-mask_group---8_1-221-821" title={"земля-8 1 (221:821)"} />
          </div>
        </div>
        <div className="figma-node node-main-group_34-221-822" title={"Group 34 (221:822)"}>
          <div className="figma-node node-main-group_34--_-_1-221-823" title={"часть статика 1 (221:823)"}>
            <div className="figma-node node-group_34--_-_1-vector-221-824" title={"Vector (221:824)"} />
          </div>
          <div className="figma-node node-main-group_34--_-_1-221-825" title={"часть подвижная 1 (221:825)"}>
            <div className="figma-node node-group_34--_-_1-vector-221-826" title={"Vector (221:826)"} />
            <div className="figma-node node-group_34--_-_1-vector-221-827" title={"Vector (221:827)"} />
            <div className="figma-node node-group_34--_-_1-vector-221-828" title={"Vector (221:828)"} />
            <div className="figma-node node-group_34--_-_1-vector-221-829" title={"Vector (221:829)"} />
            <div className="figma-node node-group_34--_-_1-vector-221-830" title={"Vector (221:830)"} />
            <div className="figma-node node-group_34--_-_1-vector-221-831" title={"Vector (221:831)"} />
            <div className="figma-node node-group_34--_-_1-vector-221-832" title={"Vector (221:832)"} />
            <div className="figma-node node-group_34--_-_1-vector-221-833" title={"Vector (221:833)"} />
            <div className="figma-node node-group_34--_-_1-vector-221-834" title={"Vector (221:834)"} />
            <div className="figma-node node-group_34--_-_1-vector-221-835" title={"Vector (221:835)"} />
            <div className="figma-node node-group_34--_-_1-vector-221-836" title={"Vector (221:836)"} />
            <div className="figma-node node-group_34--_-_1-vector-221-837" title={"Vector (221:837)"} />
            <div className="figma-node node-group_34--_-_1-vector-221-838" title={"Vector (221:838)"} />
            <div className="figma-node node-group_34--_-_1-vector-221-839" title={"Vector (221:839)"} />
            <div className="figma-node node-group_34--_-_1-vector-221-840" title={"Vector (221:840)"} />
            <div className="figma-node node-group_34--_-_1-vector-221-841" title={"Vector (221:841)"} />
            <div className="figma-node node-group_34--_-_1-vector-221-842" title={"Vector (221:842)"} />
            <div className="figma-node node-group_34--_-_1-vector-221-843" title={"Vector (221:843)"} />
            <div className="figma-node node-group_34--_-_1-vector-221-844" title={"Vector (221:844)"} />
            <div className="figma-node node-group_34--_-_1-vector-221-845" title={"Vector (221:845)"} />
            <div className="figma-node node-group_34--_-_1-vector-221-846" title={"Vector (221:846)"} />
            <div className="figma-node node-group_34--_-_1-vector-221-847" title={"Vector (221:847)"} />
            <div className="figma-node node-group_34--_-_1-vector-221-848" title={"Vector (221:848)"} />
            <div className="figma-node node-group_34--_-_1-vector-221-849" title={"Vector (221:849)"} />
            <div className="figma-node node-group_34--_-_1-vector-221-850" title={"Vector (221:850)"} />
            <div className="figma-node node-group_34--_-_1-vector-221-851" title={"Vector (221:851)"} />
            <div className="figma-node node-group_34--_-_1-vector-221-852" title={"Vector (221:852)"} />
            <div className="figma-node node-group_34--_-_1-vector-221-853" title={"Vector (221:853)"} />
            <div className="figma-node node-group_34--_-_1-vector-221-854" title={"Vector (221:854)"} />
            <div className="figma-node node-group_34--_-_1-vector-221-855" title={"Vector (221:855)"} />
            <div className="figma-node node-group_34--_-_1-vector-221-856" title={"Vector (221:856)"} />
            <div className="figma-node node-group_34--_-_1-vector-221-857" title={"Vector (221:857)"} />
            <div className="figma-node node-group_34--_-_1-vector-221-858" title={"Vector (221:858)"} />
            <div className="figma-node node-group_34--_-_1-vector-221-859" title={"Vector (221:859)"} />
            <div className="figma-node node-group_34--_-_1-vector-221-860" title={"Vector (221:860)"} />
            <div className="figma-node node-group_34--_-_1-vector-221-861" title={"Vector (221:861)"} />
            <div className="figma-node node-group_34--_-_1-vector-221-862" title={"Vector (221:862)"} />
            <div className="figma-node node-group_34--_-_1-vector-221-863" title={"Vector (221:863)"} />
          </div>
        </div>
        <img loading="lazy" decoding="async" className="figma-node node-main-vector_1-221-14" title={"Vector 1 (221:14)"} src="/generated-assets/vectors/221_14.png" alt={"Vector 1"} />
        <div className="figma-node node-main-photo_2026-04-10_12-04-50_1-221-865" title={"photo_2026-04-10_12-04-50 1 (221:865)"} />
        <div className="figma-node node-main-mask_group-221-15" title={"Mask group (221:15)"}>
          <div className="figma-node node-main-mask_group---8_1-221-17" title={"земля-8 1 (221:17)"} />
        </div>
        <div className="figma-node node-main--_-_1-221-18" title={"часть статика 1 (221:18)"}>
          <img loading="lazy" decoding="async" className="figma-node node-main--_-_1-vector-221-19" title={"Vector (221:19)"} src="/generated-assets/vectors/221_19.png" alt={"Vector"} />
          <div
            ref={whyMovableRef}
            className="figma-node node-main--_-_1--_-_1-221-20"
            title={"часть подвижная 1 (221:20)"}
          >
            <img loading="lazy" decoding="async" className="figma-node node-_-_1--_-_1-vector-221-21" title={"Vector (221:21)"} src="/generated-assets/vectors/221_21.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-node node-_-_1--_-_1-vector-221-22" title={"Vector (221:22)"} src="/generated-assets/vectors/221_22.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-node node-_-_1--_-_1-vector-221-23" title={"Vector (221:23)"} src="/generated-assets/vectors/221_23.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-node node-_-_1--_-_1-vector-221-24" title={"Vector (221:24)"} src="/generated-assets/vectors/221_24.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-node node-_-_1--_-_1-vector-221-25" title={"Vector (221:25)"} src="/generated-assets/vectors/221_25.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-node node-_-_1--_-_1-vector-221-26" title={"Vector (221:26)"} src="/generated-assets/vectors/221_26.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-node node-_-_1--_-_1-vector-221-27" title={"Vector (221:27)"} src="/generated-assets/vectors/221_27.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-node node-_-_1--_-_1-vector-221-28" title={"Vector (221:28)"} src="/generated-assets/vectors/221_28.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-node node-_-_1--_-_1-vector-221-29" title={"Vector (221:29)"} src="/generated-assets/vectors/221_29.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-node node-_-_1--_-_1-vector-221-30" title={"Vector (221:30)"} src="/generated-assets/vectors/221_30.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-node node-_-_1--_-_1-vector-221-31" title={"Vector (221:31)"} src="/generated-assets/vectors/221_31.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-node node-_-_1--_-_1-vector-221-32" title={"Vector (221:32)"} src="/generated-assets/vectors/221_32.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-node node-_-_1--_-_1-vector-221-33" title={"Vector (221:33)"} src="/generated-assets/vectors/221_33.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-node node-_-_1--_-_1-vector-221-34" title={"Vector (221:34)"} src="/generated-assets/vectors/221_34.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-node node-_-_1--_-_1-vector-221-35" title={"Vector (221:35)"} src="/generated-assets/vectors/221_35.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-node node-_-_1--_-_1-vector-221-36" title={"Vector (221:36)"} src="/generated-assets/vectors/221_36.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-node node-_-_1--_-_1-vector-221-37" title={"Vector (221:37)"} src="/generated-assets/vectors/221_37.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-node node-_-_1--_-_1-vector-221-38" title={"Vector (221:38)"} src="/generated-assets/vectors/221_38.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-node node-_-_1--_-_1-vector-221-39" title={"Vector (221:39)"} src="/generated-assets/vectors/221_39.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-node node-_-_1--_-_1-vector-221-40" title={"Vector (221:40)"} src="/generated-assets/vectors/221_40.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-node node-_-_1--_-_1-vector-221-41" title={"Vector (221:41)"} src="/generated-assets/vectors/221_41.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-node node-_-_1--_-_1-vector-221-42" title={"Vector (221:42)"} src="/generated-assets/vectors/221_42.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-node node-_-_1--_-_1-vector-221-43" title={"Vector (221:43)"} src="/generated-assets/vectors/221_43.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-node node-_-_1--_-_1-vector-221-44" title={"Vector (221:44)"} src="/generated-assets/vectors/221_44.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-node node-_-_1--_-_1-vector-221-45" title={"Vector (221:45)"} src="/generated-assets/vectors/221_45.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-node node-_-_1--_-_1-vector-221-46" title={"Vector (221:46)"} src="/generated-assets/vectors/221_46.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-node node-_-_1--_-_1-vector-221-47" title={"Vector (221:47)"} src="/generated-assets/vectors/221_47.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-node node-_-_1--_-_1-vector-221-48" title={"Vector (221:48)"} src="/generated-assets/vectors/221_48.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-node node-_-_1--_-_1-vector-221-49" title={"Vector (221:49)"} src="/generated-assets/vectors/221_49.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-node node-_-_1--_-_1-vector-221-50" title={"Vector (221:50)"} src="/generated-assets/vectors/221_50.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-node node-_-_1--_-_1-vector-221-51" title={"Vector (221:51)"} src="/generated-assets/vectors/221_51.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-node node-_-_1--_-_1-vector-221-52" title={"Vector (221:52)"} src="/generated-assets/vectors/221_52.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-node node-_-_1--_-_1-vector-221-53" title={"Vector (221:53)"} src="/generated-assets/vectors/221_53.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-node node-_-_1--_-_1-vector-221-54" title={"Vector (221:54)"} src="/generated-assets/vectors/221_54.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-node node-_-_1--_-_1-vector-221-55" title={"Vector (221:55)"} src="/generated-assets/vectors/221_55.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-node node-_-_1--_-_1-vector-221-56" title={"Vector (221:56)"} src="/generated-assets/vectors/221_56.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-node node-_-_1--_-_1-vector-221-57" title={"Vector (221:57)"} src="/generated-assets/vectors/221_57.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-node node-_-_1--_-_1-vector-221-58" title={"Vector (221:58)"} src="/generated-assets/vectors/221_58.png" alt={"Vector"} />
          </div>
        </div>
        <div className="figma-node node-main-image_40-221-59" title={"image 40 (221:59)"} />
        <div className="figma-node node-main-photo_2026-04-10_12-04-50-photoroom_1-221-60" title={"photo_2026-04-10_12-04-50-Photoroom 1 (221:60)"} />
        <p className="figma-node node-main--_-_-221-61" title={"сила русской земли (221:61)"}>{"сила русской земли"}</p>
        <p className="figma-node node-main--_-_-_-_-221-62" title={"Инжиниринговые услуги для нефтегазовой промышленности (221:62)"}>{"Инжиниринговые услуги \nдля нефтегазовой промышленности"}</p>
        <p className="figma-node node-main--_-_---_-_-_-_-221-63" title={"Текст в две-три строчки, подробнее раскрывающий заголовок (221:63)"}>{"Текст в две-три строчки, подробнее раскрывающий заголовок"}</p>
        <div className="figma-node node-main-rectangle_111-221-64" title={"Rectangle 111 (221:64)"} />
        <div className="figma-node node-main-frame_30-221-65" title={"Frame 30 (221:65)"}>
          <p className="figma-node node-main-frame_30-221-66" title={"Связаться (221:66)"}>{"Связаться"}</p>
        </div>
        <div
          ref={(node) => {
            equipmentSlideRefs.current[0] = node;
          }}
          className="figma-node node-main-rectangle_116-221-67 equipment-carousel__item"
          title={"Rectangle 116 (221:67)"}
        />
        <div className="figma-node node-main-rectangle_117-221-68 equipment-carousel__discarded" title={"Rectangle 117 (221:68)"} />
        <div
          ref={(node) => {
            equipmentSlideRefs.current[1] = node;
          }}
          className="figma-node node-main-rectangle_118-221-69 equipment-carousel__item"
          title={"Rectangle 118 (221:69)"}
        />
        <div
          ref={(node) => {
            equipmentSlideRefs.current[2] = node;
          }}
          className="figma-node node-main-rectangle_119-221-70 equipment-carousel__item"
          title={"Rectangle 119 (221:70)"}
        />
        <ContactBackdrop className="node-main-image_41-221-71" title="image 41 (221:71)" />
        <img loading="lazy" decoding="async" className="figma-node node-main-vector_5-221-72" title={"Vector 5 (221:72)"} src="/generated-assets/vectors/221_72.png" alt={"Vector 5"} />
        <div className="figma-node node-main-group_29-221-870" title={"Group 29 (221:870)"}>
          <div className="figma-node node-main-group_29-mask_group-221-871" title={"Mask group (221:871)"}>
            <div className="figma-node node-group_29-mask_group---8_1-221-873" title={"земля-8 1 (221:873)"} />
          </div>
          <div className="figma-node node-main-group_29-mask_group-221-874" title={"Mask group (221:874)"}>
            <div className="figma-node node-group_29-mask_group---8_1-221-876" title={"земля-8 1 (221:876)"} />
          </div>
        </div>
        <div className="figma-node node-main-mask_group-221-73" title={"Mask group (221:73)"}>
          <div className="figma-node node-main-mask_group---8_1-221-75" title={"земля-8 1 (221:75)"} />
        </div>
        <img loading="lazy" decoding="async" className="figma-node node-main-union-221-76" title={"Union (221:76)"} src="/generated-assets/vectors/221_76.png" alt={"Union"} />
        <div
          ref={(node) => {
            servicesGroupRefs.current[0] = node;
          }}
          className="figma-node node-main-group_9-221-79 services-crack__group"
          title={"Group 9 (221:79)"}
        >
          <img loading="lazy" decoding="async" className="figma-node node-main-group_9-vector_18-221-80" title={"Vector 18 (221:80)"} src="/generated-assets/vectors/221_80.png" alt={"Vector 18"} />
          <img loading="lazy" decoding="async" className="figma-node node-main-group_9-vector_19-221-81" title={"Vector 19 (221:81)"} src="/generated-assets/vectors/221_81.png" alt={"Vector 19"} />
          <img loading="lazy" decoding="async" className="figma-node node-main-group_9-vector_20-221-82" title={"Vector 20 (221:82)"} src="/generated-assets/vectors/221_82.png" alt={"Vector 20"} />
          <img loading="lazy" decoding="async" className="figma-node node-main-group_9-vector_21-221-83" title={"Vector 21 (221:83)"} src="/generated-assets/vectors/221_83.png" alt={"Vector 21"} />
        </div>
        <div
          className="figma-node node-main-frame_32-221-84"
          title={"Frame 32 (221:84)"}
          {...getButtonLikeProps(() => navigateToService(0), { label: "Подробнее о первой услуге" })}
          style={{ cursor: "pointer" }}
        >
          <p className="figma-node node-main-frame_32-221-85" title={"Подробнее (221:85)"}>{"Подробнее"}</p>
          <p className="figma-node node-main-frame_32-221-883" title={"Подробнее (221:883)"}>{"Подробнее"}</p>
        </div>
        <div
          className="figma-node node-main-frame_33-221-86"
          title={"Frame 33 (221:86)"}
          {...getButtonLikeProps(() => navigateToService(1), { label: "Подробнее о второй услуге" })}
          style={{ cursor: "pointer" }}
        >
          <p className="figma-node node-main-frame_33-221-87" title={"Подробнее (221:87)"}>{"Подробнее"}</p>
          <p className="figma-node node-main-frame_33-221-885" title={"Подробнее (221:885)"}>{"Подробнее"}</p>
        </div>
        <div
          className="figma-node node-main-frame_34-221-88"
          title={"Frame 34 (221:88)"}
          {...getButtonLikeProps(() => navigateToService(2), { label: "Подробнее о третьей услуге" })}
          style={{ cursor: "pointer" }}
        >
          <p className="figma-node node-main-frame_34-221-89" title={"Подробнее (221:89)"}>{"Подробнее"}</p>
        </div>
        <div
          className="figma-node node-main-frame_31-221-90"
          title={"Frame 31 (221:90)"}
          {...getButtonLikeProps(navigateToAboutPage, { label: "Подробнее о компании" })}
          style={{ cursor: "pointer" }}
        >
          <p className="figma-node node-main-frame_31-221-91" title={"Подробнее (221:91)"}>{"Подробнее"}</p>
          <p className="figma-node node-main-frame_31-221-881" title={"Связаться (221:881)"}>{"Связаться"}</p>
        </div>
        <div
          className="figma-node node-main-frame_35-221-92 equipment-carousel__foreground"
          title={"Frame 35 (221:92)"}
          {...getButtonLikeProps(navigateToEquipmentPage, { label: "Подробнее об оборудовании" })}
          style={{ cursor: "pointer" }}
        >
          <p className="figma-node node-main-frame_35-221-93" title={"Подробнее (221:93)"}>{"Подробнее"}</p>
        </div>
        <p className="figma-node node-main--_-_-_-_2021_-_-_-_-_-_-_-_-_-_-_-_-_-_-_-_-_-_-221-94" title={"Краткая история: основана в 2021 г. в Нефтеюганске. Основная специализация – решения для снижения рисков и повышения эффективности при заканчивании и ремонте скважин. (221:94)"}>{"Краткая история: основана в 2021 г. в Нефтеюганске. Основная специализация – решения для снижения рисков и повышения эффективности при заканчивании и ремонте скважин."}</p>
        <p className="figma-node node-main--_-_-_-_-_-_-_-_-_-221-95" title={"Снижение пластового давления до проектных значений. Автоматизированный контроль и безопасность. (221:95)"}>{"Снижение пластового давления \nдо проектных значений. Автоматизированный контроль\nи безопасность."}</p>
        <p className="figma-node node-main--_-_-_-221-96 equipment-carousel__foreground" title={"Описание, подробнее раскрывающее заголовок (221:96)"}>{"Описание, подробнее раскрывающее заголовок"}</p>
        <p className="figma-node node-main--_-_-_-_-_-_-_-_-_-_-221-97" title={"Спуск колонн в сложных условиях с применением моментоповышающих колец и спецоборудования (221:97)"}>{"Спуск колонн в сложных условиях \nс применением моментоповышающих колец и спецоборудования"}</p>
        <p className="figma-node node-main--_-_-_-_-_-_-_-_-_-_-_-_-_logan_120_-221-98" title={"Зарезка боковых стволов, вырезка окон в обсадной колонне. Мобильное звено на базе привода LOGAN 120 т (221:98)"}>{"Зарезка боковых стволов, вырезка окон в обсадной колонне. Мобильное звено на базе привода LOGAN 120 т"}</p>
        <img loading="lazy" decoding="async" className="figma-node node-main-vector-221-99" title={"Vector (221:99)"} src="/generated-assets/vectors/221_99.png" alt={"Vector"} />
        <p className="figma-node node-main--_-221-100" title={"о нас (221:100)"}>{"о нас"}</p>
        <p ref={servicesTitleRef} className="figma-node node-main-221-101" title={"услуги (221:101)"}>{"услуги"}</p>
        <p ref={equipmentTitleRef} className="figma-node node-main--_-_-221-102 equipment-carousel__foreground" title={"Инструменты и оборудование (221:102)"}>{"Инструменты\nи оборудование"}</p>
        <p ref={projectTitleRef} className="figma-node node-main--_-221-103" title={"перспективные проекты (221:103)"}>{"перспективные проекты"}</p>
        <p
          ref={whyTitleRef}
          className="figma-node node-main--_-_-221-104"
          title={"почему выбирают нас (221:104)"}
        >{"почему выбирают нас"}</p>
        <p className="figma-node node-main--_-_-221-105" title={"почему выбирают нас (221:105)"}>{"почему выбирают нас"}</p>
        <p className="figma-node node-main-221-106" title={"Вакансии (221:106)"}>{"Вакансии"}</p>
        <p className="figma-node node-main-221-107" title={"Контакты (221:107)"}>{"Контакты"}</p>
        <p
          ref={(node) => {
            if (!whyStatRefs.current[0]) whyStatRefs.current[0] = [null, null];
            whyStatRefs.current[0][0] = node;
          }}
          className="figma-node node-main-850-221-108 why-stat-hidden"
          title={"850 (221:108)"}
        >{"850"}</p>
        <p
          ref={(node) => {
            if (!whyStatRefs.current[1]) whyStatRefs.current[1] = [null, null];
            whyStatRefs.current[1][0] = node;
          }}
          className="figma-node node-main-130-221-109 why-stat-hidden"
          title={"130 (221:109)"}
        >{"130"}</p>
        <p
          ref={(node) => {
            if (!whyStatRefs.current[2]) whyStatRefs.current[2] = [null, null];
            whyStatRefs.current[2][0] = node;
          }}
          className="figma-node node-main-30-221-110 why-stat-hidden"
          title={"30 (221:110)"}
        >{"30"}</p>
        <div className="figma-node figma-hero-divider figma-hero-divider-main" aria-hidden="true" />
        <p className="figma-node node-main--_-_-_-221-113" title={visibleServices[0]?.title || ""} style={CMS_TEXT_STYLE}>{visibleServices[0]?.title || ""}</p>
        <p
          ref={(node) => {
            if (!whyStatRefs.current[0]) whyStatRefs.current[0] = [null, null];
            whyStatRefs.current[0][1] = node;
          }}
          className="figma-node node-main--_-_-_-221-123 why-stat-hidden"
          title={"успешных операций по разрядке (221:123)"}
        >{"успешных операций по разрядке"}</p>
        <p className="figma-node node-main--_-_-_-_-_-221-124" title={"Собственная производственная база в г. Нефтеюганск. (221:124)"}>{"Собственная производственная база в г. Нефтеюганск."}</p>
        <p className="figma-node node-main--_-_-_-_-_-_-_-_-_-_-_-_-_-_-_-_-221-125" title={vacanciesIntro || "Вводный текст вакансий"} style={CMS_TEXT_STYLE}>{vacanciesIntro}</p>
        <p className="figma-node node-main--79999999999_email-mail-ru_-tg12345_-_---_-_12-221-126" title={contactsText} style={CMS_TEXT_STYLE}>{contactsText}</p>
        <p className="figma-node node-main--_-_-221-127" title={"Опытный партнер «РН-Юганскнефтегаз» (221:127)"}>{"Опытный партнер «РН-Юганскнефтегаз»"}</p>
        <p
          ref={(node) => {
            if (!whyStatRefs.current[1]) whyStatRefs.current[1] = [null, null];
            whyStatRefs.current[1][1] = node;
          }}
          className="figma-node node-main-221-128 why-stat-hidden"
          title={"специалистов (221:128)"}
        >{"специалистов"}</p>
        <p
          ref={(node) => {
            if (!whyStatRefs.current[2]) whyStatRefs.current[2] = [null, null];
            whyStatRefs.current[2][1] = node;
          }}
          className="figma-node node-main--_-221-129 why-stat-hidden"
          title={"единиц техники (221:129)"}
        >{"единиц техники"}</p>
        {perspectiveProjects.map((project, projectIndex) => (
          <PerspectiveProject
            key={project.projectId}
            projectId={project.projectId}
            wrapperTitle={project.wrapperTitle}
            projectRef={(node) => {
              projectRefs.current[projectIndex] = node;
            }}
            photoRef={(node) => {
              photoRefs.current[projectIndex] = node;
            }}
            photoStyle={project.photoStyle}
            backgroundNode={project.backgroundNode}
            heading={project.heading}
            descriptionLines={project.descriptionLines}
            photoNode={project.photoNode}
          />
        ))}
        <div
          className="figma-node node-main-group_8-221-139"
          title={"Предыдущая вакансия"}
          {...getButtonLikeProps(() => handleVacancyStep(-1), {
            disabled: !hasMultipleVacancies,
            label: "Предыдущая вакансия",
          })}
          style={{ cursor: hasMultipleVacancies ? "pointer" : "default", opacity: hasMultipleVacancies ? 1 : 0.45 }}
        >
          <img loading="lazy" decoding="async" className="figma-node node-main-group_8-vector_12-221-140" title={"Vector 12 (221:140)"} src="/generated-assets/vectors/221_140.png" alt={"Vector 12"} />
          <div className="figma-node node-main-group_8-rectangle_123-221-141" title={"Rectangle 123 (221:141)"} />
        </div>
        <div
          className="figma-node node-main-group_7-221-142"
          title={"Следующая вакансия"}
          {...getButtonLikeProps(() => handleVacancyStep(1), {
            disabled: !hasMultipleVacancies,
            label: "Следующая вакансия",
          })}
          style={{ cursor: hasMultipleVacancies ? "pointer" : "default", opacity: hasMultipleVacancies ? 1 : 0.45 }}
        >
          <img loading="lazy" decoding="async" className="figma-node node-main-group_7-vector_13-221-143" title={"Vector 13 (221:143)"} src="/generated-assets/vectors/221_143.png" alt={"Vector 13"} />
          <div className="figma-node node-main-group_7-rectangle_124-221-144" title={"Rectangle 124 (221:144)"} />
        </div>
        <div className="figma-node node-main-rectangle_125-221-145" title={"Rectangle 125 (221:145)"} />
        <YandexLocationMap className="figma-node node-main-rectangle_127-221-146" title={"Rectangle 127 (221:146)"} />
        <p className="figma-node node-main--_-221-147" title={activeVacancy?.title || ""} style={CMS_TEXT_STYLE}>{activeVacancy?.title || ""}</p>
        <p className="figma-node node-main--_1-221-148" title={vacancyRequirements[0] || "Требование 1"} style={CMS_TEXT_STYLE}>{vacancyRequirements[0] || "Требование 1"}</p>
        <p className="figma-node node-main--_2-221-149" title={vacancyRequirements[1] || "Требование 2"} style={CMS_TEXT_STYLE}>{vacancyRequirements[1] || "Требование 2"}</p>
        <p className="figma-node node-main--_3-221-150" title={vacancyRequirements[2] || "Требование 3"} style={CMS_TEXT_STYLE}>{vacancyRequirements[2] || "Требование 3"}</p>
        <p className="figma-node node-main--_-_-_-_-221-151" title={activeVacancy?.details || ""} style={CMS_TEXT_STYLE}>{activeVacancy?.details || ""}</p>
        <div
          className="figma-node node-main-frame_39-221-152"
          title={activeVacancy?.applyLabel || ""}
          {...getButtonLikeProps(handleVacancyApply, {
            disabled: !activeVacancy?.applyLink,
            label: activeVacancy?.applyLabel || "Вакансий нет",
          })}
          style={{ cursor: activeVacancy?.applyLink ? "pointer" : "default", opacity: activeVacancy?.applyLink ? 1 : 0.55 }}
        >
          <p className="figma-node node-main-frame_39--_-221-153" title={activeVacancy?.applyLabel || ""} style={CMS_TEXT_STYLE}>{activeVacancy?.applyLabel || ""}</p>
        </div>
        <div className="figma-node node-main-menu-221-888" title={"Menu (221:888)"}>
          <div className="figma-node node-main-menu-vector_7-i221-888-880-1275" title={"Vector 7 (I221:888;880:1275)"} />
          <div className="figma-node node-main-menu-vector_8-i221-888-880-1276" title={"Vector 8 (I221:888;880:1276)"} />
          <div className="figma-node node-main-menu-vector_9-i221-888-880-1277" title={"Vector 9 (I221:888;880:1277)"} />
        </div>
        <div className="figma-node node-main-group_28-221-906" title={"Group 28 (221:906)"}>
          <div className="figma-node node-main-group_28-group_9-221-907" title={"Group 9 (221:907)"}>
            <div className="figma-node node-group_28-group_9-vector_18-221-908" title={"Vector 18 (221:908)"} />
            <div className="figma-node node-group_28-group_9-vector_19-221-909" title={"Vector 19 (221:909)"} />
            <div className="figma-node node-group_28-group_9-vector_20-221-910" title={"Vector 20 (221:910)"} />
            <div className="figma-node node-group_28-group_9-vector_21-221-911" title={"Vector 21 (221:911)"} />
          </div>
          <p className="figma-node node-main-group_28--_-_-221-912" title={visibleServices[0]?.title || ""} style={CMS_TEXT_STYLE}>{visibleServices[0]?.title || ""}</p>
          <p className="figma-node node-main-group_28-221-913" aria-hidden="true" />
        </div>
        <div className="figma-node node-main-group_30-221-914" title={"Group 30 (221:914)"}>
          <div className="figma-node node-main-group_30-group_12-221-915" title={"Group 12 (221:915)"}>
            <div className="figma-node node-group_30-group_12-vector_26-221-916" title={"Vector 26 (221:916)"} />
            <div className="figma-node node-group_30-group_12-vector_27-221-917" title={"Vector 27 (221:917)"} />
            <div className="figma-node node-group_30-group_12-vector_28-221-918" title={"Vector 28 (221:918)"} />
            <div className="figma-node node-group_30-group_12-vector_29-221-919" title={"Vector 29 (221:919)"} />
            <p className="figma-node node-group_30-group_12-221-920" title={"спуска (221:920)"}>{"спуска"}</p>
          </div>
          <p className="figma-node node-main-group_30--_-_-_-221-921" title={visibleServices[2]?.title || ""} style={CMS_TEXT_STYLE}>{visibleServices[2]?.title || ""}</p>
        </div>
        <div className="figma-node node-main-group_31-221-922" title={"Group 31 (221:922)"}>
          <div className="figma-node node-main-group_31-group_11-221-923" title={"Group 11 (221:923)"}>
            <div className="figma-node node-group_31-group_11-vector_30-221-924" title={"Vector 30 (221:924)"} />
            <div className="figma-node node-group_31-group_11-vector_31-221-925" title={"Vector 31 (221:925)"} />
            <div className="figma-node node-group_31-group_11-vector_32-221-926" title={"Vector 32 (221:926)"} />
            <div className="figma-node node-group_31-group_11-vector_33-221-927" title={"Vector 33 (221:927)"} />
            <p className="figma-node node-group_31-group_11--_-221-928" title={"с применением (221:928)"}>{"с применением"}</p>
            <p className="figma-node node-group_31-group_11-221-929" title={"силового (221:929)"}>{"силового"}</p>
          </div>
          <p className="figma-node node-main-group_31--_-_-221-930" title={visibleServices[1]?.title || ""} style={CMS_TEXT_STYLE}>{visibleServices[1]?.title || ""}</p>
        </div>
        <div className="figma-node node-main-group_32-221-931" title={"Group 32 (221:931)"}>
          <div className="figma-node node-main-group_32-rectangle_116-221-932" title={"Rectangle 116 (221:932)"} />
          <div className="figma-node node-main-group_32-rectangle_117-221-933" title={"Rectangle 117 (221:933)"} />
          <div className="figma-node node-main-group_32-rectangle_118-221-934" title={"Rectangle 118 (221:934)"} />
        </div>
        <p className="figma-node node-main--_-221-941" title={"Электрическая лаборатория (221:941)"}>{"Электрическая лаборатория"}</p>
        <div className="figma-node node-main-vector_10-221-947" title={"Vector 10 (221:947)"} />
        <p className="figma-node node-main--_-221-949" title={"Электрическая лаборатория (221:949)"}>{"Электрическая лаборатория"}</p>
        <div className="figma-node node-main-rectangle_126-221-154" title={"Rectangle 126 (221:154)"} />
        <p className="figma-node node-main--_-_-_-_-_-_-_-_-_-221-155" title={"О нас Услуги Оборудование Перспективные проекты Почему выбирают нас Вакансии (221:155)"}>{"О нас\n\nУслуги\n\nОборудование \n\nПерспективные проекты\n\nПочему выбирают нас\n\nВакансии"}</p>
        <div
          ref={(node) => {
            servicesGroupRefs.current[1] = node;
          }}
          className="figma-node node-main-group_10-221-156 services-crack__group"
          title={"Group 10 (221:156)"}
        >
          <img loading="lazy" decoding="async" className="figma-node node-main-group_10-vector_26-221-157" title={"Vector 26 (221:157)"} src="/generated-assets/vectors/221_157.png" alt={"Vector 26"} />
          <img loading="lazy" decoding="async" className="figma-node node-main-group_10-vector_27-221-158" title={"Vector 27 (221:158)"} src="/generated-assets/vectors/221_158.png" alt={"Vector 27"} />
          <img loading="lazy" decoding="async" className="figma-node node-main-group_10-vector_28-221-159" title={"Vector 28 (221:159)"} src="/generated-assets/vectors/221_159.png" alt={"Vector 28"} />
          <img loading="lazy" decoding="async" className="figma-node node-main-group_10-vector_29-221-160" title={"Vector 29 (221:160)"} src="/generated-assets/vectors/221_160.png" alt={"Vector 29"} />
        </div>
        <p className="figma-node node-main--_-_-_-_-221-161" title={visibleServices[2]?.title || ""} style={CMS_TEXT_STYLE}>{visibleServices[2]?.title || ""}</p>
        <div
          ref={(node) => {
            servicesGroupRefs.current[2] = node;
          }}
          className="figma-node node-main-group_11-221-162 services-crack__group"
          title={"Group 11 (221:162)"}
        >
          <img loading="lazy" decoding="async" className="figma-node node-main-group_11-vector_30-221-163" title={"Vector 30 (221:163)"} src="/generated-assets/vectors/221_163.png" alt={"Vector 30"} />
          <img loading="lazy" decoding="async" className="figma-node node-main-group_11-vector_31-221-164" title={"Vector 31 (221:164)"} src="/generated-assets/vectors/221_164.png" alt={"Vector 31"} />
          <img loading="lazy" decoding="async" className="figma-node node-main-group_11-vector_32-221-165" title={"Vector 32 (221:165)"} src="/generated-assets/vectors/221_165.png" alt={"Vector 32"} />
          <img loading="lazy" decoding="async" className="figma-node node-main-group_11-vector_33-221-166" title={"Vector 33 (221:166)"} src="/generated-assets/vectors/221_166.png" alt={"Vector 33"} />
        </div>
        <p className="figma-node node-main--_-_-_-_-_-221-167" title={visibleServices[1]?.title || ""} style={CMS_TEXT_STYLE}>{visibleServices[1]?.title || ""}</p>
        <img loading="lazy" decoding="async" className="figma-node node-main-vector_10-221-168" title={"Vector 10 (221:168)"} src="/generated-assets/vectors/221_168.png" alt={"Vector 10"} />
        <p className="figma-node node-main-221-169" title={"партнеры (221:169)"}>{"партнеры"}</p>
        <div
          className="figma-node node-main-frame_40-221-170"
          title={"Frame 40 (221:170)"}
          {...getButtonLikeProps(scrollToPageTop, { label: "Наверх" })}
          style={{ cursor: "pointer" }}
        >
          <p className="figma-node node-main-frame_40-221-171" title={"Наверх (221:171)"}>{"Наверх"}</p>
        </div>
        <div className="figma-node node-main-group_39-221-989" title={"Group 39 (221:989)"}>
          <div className="figma-node node-main-group_39-5198690c-cda0-4bac-9f3d-37a7fda4dc7c-photoroom_1-221-990" title={"5198690c-cda0-4bac-9f3d-37a7fda4dc7c-Photoroom 1 (221:990)"} />
          <div className="figma-node node-main-group_39-ef5f2e111b7dcb279c5a376a41d43307_xl-photoroom_1-221-991" title={"ef5f2e111b7dcb279c5a376a41d43307_XL-Photoroom 1 (221:991)"} />
          <div className="figma-node node-main-group_39-group_35-221-992" title={"Group 35 (221:992)"}>
            <div className="figma-node node-group_39-group_35-vector_141-221-993" title={"Vector 141 (221:993)"} />
            <div className="figma-node node-group_39-group_35-rn-yuganskneftegaz-photoroom_1-221-994" title={"rn-yuganskneftegaz-Photoroom 1 (221:994)"} />
            <div className="figma-node node-group_39-group_35-mask_group-221-995" title={"Mask group (221:995)"}>
              <div className="figma-node node-group_35-mask_group-rn-yuganskneftegaz-photoroom_2-mask-221-996-mask" title={"Mask wrapper for rn-yuganskneftegaz-Photoroom 2"}>
                <div className="figma-node node-group_35-mask_group-rectangle_194-221-997" title={"Rectangle 194 (221:997)"} />
              </div>
            </div>
          </div>
          <div className="figma-node node-main-group_39-group_36-221-998" title={"Group 36 (221:998)"}>
            <div className="figma-node node-group_39-group_36-i-photoroom_-1-_1-221-999" title={"i-Photoroom (1) 1 (221:999)"} />
            <div className="figma-node node-group_39-group_36-i-photoroom_-1-_2-221-1000" title={"i-Photoroom (1) 2 (221:1000)"} />
          </div>
          <div className="figma-node node-main-group_39-group_37-221-1001" title={"Group 37 (221:1001)"}>
            <div className="figma-node node-group_39-group_37-lnsd8rysnans4kikjjr1htgcgotf_ayedpvvzdp5gtrnyukh0_ayzf6ojywpbzx3_p8e0yjm-photoroom_1-221-1002" title={"LnSd8RySnANs4KIkJJr1hTgcGOTf_AYedPVvzdp5gtRNyUkH0_Ayzf6oJYWpBZX3_p8E0yjM-Photoroom 1 (221:1002)"} />
            <div className="figma-node node-group_39-group_37-mask_group-221-1003" title={"Mask group (221:1003)"}>
              <div className="figma-node node-group_37-mask_group-lnsd8rysnans4kikjjr1htgcgotf_ayedpvvzdp5gtrnyukh0_ayzf6ojywpbzx3_p8e0yjm-photoroom_2-mask-221-1004-mask" title={"Mask wrapper for LnSd8RySnANs4KIkJJr1hTgcGOTf_AYedPVvzdp5gtRNyUkH0_Ayzf6oJYWpBZX3_p8E0yjM-Photoroom 2"}>
                <div className="figma-node node-group_37-mask_group-rectangle_195-221-1005" title={"Rectangle 195 (221:1005)"} />
              </div>
            </div>
          </div>
          <div className="figma-node node-main-group_39-idhi8l9nyp_1776875031633_1-221-1006" title={"idHI8l9nyP_1776875031633 1 (221:1006)"} />
          <div className="figma-node node-main-group_39-mask_group-221-1007" title={"Mask group (221:1007)"}>
            <div className="figma-node node-group_39-mask_group-i-photoroom_-2-_1-mask-221-1008-mask" title={"Mask wrapper for i-Photoroom (2) 1"}>
              <div className="figma-node node-group_39-mask_group-rectangle_196-221-1009" title={"Rectangle 196 (221:1009)"} />
            </div>
          </div>
        </div>
        <div className="figma-node node-main-group_23-221-172" title={"Group 23 (221:172)"}>
          <p className="figma-node node-main-group_23-221-173" title={"Услуги (221:173)"}>{"Услуги"}</p>
          <p className="figma-node node-main-group_23-221-174" title={"Оборудование (221:174)"}>{"Оборудование"}</p>
          <p className="figma-node node-main-group_23--_-221-175" title={"О компании (221:175)"}>{"О компании"}</p>
        </div>
        <div className="figma-node node-main-group_38-221-176" title={"Group 38 (221:176)"}>
          <div ref={partnersTrackRef} className="partners-marquee__track">
            <div ref={partnersStripRef} className="partners-marquee__strip" style={{ "--partners-strip-width": partnersStripWidth }}>
              {partnerLogos.map((logo, logoIndex) => (
                <img loading="lazy" decoding="async"
                  key={`${logo.alt}-${logoIndex}`}
                  className="figma-node partners-marquee__logo"
                  title={logo.alt}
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
                  key={`${logo.alt}-${logoIndex}-duplicate`}
                  className="figma-node partners-marquee__logo"
                  title={logo.alt}
                  src={logo.src}
                  alt=""
                  aria-hidden="true"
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
        <img loading="lazy" decoding="async" className="figma-node node-main-logo-221-197" title={"logo (221:197)"} src="/generated-assets/vectors/221_197.png" alt={"logo"} />
        <div className="figma-node node-main-group_41-221-223" title={"Group 41 (221:223)"}>
          <img loading="lazy" decoding="async" className="figma-node node-main-group_41-vector_11-221-224" title={"Vector 11 (221:224)"} src="/generated-assets/vectors/221_224.png" alt={"Vector 11"} />
          <div className="figma-node node-main-group_41-221-225" title={"АТЕРРА (221:225)"}>
            <div className="figma-node node-group_41----_-_-221-226" title={"Сила русской земли (221:226)"}>
              <img loading="lazy" decoding="async" className="figma-node node-_-_--vector-221-227" title={"Vector (221:227)"} src="/generated-assets/vectors/221_227.png" alt={"Vector"} />
              <img loading="lazy" decoding="async" className="figma-node node-_-_--vector-221-228" title={"Vector (221:228)"} src="/generated-assets/vectors/221_228.png" alt={"Vector"} />
              <img loading="lazy" decoding="async" className="figma-node node-_-_--vector-221-229" title={"Vector (221:229)"} src="/generated-assets/vectors/221_229.png" alt={"Vector"} />
              <img loading="lazy" decoding="async" className="figma-node node-_-_--vector-221-230" title={"Vector (221:230)"} src="/generated-assets/vectors/221_230.png" alt={"Vector"} />
              <img loading="lazy" decoding="async" className="figma-node node-_-_--vector-221-231" title={"Vector (221:231)"} src="/generated-assets/vectors/221_231.png" alt={"Vector"} />
              <img loading="lazy" decoding="async" className="figma-node node-_-_--vector-221-232" title={"Vector (221:232)"} src="/generated-assets/vectors/221_232.png" alt={"Vector"} />
              <img loading="lazy" decoding="async" className="figma-node node-_-_--vector-221-233" title={"Vector (221:233)"} src="/generated-assets/vectors/221_233.png" alt={"Vector"} />
              <img loading="lazy" decoding="async" className="figma-node node-_-_--vector-221-234" title={"Vector (221:234)"} src="/generated-assets/vectors/221_234.png" alt={"Vector"} />
              <img loading="lazy" decoding="async" className="figma-node node-_-_--vector-221-235" title={"Vector (221:235)"} src="/generated-assets/vectors/221_235.png" alt={"Vector"} />
              <img loading="lazy" decoding="async" className="figma-node node-_-_--vector-221-236" title={"Vector (221:236)"} src="/generated-assets/vectors/221_236.png" alt={"Vector"} />
              <img loading="lazy" decoding="async" className="figma-node node-_-_--vector-221-237" title={"Vector (221:237)"} src="/generated-assets/vectors/221_237.png" alt={"Vector"} />
              <img loading="lazy" decoding="async" className="figma-node node-_-_--vector-221-238" title={"Vector (221:238)"} src="/generated-assets/vectors/221_238.png" alt={"Vector"} />
              <img loading="lazy" decoding="async" className="figma-node node-_-_--vector-221-239" title={"Vector (221:239)"} src="/generated-assets/vectors/221_239.png" alt={"Vector"} />
              <img loading="lazy" decoding="async" className="figma-node node-_-_--vector-221-240" title={"Vector (221:240)"} src="/generated-assets/vectors/221_240.png" alt={"Vector"} />
              <img loading="lazy" decoding="async" className="figma-node node-_-_--vector-221-241" title={"Vector (221:241)"} src="/generated-assets/vectors/221_241.png" alt={"Vector"} />
              <img loading="lazy" decoding="async" className="figma-node node-_-_--vector-221-242" title={"Vector (221:242)"} src="/generated-assets/vectors/221_242.png" alt={"Vector"} />
            </div>
            <img loading="lazy" decoding="async" className="figma-node node-group_41---vector-221-243" title={"Vector (221:243)"} src="/generated-assets/vectors/221_243.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-node node-group_41---vector-221-244" title={"Vector (221:244)"} src="/generated-assets/vectors/221_244.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-node node-group_41---vector-221-245" title={"Vector (221:245)"} src="/generated-assets/vectors/221_245.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-node node-group_41---vector-221-246" title={"Vector (221:246)"} src="/generated-assets/vectors/221_246.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-node node-group_41---vector-221-247" title={"Vector (221:247)"} src="/generated-assets/vectors/221_247.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-node node-group_41---vector-221-248" title={"Vector (221:248)"} src="/generated-assets/vectors/221_248.png" alt={"Vector"} />
          </div>
        </div>
      </div>
    </main>
  );
}
