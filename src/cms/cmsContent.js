export const CMS_STORAGE_KEY = "aterra-cms-content-v1";
export const EQUIPMENT_DISPLAY_MODE_STATIC = "static";
export const EQUIPMENT_DISPLAY_MODE_CAROUSEL = "carousel";

export const DEFAULT_CONTACTS = {
  phone: "+79999999999",
  email: "email@mail.ru",
  telegram: "@tg12345",
  address: "ул. Такая-то, д. 12",
};

const DEFAULT_HOME_SERVICE_IMAGE_SETS = [
  [
    {
      desktopSrc: "/generated-assets/named/services/Rectangle_116.jpg",
      mobileSrc: "/generated-assets/named/services_v2_mobile/slide4/Rectangle_116.jpg",
    },
    {
      desktopSrc: "/generated-assets/named/services/Rectangle_117.png",
      mobileSrc: "/generated-assets/named/services_v2_mobile/slide4/Rectangle_117.png",
    },
    {
      desktopSrc: "/generated-assets/named/services/Rectangle_118.jpg",
      mobileSrc: "/generated-assets/named/services_v2_mobile/slide4/Rectangle_118.jpg",
    },
  ],
  [
    {
      desktopSrc: "/generated-assets/named/services/photo_2026-04-10_12-04-50-Photoroom_1.png",
      mobileSrc: "/generated-assets/named/services_v2_mobile/slide7/photo_2026-04-10_12-04-50-Photoroom_1.png",
    },
    {
      desktopSrc: "/generated-assets/named/services/photo_2026-04-10_12-04-50-Photoroom_1.png",
      mobileSrc: "/generated-assets/named/services_v2_mobile/slide7/photo_2026-04-10_12-04-50-Photoroom_1.png",
    },
    {
      desktopSrc: "/generated-assets/named/services/photo_2026-04-10_12-04-50-Photoroom_1.png",
      mobileSrc: "/generated-assets/named/services_v2_mobile/slide7/photo_2026-04-10_12-04-50-Photoroom_1.png",
    },
  ],
  [
    {
      desktopSrc: "/generated-assets/services-1.png",
      mobileSrc: "/generated-assets/services-1.png",
    },
    {
      desktopSrc: "/generated-assets/services-2.png",
      mobileSrc: "/generated-assets/services-2.png",
    },
    {
      desktopSrc: "/generated-assets/services-3.png",
      mobileSrc: "/generated-assets/services-3.png",
    },
  ],
];

const DEFAULT_SERVICE_IMAGE_SET = DEFAULT_HOME_SERVICE_IMAGE_SETS[0];

