import { useEffect } from "react";
import { getDefaultCmsContent, getServiceResultImageSrc } from "./cmsContent";
import { useCmsContent } from "./CmsContentContext";
import {
  DEFAULT_SERVICE_ACTION_LINK,
  isExternalActionLink,
  normalizeActionLink,
} from "../actionLinks";

const DESKTOP_SERVICE_BINDINGS = [
  {
    title: ".node-services--_-_-_-296-912",
    description: ".node-services--_-_-_-_-_-_-_-_-_-_-_-_-_-_-_-_-296-913",
    goal: ".node-services--_-_-296-916",
    approachTitles: [
      ".node-services--_-_-296-928",
      ".node-services--_-296-930",
      ".node-services--_-296-932",
    ],
    approachDescriptions: [
      ".node-services--_-_-_-_-_-296-929",
      ".node-services--_-_-_-_-_-_-_-_-_-_-_-_-296-931",
      ".node-services--_-_-_-_-_-_-_-_-_-_100-_-_-296-933",
    ],
    resultTitles: [
      ".node-services-296-941",
      ".node-services--_-296-943",
      ".node-services-296-945",
    ],
    resultDescriptions: [
      ".node-services--_-_-_-_-_-296-942",
      ".node-services--_-_-_-_-_-296-944",
      ".node-services--_-_-_-_-_-_-296-946",
    ],
    toolsDescription: ".node-services--_-_-_-_-_-_-_-_-296-955",
    button: {
      container: ".node-services-frame_35-296-953",
      label: ".node-services-frame_35-296-954",
    },
    imageSelectors: [
      ".node-services-rectangle_116-296-950",
      ".node-services-rectangle_117-296-951",
      ".node-services-rectangle_118-296-952",
    ],
    resultImageDesktopSelectors: [
      ".node-services-subtract-340-359-vec-d",
    ],
    resultImageMobileSelectors: [
      ".node-services-subtract-340-359-vec-m",
    ],
  },
  {
    title: ".node-services--_-_-_-_-_-296-1004",
    description: ".node-services--_-_-_-_-_-_-_-_-_logan_120_-_-_-_-_-_-_-_-_-_-_-_-_-_-296-1007",
    goal: ".node-services--_-_-_-_-_-_-296-1016",
    approachTitles: [
      ".node-services-296-1010",
      ".node-services--_-296-1014",
      ".node-services--_-296-1015",
    ],
    approachDescriptions: [
      ".node-services--_-_-_-_-_-_-_-_-296-1017",
      ".node-services--_-_-_-_-_-_-_-_-_-296-1021",
      ".node-services--_-_-_-_-----_-_-_-_-_-_-_-_-_-_-_-_-_-296-1022",
    ],
    resultTitles: [
      ".node-services-296-1011",
      ".node-services-296-1012",
      ".node-services-296-1013",
    ],
    resultDescriptions: [
      ".node-services-c-_-_-_-_-_-_-_-_-296-1018",
      ".node-services--_-_-_-296-1019",
      ".node-services--_-_-_-_-_-296-1020",
    ],
    toolsDescription: ".node-services--_-_-_-_-_-_logan_-_-_-296-1039",
    button: {
      container: ".node-services-frame_37-296-1037",
      label: ".node-services-frame_37-296-1038",
    },
    imageSelectors: [
      ".node-services-photo_2026-04-10_12-04-50-photoroom_1-669-263",
    ],
    resultImageDesktopSelectors: [
      ".node-services-subtract-669-258-vec-d",
    ],
    resultImageMobileSelectors: [
      ".node-services-subtract-669-258-vec-m",
    ],
  },
  {
    title: ".node-services--_-_-_-_-296-1050",
    description: ".node-services--_-_-_-_-_-_-_-_-_-_-_-_-_-_-_178_-_-_-_-_-_-_-_-296-1053",
    goal: ".node-services--_-_-_-_-_-_-296-1062",
    approachTitles: [
      ".node-services--_-296-1056",
      ".node-services--_-296-1060",
      ".node-services--_-296-1061",
    ],
    approachDescriptions: [
      ".node-services--_-_-_-_-_-_-_-_-_-_-_40_000_-296-1063",
      ".node-services--_-_-_-_-_---_-_-_-_-_-_-_-_-_-296-1067",
      ".node-services--_-_-_-_-_-_-_-_-_-_-296-1068",
    ],
    resultTitles: [
      ".node-services--_-296-1057",
      ".node-services-296-1058",
      ".node-services-296-1059",
    ],
    resultDescriptions: [
      ".node-services--_-_-_-_-_-_-_-296-1064",
      ".node-services--_-_-_-_-296-1065",
      ".node-services--_-_-_-296-1066",
    ],
    toolsDescription: ".node-services--_-_-_-_-_-_-_-_-296-1077",
    button: {
      container: ".node-services-frame_38-296-1075",
      label: ".node-services-frame_38-296-1076",
    },
    imageSelectors: [
      ".node-services-group_22-aef068dd-0a3d-4ffb-b5f8-753652dab43c-photoroom_5-669-452",
      ".node-services-group_20-accdee97-2d0b-402d-8b8a-a52e2f062d76-photoroom_1-669-450",
      ".node-services-group_21-d3560a37-6323-4cbb-b0f3-a6c6ba1ca8f5-photoroom_1-669-454",
    ],
    resultImageDesktopSelectors: [
      ".node-services-subtract-669-442-vec-d",
    ],
    resultImageMobileSelectors: [
      ".node-services-subtract-669-442-vec-m",
    ],
  },
];

