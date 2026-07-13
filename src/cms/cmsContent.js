import { DEFAULT_SERVICE_ACTION_LINK, normalizeActionLink } from "../actionLinks.js";

export const CMS_STORAGE_KEY = "aterra-cms-content-v1";
export const CMS_SCHEMA_VERSION = 2;
export const EQUIPMENT_DISPLAY_MODE_STATIC = "static";
export const EQUIPMENT_DISPLAY_MODE_CAROUSEL = "carousel";
export const CMS_COLLECTION_LIMITS = {
  services: 50,
  vacancies: 100,
  partners: 100,
  teamMembers: 100,
  certificates: 100,
};

export const DEFAULT_CONTACTS = {
  phone: "+79999999999",
  email: "email@mail.ru",
  telegram: "@tg12345",
  address: "ул. Такая-то, д. 12",
  longitude: 72.6,
  latitude: 61.1,
};

const DEFAULT_HOME_SERVICE_IMAGE_SETS = [
  [
    { src: "/generated-assets/optimized/services-equipment-side.webp" },
    { src: "/generated-assets/optimized/shared-equipment-frame.webp" },
    { src: "/generated-assets/optimized/shared-equipment-side.webp" },
  ],
  [
    { src: "/generated-assets/optimized/project-equipment.webp" },
    { src: "/generated-assets/optimized/project-equipment.webp" },
    { src: "/generated-assets/optimized/project-equipment.webp" },
  ],
  [
    { src: "/generated-assets/services-1.png" },
    { src: "/generated-assets/services-2.png" },
    { src: "/generated-assets/services-3.png" },
  ],
];

const DEFAULT_SERVICE_IMAGE_SET = DEFAULT_HOME_SERVICE_IMAGE_SETS[0];

export const DEFAULT_SERVICE_RESULT_IMAGES = [
  "/generated-assets/vectors/340_359.webp",
  "/generated-assets/vectors/340_359.webp",
  "/generated-assets/vectors/340_359.webp",
];

const DEFAULT_PARTNER_PATHS = [
  "/generated-assets/partners/partn1.png",
  "/generated-assets/partners/partn2.png",
  "/generated-assets/partners/partn3.png",
  "/generated-assets/partners/partn4.png",
  "/generated-assets/partners/partn5.png",
  "/generated-assets/partners/partn6.png",
  "/generated-assets/partners/partn7.png",
];

const DEFAULT_PROJECT_IMAGE_SRCS = [
  "/generated-assets/optimized/perspective-project-1.webp",
  "/generated-assets/named/main/Rectangle_121.webp",
  "/generated-assets/named/main/Rectangle_121.webp",
];

let idCounter = 0;

function createId(prefix) {
  idCounter += 1;
  return `${prefix}-${Date.now().toString(36)}-${idCounter.toString(36)}`;
}

function ensureString(value, fallback = "") {
  return typeof value === "string" ? value : fallback;
}

function normalizeImageSource(value) {
  const src = ensureString(value);
  if (!src || src.startsWith("/cms-uploads/")) return src;
  if (src.endsWith("Rectangle_120.webp")) {
    return "/generated-assets/optimized/perspective-project-1.webp";
  }
  if (src.endsWith("photo_2026-04-10_12-04-50-Photoroom_1.png")) {
    return "/generated-assets/optimized/project-equipment.webp";
  }
  if (src.endsWith("Rectangle_127.png")) {
    return "/generated-assets/optimized/contacts-background.webp";
  }
  if (src.endsWith("Rectangle_117.png") || src.endsWith("Rectangle_180.png")) {
    return "/generated-assets/optimized/shared-equipment-frame.webp";
  }
  if (src.endsWith("Rectangle_118.jpg") || src.endsWith("Rectangle_177.jpg")) {
    return "/generated-assets/optimized/shared-equipment-side.webp";
  }
  if (src.includes("/named/equipment") && src.endsWith("photo_2026-04-10_12-04-50_1.webp")) {
    return "/generated-assets/optimized/equipment-hero.webp";
  }
  if (src.includes("/named/services") && src.endsWith("photo_2026-04-10_12-04-50_1.jpg")) {
    return "/generated-assets/optimized/services-hero.webp";
  }
  if (src.includes("/named/services") && src.endsWith("Rectangle_116.jpg")) {
    return "/generated-assets/optimized/services-equipment-side.webp";
  }
  if (src.endsWith("земля-8_1.png")) {
    return "/generated-assets/optimized/earth-mask.webp";
  }
  if (src === "/generated-assets/vectors/1_868.png") {
    return "/generated-assets/optimized/mobile-group-29.webp";
  }
  return src;
}