export const DEFAULT_SERVICE_RESULT_IMAGE_SETS = [
  {
    desktopSrc: "/generated-assets/vectors/340_359.webp",
    mobileSrc: "/generated-assets/vectors/681_2388.webp",
  },
  {
    desktopSrc: "/generated-assets/vectors/340_359.webp",
    mobileSrc: "/generated-assets/named/services_v2_mobile/slide6/Subtract.webp",
  },
  {
    desktopSrc: "/generated-assets/vectors/340_359.webp",
    mobileSrc: "/generated-assets/named/services_v2_mobile/slide9/Subtract.webp",
  },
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

let idCounter = 0;

function createId(prefix) {
  idCounter += 1;
  return `${prefix}-${Date.now().toString(36)}-${idCounter.toString(36)}`;
}

function ensureString(value, fallback = "") {
  return typeof value === "string" ? value : fallback;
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
  return ensureString(image.src || image.desktopSrc || image.mobileSrc);
}

export function getServiceResultImageSet(service = {}, variant = "desktop") {
  const resultImage = service?.resultImage || {};
  const legacySrc = ensureString(service?.resultImageSrc);
  const desktopSrc = ensureString(resultImage.desktopSrc || resultImage.src || legacySrc);
  const mobileSrc = ensureString(resultImage.mobileSrc || resultImage.src || legacySrc);

  return variant === "mobile" ? mobileSrc : desktopSrc;
}

function createResultImage(desktopSrc = "", mobileSrc = "") {
  const normalizedDesktopSrc = ensureString(desktopSrc);
  const normalizedMobileSrc = ensureString(mobileSrc);

  return {
    desktopSrc: normalizedDesktopSrc,
    mobileSrc: normalizedMobileSrc,
  };
}

function normalizeResultImage(resultImage, legacySrc = "", fallback = {}) {
  const legacyImageSrc = ensureString(legacySrc);
  const fallbackDesktopSrc = ensureString(fallback.desktopSrc);
  const fallbackMobileSrc = ensureString(fallback.mobileSrc);
  const desktopSrc = ensureString(resultImage?.desktopSrc || resultImage?.src || legacyImageSrc || fallbackDesktopSrc);
  const mobileSrc = ensureString(resultImage?.mobileSrc || resultImage?.mobile || fallbackMobileSrc || legacyImageSrc);

  return createResultImage(desktopSrc, mobileSrc);
}

function createEquipmentImage(src = "", mobileSrc = "", id = createId("equipment-image")) {
  const unifiedSrc = ensureString(src) || ensureString(mobileSrc);
  return {
    id,
    src: unifiedSrc,
    desktopSrc: unifiedSrc,
    mobileSrc: unifiedSrc,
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
    resultImage: createResultImage(),
    resultImageSrc: "",
    toolsDescription: "Добавьте описание инструментов и оборудования.",
    toolsButtonLabel: "Подробнее",
    toolsLink: "",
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
  };
}

function createProject(title, summary, story, equipment) {
  return {
    id: createId("project"),
    title,
    summary,
    story,
    equipment,
  };
}

export const DEFAULT_CMS_CONTENT = {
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
      resultImage: createResultImage(
        DEFAULT_SERVICE_RESULT_IMAGE_SETS[0].desktopSrc,
        DEFAULT_SERVICE_RESULT_IMAGE_SETS[0].mobileSrc,
      ),
      toolsDescription: "Работы выполняются с помощью нашего специализированного комплекса для разрядки.",
      toolsButtonLabel: "Подробнее",
      toolsLink: "",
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
      resultImage: createResultImage(
        DEFAULT_SERVICE_RESULT_IMAGE_SETS[1].desktopSrc,
        DEFAULT_SERVICE_RESULT_IMAGE_SETS[1].mobileSrc,
      ),
      toolsDescription: "В работе используется комплекс оборудования ВСП Logan и технология КФРГ.",
      toolsButtonLabel: "Подробнее",
      toolsLink: "",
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
      resultImage: createResultImage(
        DEFAULT_SERVICE_RESULT_IMAGE_SETS[2].desktopSrc,
        DEFAULT_SERVICE_RESULT_IMAGE_SETS[2].mobileSrc,
      ),
      toolsDescription: "В основе услуги лежит комплекс оборудования для крепления скважин.",
      toolsButtonLabel: "Подробнее",
      toolsLink: "",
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
    ),
    createProject(
      "Проект 2",
      "Описание, подробнее раскрывающее заголовок.",
      "Текст о поставленных задачах проекта, упоминание заказчика, рассказ о перспективах.",
      "Информация об оборудовании, использующемся на проекте, расклад по затраченному времени и стадиях готовности.",
    ),
    createProject(
      "Проект 3",
      "Описание, подробнее раскрывающее заголовок.",
      "Текст о поставленных задачах проекта, упоминание заказчика, рассказ о перспективах.",
      "Информация об оборудовании, использующемся на проекте, расклад по затраченному времени и стадиях готовности.",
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
  const src = getEquipmentImageSrc(item) || getEquipmentImageSrc(fallbackImage);

  return {
    id: ensureString(item?.id, createId(`equipment-image-${index + 1}`)),
    src,
    desktopSrc: src,
    mobileSrc: src,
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

  const resultImage = normalizeResultImage(
    service?.resultImage,
    service?.resultImageSrc,
    DEFAULT_SERVICE_RESULT_IMAGE_SETS[index % DEFAULT_SERVICE_RESULT_IMAGE_SETS.length],
  );

  return {
    id: ensureString(service?.id, createId("service")),
    title: ensureString(service?.title, "новая услуга"),
    description: ensureString(service?.description),
    goal: ensureString(service?.goal),
    approach,
    results,
    resultImage,
    resultImageSrc: resultImage.desktopSrc,
    toolsDescription: ensureString(service?.toolsDescription),
    toolsButtonLabel: ensureString(service?.toolsButtonLabel, "Подробнее"),
    toolsLink: ensureString(service?.toolsLink),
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
    applyLabel: ensureString(vacancy?.applyLabel, "Отправить резюме"),
    applyLink: ensureString(vacancy?.applyLink, "mailto:email@mail.ru"),
  };
}

function normalizeProject(project, fallbackProject) {
  return {
    id: ensureString(project?.id, ensureString(fallbackProject?.id, createId("project"))),
    title: ensureString(project?.title, ensureString(fallbackProject?.title)),
    summary: ensureString(project?.summary, ensureString(fallbackProject?.summary)),
    story: ensureString(project?.story, ensureString(fallbackProject?.story)),
    equipment: ensureString(project?.equipment, ensureString(fallbackProject?.equipment)),
  };
}

function normalizePartner(partner, index) {
  return {
    id: ensureString(partner?.id, createId("partner")),
    name: ensureString(partner?.name, `Партнер ${index + 1}`),
    imageSrc: ensureString(partner?.imageSrc, DEFAULT_PARTNER_PATHS[index % DEFAULT_PARTNER_PATHS.length]),
    width: ensureNumber(partner?.width, index === 0 ? 335.0004 : 226.8662),
    height: ensureNumber(partner?.height, 67.9604),
  };
}

function normalizeContacts(contacts) {
  const d = DEFAULT_CONTACTS;
  return {
    phone: ensureString(contacts?.phone, d.phone),
    email: ensureString(contacts?.email, d.email),
    telegram: ensureString(contacts?.telegram, d.telegram),
    address: ensureString(contacts?.address, d.address),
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
    photoSrc: ensureString(member?.photoSrc),
  };
}

function normalizeCertificate(cert, index) {
  return {
    id: ensureString(cert?.id, createId("certificate")),
    title: ensureString(cert?.title, `Сертификат ${index + 1}`),
    className: ensureString(cert?.className, "figma-node"),
    imageSrc: ensureString(cert?.imageSrc),
  };
}

export function normalizeCmsContent(content) {
  const defaults = getDefaultCmsContent();

  return {
    services: Array.isArray(content?.services)
      ? content.services.map(normalizeService)
      : defaults.services.map(normalizeService),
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