const MOBILE_SERVICE_BINDINGS = [
  {
    title: [".node-services-slide2--_-_-_-2-98"],
    description: [".node-services-slide2--_-_-_-_-_-_-_-_-_-_-_-_-_-_-_-_-2-100"],
    goal: [".node-services-slide2--_-_-2-106"],
    approachTitles: [
      [".node-services-slide2--_-_-2-103"],
      [".node-services-slide2--_-2-104"],
      [".node-services-slide2--_-2-105"],
    ],
    approachDescriptions: [
      [".node-services-slide2--_-_-_-_-_-2-107"],
      [".node-services-slide2--_-_-_-_-_-_-_-_-_-_-_-_-2-108"],
      [".node-services-slide2--_-_-_-_-_-_-_-_-_-_100-_-_-2-109"],
    ],
    resultTitles: [
      [".node-services-slide3-2-46"],
      [".node-services-slide3--_-2-47"],
      [".node-services-slide3-2-48"],
    ],
    resultDescriptions: [
      [".node-services-slide3--_-_-_-_-_-2-49"],
      [".node-services-slide3--_-_-_-_-_-2-50"],
      [".node-services-slide3--_-_-_-_-_-_-2-51"],
    ],
    toolsDescription: [".node-services-slide4--_-_-_-_-_-_-_-_-2-153"],
    button: {
      container: ".node-services-slide4-frame_35-2-151",
      label: ".node-slide4-frame_35-2-152",
    },
    imageSelectors: [
      ".node-services-slide4-rectangle_116-2-148",
      ".node-services-slide4-rectangle_117-2-149",
      ".node-services-slide4-rectangle_118-2-150",
    ],
    resultImageMobileSelectors: [
      ".node-slide3-subtract-image_43-2-43",
    ],
  },
  {
    title: [".node-services-slide5--_-_-_-_-_-2-116"],
    description: [".node-services-slide5--_-_-_-_-_-_-_-_-_logan_120_-_-_-_-_-_-_-_-_-_-_-_-_-_-2-118"],
    goal: [".node-services-slide5--_-_-_-_-_-_-2-124"],
    approachTitles: [
      [".node-services-slide5-2-121"],
      [".node-services-slide5--_-2-122"],
      [".node-services-slide5--_-2-123"],
    ],
    approachDescriptions: [
      [".node-services-slide5--_-_-_-_-_-_-_-_-2-125"],
      [".node-services-slide5--_-_-_-_-_-_-_-_-_-2-126"],
      [".node-services-slide5--_-_-_-_-----_-_-_-_-_-_-_-_-_-_-_-_-_-2-127"],
    ],
    resultTitles: [
      [".node-services-slide6-2-32"],
      [".node-services-slide6-2-33"],
      [".node-services-slide6-2-34"],
    ],
    resultDescriptions: [
      [".node-services-slide6-c-_-_-_-_-_-_-_-_-2-35"],
      [".node-services-slide6--_-_-_-2-36"],
      [".node-services-slide6--_-_-_-_-_-2-37"],
    ],
    toolsDescription: [".node-services-slide7--_-_-_-_-_-_logan_-_-_-2-159"],
    button: {
      container: ".node-services-slide7-frame_37-2-157",
      label: ".node-slide7-frame_37-2-158",
    },
    imageSelectors: [
      ".node-services-slide7-photo_2026-04-10_12-04-50-photoroom_1-2-156",
    ],
    resultImageMobileSelectors: [
      ".node-slide6-subtract-image_43-2-29",
    ],
  },
  {
    title: [
      ".node-slide8-group_50--_-_-_-_-2-135",
      ".node-services-slide8--_-_-_-_-2-309",
    ],
    description: [
      ".node-slide8-group_50--_-_-_-_-_-_-_-_-_-_-_-_-_-_-_178_-_-_-_-_-_-_-_-2-137",
      ".node-services-slide8--_-_-_-_-_-_-_-_-_-_-_-_-_-_-_178_-_-_-_-_-_-_-_-2-311",
    ],
    goal: [
      ".node-slide8-group_50--_-_-_-_-_-_-2-143",
      ".node-services-slide8--_-_-_-_-_-_-2-314",
    ],
    approachTitles: [
      [".node-slide8-group_50--_-2-140", ".node-services-slide8--_-2-318"],
      [".node-slide8-group_50--_-2-141", ".node-services-slide8--_-2-319"],
      [".node-slide8-group_50--_-2-142", ".node-services-slide8--_-2-320"],
    ],
    approachDescriptions: [
      [
        ".node-slide8-group_50--_-_-_-_-_-_-_-_-_-_-_40_000_-2-144",
        ".node-services-slide8--_-_-_-_-_-_-_-_-_-_-_40_000_-2-321",
      ],
      [
        ".node-slide8-group_50--_-_-_-_-_---_-_-_-_-_-_-_-_-_-2-145",
        ".node-services-slide8--_-_-_-_-_---_-_-_-_-_-_-_-_-_-2-322",
      ],
      [
        ".node-slide8-group_50--_-_-_-_-_-_-_-_-_-_-2-146",
        ".node-services-slide8--_-_-_-_-_-_-_-_-_-_-2-323",
      ],
    ],
    resultTitles: [
      [".node-services-slide9--_-2-18"],
      [".node-services-slide9-2-19"],
      [".node-services-slide9-2-20"],
    ],
    resultDescriptions: [
      [".node-services-slide9--_-_-_-_-_-_-_-2-21"],
      [".node-services-slide9--_-_-_-_-2-22"],
      [".node-services-slide9--_-_-_-2-23"],
    ],
    toolsDescription: [".node-services-slide10--_-_-_-_-_-_-_-_-2-167"],
    button: {
      container: ".node-services-slide10-frame_38-2-165",
      label: ".node-slide10-frame_38-2-166",
    },
    imageSelectors: [
      ".node-slide10-group_22-aef068dd-0a3d-4ffb-b5f8-753652dab43c-photoroom_5-2-170",
      ".node-slide10-group_20-accdee97-2d0b-402d-8b8a-a52e2f062d76-photoroom_1-2-173",
      ".node-slide10-group_21-d3560a37-6323-4cbb-b0f3-a6c6ba1ca8f5-photoroom_1-2-163",
    ],
    resultImageMobileSelectors: [
      ".node-slide9-subtract-image_43-2-15",
    ],
  },
];