function formatPersonName({ lastName = "", firstName = "", middleName = "" } = {}) {
  return [lastName, firstName, middleName].map((part) => part.trim()).filter(Boolean).join(" ");
}

function splitPersonName(fullName) {
  const parts = ensureString(fullName).trim().split(/\s+/).filter(Boolean);

  return {
    lastName: parts[0] || "",
    firstName: parts[1] || "",
    middleName: parts.slice(2).join(" "),
  };
}

function ensureNumber(value, fallback) {
  return Number.isFinite(value) ? value : fallback;
}

function createApproachItem(title = "", description = "") {
  return {
    id: createId("approach"),
    title,
    description,
  };
}

function createResultItem(title = "", description = "") {
  return {
    id: createId("result"),
    title,
    description,
  };
}

function getEquipmentImageSrc(image = {}) {
  const directSrc = ensureString(image.src);
  const desktopSrc = ensureString(image.desktopSrc);
  const mobileSrc = ensureString(image.mobileSrc || image.mobile);
  if (directSrc) return normalizeImageSource(directSrc);
  if (desktopSrc === mobileSrc) return normalizeImageSource(desktopSrc);
  if (isCmsUpload(mobileSrc) && !isCmsUpload(desktopSrc)) return mobileSrc;
  if (isCmsUpload(desktopSrc)) return desktopSrc;
  return normalizeImageSource(desktopSrc || mobileSrc);
}

function isCmsUpload(src) {
  return ensureString(src).startsWith("/cms-uploads/");
}

export function getServiceResultImageSrc(service = {}) {
  const resultImage = service?.resultImage || {};
  const legacySrc = ensureString(service?.resultImageSrc);
  const directSrc = ensureString(resultImage.src || legacySrc);
  const desktopSrc = ensureString(resultImage.desktopSrc);
  const mobileSrc = ensureString(resultImage.mobileSrc || resultImage.mobile);

  if (directSrc) return normalizeImageSource(directSrc);
  if (desktopSrc === mobileSrc) return normalizeImageSource(desktopSrc);
  if (isCmsUpload(mobileSrc) && !isCmsUpload(desktopSrc)) return mobileSrc;
  if (isCmsUpload(desktopSrc)) return desktopSrc;
  return normalizeImageSource(desktopSrc || mobileSrc);
}

function normalizeResultImageSrc(service, fallbackSrc = "") {
  const hasConfiguredImage = Object.prototype.hasOwnProperty.call(service || {}, "resultImageSrc")
    || Object.prototype.hasOwnProperty.call(service || {}, "resultImage");
  return hasConfiguredImage ? getServiceResultImageSrc(service) : ensureString(fallbackSrc);
}

function createEquipmentImage(src = "", mobileSrc = "", id = createId("equipment-image")) {
  const unifiedSrc = ensureString(src) || ensureString(mobileSrc);
  return {
    id,
    src: unifiedSrc,
  };
}

function cloneEquipmentImageSet(imageSet, idPrefix = "equipment-image") {
  return imageSet.map((image, index) => (
    createEquipmentImage(getEquipmentImageSrc(image), "", `${idPrefix}-${index + 1}`)
  ));
}