const FOOTER_LIST_SELECTORS = {
  desktop: [
    ".node-services--_-_-_-_-_-_-_-_-_-_-_-_-_-_-674-2229",
  ],
  mobile: [
    ".node-services-slide11--_-_-_-_-_-_-_-_-_-_-_-_-_-_-2-181",
  ],
};

export function getVisibleServices(services) {
  const fallbackServices = getDefaultCmsContent().services;
  return Array.from({ length: 3 }, (_, index) => services[index] ?? fallbackServices[index]);
}

export function getVisibleServicesListText(services) {
  return getVisibleServices(services)
    .map((service) => service?.title?.trim())
    .filter(Boolean)
    .join("\n\n");
}

function setTextOnSelectors(rootElement, selectors, value, nowrap = false) {
  const selectorList = Array.isArray(selectors) ? selectors : [selectors];
  selectorList.forEach((selector) => {
    const element = rootElement.querySelector(selector);
    if (!element) {
      return;
    }

    element.textContent = value ?? "";
    element.setAttribute("title", value ?? "");
    if (nowrap) {
      element.style.whiteSpace = "nowrap";
      element.style.overflowWrap = "";
    } else {
      element.style.whiteSpace = "pre-line";
      element.style.overflowWrap = "anywhere";
    }
  });
}

function getEquipmentImageSrc(image) {
  return image?.src || image?.desktopSrc || image?.mobileSrc || "";
}