export function createService() {
  return {
    id: createId("service"),
    title: "новая услуга",
    description: "Добавьте описание услуги.",
    goal: "Опишите цель услуги.",
    approach: [
      createApproachItem("Этап 1", "Опишите первый шаг."),
      createApproachItem("Этап 2", "Опишите второй шаг."),
      createApproachItem("Этап 3", "Опишите третий шаг."),
    ],
    results: [
      createResultItem("Результат 1", "Опишите первый результат."),
      createResultItem("Результат 2", "Опишите второй результат."),
      createResultItem("Результат 3", "Опишите третий результат."),
    ],
    resultImageSrc: "",
    toolsDescription: "Добавьте описание инструментов и оборудования.",
    toolsButtonLabel: "Подробнее",
    toolsLink: DEFAULT_SERVICE_ACTION_LINK,
    equipmentDisplayMode: EQUIPMENT_DISPLAY_MODE_CAROUSEL,
    equipmentImages: DEFAULT_SERVICE_IMAGE_SET.map((image) => (
      createEquipmentImage(getEquipmentImageSrc(image))
    )),
  };
}

export function createVacancy() {
  return {
    id: createId("vacancy"),
    title: "новая вакансия",
    requirements: [
      "Требование 1",
      "Требование 2",
      "Требование 3",
    ],
    details: "Добавьте дополнительную информацию о вакансии.",
    applyLabel: "Отправить резюме",
    applyLink: "mailto:email@mail.ru",
  };
}

export function createPartner() {
  return {
    id: createId("partner"),
    name: "Новый партнер",
    imageSrc: "",
    width: 226.8662,
    height: 67.9604,
  };
}

export function createTeamMember() {
  return {
    id: createId("team-member"),
    lastName: "Новый",
    firstName: "сотрудник",
    middleName: "",
    name: "Новый сотрудник",
    role: "Должность",
    photoClass: "",
    photoSrc: "",
  };
}

export function createCertificate() {
  return {
    id: createId("certificate"),
    title: "Новый сертификат",
    className: "figma-node",
    imageSrc: "",
    description: "",
    downloadSrc: "",
  };
}

function createProject(title, summary, story, equipment, imageSrc = "") {
  return {
    id: createId("project"),
    title,
    summary,
    story,
    equipment,
    imageSrc,
  };
}

export const DEFAULT_CMS_CONTENT = {
  schemaVersion: CMS_SCHEMA_VERSION,
  services: [
    {
      id: "service-frac-flowback",
      title: "разрядка скважин после грп",
      description: "Выполняем комплекс работ по контролируемому сбросу давления технологических жидкостей и газов из ствола скважины после проведения ГРП.",
      goal: "Снижение пластового давления",
      approach: [
        createApproachItem("Анализ и планирование", "Изучаем паспорт ГРП, рассчитываем параметры разрядки."),
        createApproachItem("Контролируемое выполнение", "Работы ведутся с применением автоматизированной системы мониторинга расхода и давления в реальном времени."),
        createApproachItem("Приоритет безопасности", "Используем газоанализаторы по периметру и емкости с направленной вытяжкой для 100% контроля среды."),
      ],
      results: [
        createResultItem("Безопасность", "Скважина выведена на безопасный режим работы."),
        createResultItem("Исключение рисков", "Исключены риски для персонала и экологии."),
        createResultItem("Отчет", "Получен документированный отчет для закрытия этапа работ."),
      ],
      resultImageSrc: DEFAULT_SERVICE_RESULT_IMAGES[0],
      toolsDescription: "Работы выполняются с помощью нашего специализированного комплекса для разрядки.",
      toolsButtonLabel: "Подробнее",
      toolsLink: DEFAULT_SERVICE_ACTION_LINK,
      equipmentDisplayMode: EQUIPMENT_DISPLAY_MODE_CAROUSEL,
      equipmentImages: cloneEquipmentImageSet(DEFAULT_HOME_SERVICE_IMAGE_SETS[0], "equipment-frac"),
    },
    {
      id: "service-top-drive",
      title: "работы с применением верхнего силового привода",
      description: "Предоставляем мобильное звено на базе верхнего силового привода и выполняем полный цикл работ по подготовке скважины к боковому стволу или ремонту.",
      goal: "Минимизация риска повреждения обсадной колонны и простоев",
      approach: [
        createApproachItem("Мобильность", "Звено ВСП на бортовой СПТ оперативно прибывает на объект."),
        createApproachItem("Комплексное решение", "От вырезки окна в обсадной колонне до фрезерования и райбирования."),
        createApproachItem("Технология КФРГ", "Для вырезки окна используем клин-фрезу-райбер, который позволяет выполнить операцию за один спуск."),
      ],
      results: [
        createResultItem("Скорость", "Сокращение времени проведения КРС за счет исключения лишних спусков."),
        createResultItem("Точность", "Высокая точность выполнения работ."),
        createResultItem("Минимизация", "Минимизация механического воздействия на эксплуатационную колонну."),
      ],
      resultImageSrc: DEFAULT_SERVICE_RESULT_IMAGES[1],
      toolsDescription: "В работе используется комплекс оборудования ВСП Logan и технология КФРГ.",
      toolsButtonLabel: "Подробнее",
      toolsLink: DEFAULT_SERVICE_ACTION_LINK,
      equipmentDisplayMode: EQUIPMENT_DISPLAY_MODE_STATIC,
      equipmentImages: cloneEquipmentImageSet(DEFAULT_HOME_SERVICE_IMAGE_SETS[1], "equipment-top-drive"),
    },
    {
      id: "service-casing-support",
      title: "инженерное сопровождение спуска обсадных колонн",
      description: "Оказываем полный комплекс услуг по техническому и технологическому сопровождению спуска обсадных колонн, включая инженерную поддержку и уникальное оборудование.",
      goal: "Исключить риск зависания или повреждения обсадной колонны",
      approach: [
        createApproachItem("Укрепление соединений", "Используем моментоповышающие кольца для стандартных муфт, повышая крутящий момент соединений."),
        createApproachItem("Проработка ствола", "Применяем прорабатывающий роторный башмак и калибратор-турбулизатор для прохождения зон обвалов и сужений."),
        createApproachItem("Контроль цементирования", "Устанавливаем обратные клапаны с легкоразбуриваемыми пробками для четкой фиксации окончания продавки."),
      ],
      results: [
        createResultItem("Снижение риска", "Снижение риска аварий при спуске в осложненных условиях."),
        createResultItem("Точность", "Обеспечение проектной глубины установки колонны."),
        createResultItem("Оптимизация", "Повышение качества последующего цементирования."),
      ],
      resultImageSrc: DEFAULT_SERVICE_RESULT_IMAGES[2],
      toolsDescription: "В основе услуги лежит комплекс оборудования для крепления скважин.",
      toolsButtonLabel: "Подробнее",
      toolsLink: DEFAULT_SERVICE_ACTION_LINK,
      equipmentDisplayMode: EQUIPMENT_DISPLAY_MODE_CAROUSEL,
      equipmentImages: cloneEquipmentImageSet(DEFAULT_HOME_SERVICE_IMAGE_SETS[2], "equipment-casing"),
    },
  ],
  vacanciesIntro: "Текст о том, кого мы ищем. Рассказ о преимуществах работы у нас. Информация о требованиях к специалисту.",
  vacancies: [
    {
      id: "vacancy-engineer",
      title: "инженер-технолог",
      requirements: [
        "Опыт сопровождения работ на скважинах.",
        "Понимание процессов ГРП, КРС и заканчивания.",
        "Готовность к командировкам и работе на объекте.",
      ],
      details: "Ищем специалиста, который сможет сопровождать проекты на площадке, готовить отчеты и координировать взаимодействие с заказчиком.",
      applyLabel: "Отправить резюме",
      applyLink: "mailto:email@mail.ru?subject=%D0%98%D0%BD%D0%B6%D0%B5%D0%BD%D0%B5%D1%80-%D1%82%D0%B5%D1%85%D0%BD%D0%BE%D0%BB%D0%BE%D0%B3",
    },
    {
      id: "vacancy-field-specialist",
      title: "полевой специалист",
      requirements: [
        "Опыт работы с технологическим оборудованием.",
        "Соблюдение промышленной безопасности и регламентов.",
        "Умение работать в составе выездной бригады.",
      ],
      details: "Нужен специалист для выполнения полевых операций, контроля оборудования и участия в подготовке площадки к работам.",
      applyLabel: "Отправить резюме",
      applyLink: "mailto:email@mail.ru?subject=%D0%9F%D0%BE%D0%BB%D0%B5%D0%B2%D0%BE%D0%B9%20%D1%81%D0%BF%D0%B5%D1%86%D0%B8%D0%B0%D0%BB%D0%B8%D1%81%D1%82",
    },
  ],
  projects: [
    createProject(
      "Электрическая лаборатория",
      "Описание, подробнее раскрывающее заголовок.",
      "Текст о поставленных задачах проекта, упоминание заказчика, рассказ о перспективах.",
      "Информация об оборудовании, использующемся на проекте, расклад по затраченному времени и стадиях готовности.",
      DEFAULT_PROJECT_IMAGE_SRCS[0],
    ),
    createProject(
      "Проект 2",
      "Описание, подробнее раскрывающее заголовок.",
      "Текст о поставленных задачах проекта, упоминание заказчика, рассказ о перспективах.",
      "Информация об оборудовании, использующемся на проекте, расклад по затраченному времени и стадиях готовности.",
      DEFAULT_PROJECT_IMAGE_SRCS[1],
    ),
    createProject(
      "Проект 3",
      "Описание, подробнее раскрывающее заголовок.",
      "Текст о поставленных задачах проекта, упоминание заказчика, рассказ о перспективах.",
      "Информация об оборудовании, использующемся на проекте, расклад по затраченному времени и стадиях готовности.",
      DEFAULT_PROJECT_IMAGE_SRCS[2],
    ),
  ],
  partners: DEFAULT_PARTNER_PATHS.map((imageSrc, index) => ({
    id: `partner-${index + 1}`,
    name: `Партнер ${index + 1}`,
    imageSrc,
    width: index === 0 ? 335.0004 : 226.8662,
    height: [96.4827, 67.9604, 40.6111, 89.3286, 70.8958, 36.9824, 115.9299][index] ?? 67.9604,
  })),
  teamMembers: [
    { id: "member-1", lastName: "иванов", firstName: "иван", middleName: "", name: "иванов иван", role: "Должность", photoClass: "node-about-rectangle_154-337-190", photoSrc: "/generated-assets/team/member-1.jpg" },
    { id: "member-2", lastName: "петров", firstName: "петр", middleName: "", name: "петров петр", role: "Должность", photoClass: "node-about-rectangle_155-337-191", photoSrc: "" },
    { id: "member-3", lastName: "сидоров", firstName: "сидор", middleName: "", name: "сидоров сидор", role: "Должность", photoClass: "node-about-rectangle_156-337-192", photoSrc: "" },
    { id: "member-4", lastName: "кузнецов", firstName: "кузьма", middleName: "", name: "кузнецов кузьма", role: "Должность", photoClass: "node-about-rectangle_157-337-194", photoSrc: "" },
  ],
  certificates: [
    { id: "certificate-tu-amk", title: "ТУ АМК", className: "figma-node node-about--_-_page_1_1-718-1070", imageSrc: "/generated-assets/certificates/cert-1.png" },
    { id: "certificate-lab-registration", title: "Свидетельство о регистрации электролаборатории", className: "figma-node node-about--_-_-_-_page_1_1-718-1071", imageSrc: "/generated-assets/certificates/cert-2.png" },
    { id: "certificate-3", title: "Сертификат 3", className: "figma-node node-about-rectangle_159-340-257", imageSrc: "/generated-assets/certificates/cert-3.png" },
    { id: "certificate-4", title: "Сертификат 4", className: "figma-node node-about-rectangle_160-340-258", imageSrc: "/generated-assets/certificates/cert-4.png" },
    { id: "certificate-5", title: "Сертификат 5", className: "figma-node node-about-rectangle_161-340-259", imageSrc: "/generated-assets/certificates/cert-5.png" },
    { id: "certificate-6", title: "Сертификат 6", className: "figma-node node-about-rectangle_162-340-260", imageSrc: "/generated-assets/certificates/cert-6.png" },
  ],
  contacts: { ...DEFAULT_CONTACTS },
};