function setImageOnSelectors(rootElement, selectors, src) {
  if (!selectors) {
    return;
  }

  const selectorList = Array.isArray(selectors) ? selectors : [selectors];
  selectorList.forEach((selector) => {
    const element = rootElement.querySelector(selector);
    if (!element) {
      return;
    }

    if (element.tagName === "IMG") {
      if (src) {
        element.setAttribute("src", src);
        element.style.visibility = "";
      } else {
        element.removeAttribute("src");
        element.style.visibility = "hidden";
      }
      return;
    }

    element.style.backgroundImage = src ? `url("${src}")` : "none";
  });
}

function bindServiceButton(rootElement, binding, service) {
  const buttonElement = rootElement.querySelector(binding.container);
  if (!buttonElement) {
    return;
  }

  const label = service?.toolsButtonLabel?.trim() || "Подробнее";
  const link = normalizeActionLink(service?.toolsLink, DEFAULT_SERVICE_ACTION_LINK);
  const title = label;

  setTextOnSelectors(rootElement, binding.label, label);
  buttonElement.setAttribute("title", title);
  buttonElement.style.cursor = "pointer";
  buttonElement.setAttribute("role", "link");
  buttonElement.setAttribute("tabindex", "0");
  buttonElement.setAttribute("aria-label", `${title}: ${service?.title || "услуга"}`);

  buttonElement.onclick = () => {
    if (isExternalActionLink(link)) {
      window.open(link, "_blank", "noopener,noreferrer");
      return;
    }

    window.location.href = link;
  };

  buttonElement.onkeydown = (event) => {
    if (event.key !== "Enter" && event.key !== " ") {
      return;
    }

    event.preventDefault();
    buttonElement.click();
  };
}

function bindVariantServices(rootElement, variant, services) {
  const bindings = variant === "mobile" ? MOBILE_SERVICE_BINDINGS : DESKTOP_SERVICE_BINDINGS;

  bindings.forEach((binding, serviceIndex) => {
    const service = services[serviceIndex];
    if (!service) {
      return;
    }

    setTextOnSelectors(rootElement, binding.title, service.title);
    setTextOnSelectors(rootElement, binding.description, service.description);
    setTextOnSelectors(rootElement, binding.goal, service.goal);
    setTextOnSelectors(rootElement, binding.toolsDescription, service.toolsDescription);

    binding.approachTitles.forEach((selectors, approachIndex) => {
      setTextOnSelectors(rootElement, selectors, service.approach?.[approachIndex]?.title || "");
    });

    binding.approachDescriptions.forEach((selectors, approachIndex) => {
      setTextOnSelectors(rootElement, selectors, service.approach?.[approachIndex]?.description || "");
    });

    binding.resultTitles.forEach((selectors, resultIndex) => {
      setTextOnSelectors(rootElement, selectors, service.results?.[resultIndex]?.title || "", true);
    });

    binding.resultDescriptions.forEach((selectors, resultIndex) => {
      setTextOnSelectors(rootElement, selectors, service.results?.[resultIndex]?.description || "");
    });

    binding.imageSelectors?.forEach((selectors, imageIndex) => {
      setImageOnSelectors(rootElement, selectors, getEquipmentImageSrc(service.equipmentImages?.[imageIndex]));
    });

    const resultImageSrc = getServiceResultImageSrc(service);
    setImageOnSelectors(rootElement, binding.resultImageDesktopSelectors, resultImageSrc);
    setImageOnSelectors(rootElement, binding.resultImageMobileSelectors, resultImageSrc);

    bindServiceButton(rootElement, binding.button, service);
  });

  FOOTER_LIST_SELECTORS[variant].forEach((selector) => {
    const element = rootElement.querySelector(selector);
    if (!element) {
      return;
    }

    element.textContent = getVisibleServicesListText(services);
  });
}

export function useHomeServicesBindings(rootRef, variant) {
  const { services, hasPersistedContent } = useCmsContent();

  useEffect(() => {
    const rootElement = rootRef.current;
    if (!rootElement || !hasPersistedContent) {
      return undefined;
    }

    bindVariantServices(rootElement, variant, getVisibleServices(services));

    return () => {
      const bindings = variant === "mobile" ? MOBILE_SERVICE_BINDINGS : DESKTOP_SERVICE_BINDINGS;
      bindings.forEach((binding) => {
        const buttonElement = rootElement.querySelector(binding.button.container);
        if (buttonElement) {
          buttonElement.onclick = null;
        }
      });
    };
  }, [hasPersistedContent, rootRef, services, variant]);
}