export function getDefaultCmsContent() {
  return JSON.parse(JSON.stringify(DEFAULT_CMS_CONTENT));
}

function normalizeApproachItem(item, index) {
  return {
    id: ensureString(item?.id, createId(`approach-${index + 1}`)),
    title: ensureString(item?.title),
    description: ensureString(item?.description),
  };
}

function normalizeResultItem(item, index) {
  return {
    id: ensureString(item?.id, createId(`result-${index + 1}`)),
    title: ensureString(item?.title),
    description: ensureString(item?.description),
  };
}

function normalizeEquipmentImage(item, index) {
  const fallbackImage = DEFAULT_SERVICE_IMAGE_SET[index % DEFAULT_SERVICE_IMAGE_SET.length];
  const src = item && typeof item === "object"
    ? getEquipmentImageSrc(item)
    : getEquipmentImageSrc(fallbackImage);

  return {
    id: ensureString(item?.id, createId(`equipment-image-${index + 1}`)),
    src,
  };
}

function normalizeEquipmentDisplayMode(service) {
  const mode = ensureString(service?.equipmentDisplayMode);
  if (mode === EQUIPMENT_DISPLAY_MODE_STATIC || mode === EQUIPMENT_DISPLAY_MODE_CAROUSEL) {
    return mode;
  }

  const equipmentImages = Array.isArray(service?.equipmentImages) ? service.equipmentImages : [];
  const hasAdditionalImages = equipmentImages.slice(1).some((image) => (
    ensureString(image?.desktopSrc || image?.mobileSrc || image?.src).trim()
  ));

  if (!hasAdditionalImages || ensureString(service?.id) === "service-top-drive") {
    return EQUIPMENT_DISPLAY_MODE_STATIC;
  }

  return EQUIPMENT_DISPLAY_MODE_CAROUSEL;
}

function normalizeService(service, index = 0) {
  const approach = Array.from({ length: 3 }, (_, index) => {
    const current = Array.isArray(service?.approach) ? service.approach[index] : undefined;
    return normalizeApproachItem(current, index);
  });

  const results = Array.from({ length: 3 }, (_, index) => {
    const current = Array.isArray(service?.results) ? service.results[index] : undefined;
    return normalizeResultItem(current, index);
  });

  const equipmentImages = Array.from({ length: 3 }, (_, index) => {
    const current = Array.isArray(service?.equipmentImages) ? service.equipmentImages[index] : undefined;
    return normalizeEquipmentImage(current, index);
  });

  const resultImageSrc = normalizeResultImageSrc(
    service,
    DEFAULT_SERVICE_RESULT_IMAGES[index % DEFAULT_SERVICE_RESULT_IMAGES.length],
  );

  return {
    id: ensureString(service?.id, createId("service")),
    title: ensureString(service?.title, "новая услуга"),
    description: ensureString(service?.description),
    goal: ensureString(service?.goal),
    approach,
    results,
    resultImageSrc,
    toolsDescription: ensureString(service?.toolsDescription),
    toolsButtonLabel: ensureString(service?.toolsButtonLabel).trim() || "Подробнее",
    toolsLink: normalizeActionLink(service?.toolsLink, DEFAULT_SERVICE_ACTION_LINK),
    equipmentDisplayMode: normalizeEquipmentDisplayMode(service),
    equipmentImages,
  };
}

function normalizeVacancy(vacancy) {
  const requirements = Array.from({ length: 3 }, (_, index) => {
    const current = Array.isArray(vacancy?.requirements) ? vacancy.requirements[index] : "";
    return ensureString(current);
  });

  return {
    id: ensureString(vacancy?.id, createId("vacancy")),
    title: ensureString(vacancy?.title, "новая вакансия"),
    requirements,
    details: ensureString(vacancy?.details),
    applyLabel: ensureString(vacancy?.applyLabel).trim() || "Отправить резюме",
    applyLink: normalizeActionLink(vacancy?.applyLink, "mailto:email@mail.ru"),
  };
}

function normalizeProject(project, fallbackProject) {
  return {
    id: ensureString(project?.id, ensureString(fallbackProject?.id, createId("project"))),
    title: ensureString(project?.title, ensureString(fallbackProject?.title)),
    summary: ensureString(project?.summary, ensureString(fallbackProject?.summary)),
    story: ensureString(project?.story, ensureString(fallbackProject?.story)),
    equipment: ensureString(project?.equipment, ensureString(fallbackProject?.equipment)),
    imageSrc: normalizeImageSource(
      ensureString(project?.imageSrc, ensureString(fallbackProject?.imageSrc)),
    ),
  };
}

function normalizePartner(partner, index) {
  return {
    id: ensureString(partner?.id, createId("partner")),
    name: ensureString(partner?.name, `Партнер ${index + 1}`),
    imageSrc: normalizeImageSource(ensureString(partner?.imageSrc)),
    width: Math.min(5000, Math.max(1, ensureNumber(partner?.width, index === 0 ? 335.0004 : 226.8662))),
    height: Math.min(5000, Math.max(1, ensureNumber(partner?.height, 67.9604))),
  };
}

function normalizeContacts(contacts) {
  const d = DEFAULT_CONTACTS;
  return {
    phone: ensureString(contacts?.phone, d.phone),
    email: ensureString(contacts?.email, d.email),
    telegram: ensureString(contacts?.telegram, d.telegram),
    address: ensureString(contacts?.address, d.address),
    longitude: ensureNumber(contacts?.longitude, d.longitude),
    latitude: ensureNumber(contacts?.latitude, d.latitude),
  };
}

function normalizeTeamMember(member, index) {
  const parsedName = splitPersonName(member?.name);
  const lastName = ensureString(member?.lastName, parsedName.lastName);
  const firstName = ensureString(member?.firstName, parsedName.firstName);
  const middleName = ensureString(member?.middleName, parsedName.middleName);
  const fullName = formatPersonName({ lastName, firstName, middleName });

  return {
    id: ensureString(member?.id, createId("team-member")),
    lastName,
    firstName,
    middleName,
    name: ensureString(fullName, ensureString(member?.name, `Сотрудник ${index + 1}`)),
    role: ensureString(member?.role, "Должность"),
    photoClass: ensureString(member?.photoClass),
    photoSrc: normalizeImageSource(member?.photoSrc),
  };
}

function normalizeCertificate(cert, index) {
  const imageSrc = normalizeImageSource(cert?.imageSrc);
  return {
    id: ensureString(cert?.id, createId("certificate")),
    title: ensureString(cert?.title, `Сертификат ${index + 1}`),
    className: ensureString(cert?.className, "figma-node"),
    imageSrc,
    description: ensureString(cert?.description),
    downloadSrc: normalizeImageSource(cert?.downloadSrc) || imageSrc,
  };
}

export function normalizeCmsContent(content) {
  const defaults = getDefaultCmsContent();
  const sourceServices = Array.isArray(content?.services) ? content.services : defaults.services;
  const services = Array.from({ length: Math.max(3, sourceServices.length) }, (_, index) => (
    normalizeService(sourceServices[index] ?? defaults.services[index % defaults.services.length], index)
  ));

  return {
    schemaVersion: CMS_SCHEMA_VERSION,
    services,
    vacanciesIntro: ensureString(content?.vacanciesIntro, defaults.vacanciesIntro),
    vacancies: Array.isArray(content?.vacancies)
      ? content.vacancies.map(normalizeVacancy)
      : defaults.vacancies.map(normalizeVacancy),
    projects: Array.from({ length: 3 }, (_, index) => {
      const current = Array.isArray(content?.projects) ? content.projects[index] : undefined;
      return normalizeProject(current, defaults.projects[index]);
    }),
    partners: Array.isArray(content?.partners)
      ? content.partners.map(normalizePartner)
      : defaults.partners.map(normalizePartner),
    teamMembers: Array.isArray(content?.teamMembers)
      ? content.teamMembers.map(normalizeTeamMember)
      : defaults.teamMembers.map(normalizeTeamMember),
    certificates: Array.isArray(content?.certificates)
      ? content.certificates.map(normalizeCertificate)
      : defaults.certificates.map(normalizeCertificate),
    contacts: normalizeContacts(content?.contacts),
  };
}
