function pickText(value, fallback = "") {
  return typeof value === "string" && value.trim().length > 0 ? value : fallback;
}

function wrapIndex(index, length) {
  if (length <= 0) {
    return 0;
  }

  return ((index % length) + length) % length;
}

export function formatContactsText(contacts = {}) {
  return [contacts.phone, contacts.email, contacts.telegram, contacts.address]
    .filter((value) => typeof value === "string" && value.trim())
    .join("\n\n");
}

export function buildPerspectiveProjects(projects, fallbackProjects) {
  return fallbackProjects.map((fallbackProject, index) => {
    const project = projects[index] ?? {};
    const nextTitle = typeof project.title === "string" ? project.title : fallbackProject.heading.text;
    const nextLines = [
      typeof project.summary === "string" ? project.summary : fallbackProject.descriptionLines[0]?.text,
      typeof project.story === "string" ? project.story : fallbackProject.descriptionLines[1]?.text,
      typeof project.equipment === "string" ? project.equipment : fallbackProject.descriptionLines[2]?.text,
    ];

    return {
      ...fallbackProject,
      wrapperTitle: nextTitle,
      photoStyle: {
        ...(fallbackProject.photoStyle || {}),
        backgroundImage: project.imageSrc ? `url("${project.imageSrc}")` : "none",
      },
      heading: {
        ...fallbackProject.heading,
        text: nextTitle,
        title: nextTitle,
      },
      descriptionLines: fallbackProject.descriptionLines.map((line, lineIndex) => ({
        ...line,
        text: nextLines[lineIndex] ?? line.text,
        title: nextLines[lineIndex] ?? line.text,
      })),
    };
  });
}

export function buildPartnerLogos(partners, fallbackLogos) {
  if (!Array.isArray(partners) || partners.length === 0) {
    return { logos: [], stripWidth: 0 };
  }

  const presets = fallbackLogos.length > 0
    ? fallbackLogos
    : [{ width: 226.8662, height: 67.9604, top: 20, alt: "Партнер", src: "" }];

  const gap = 48;
  let currentLeft = 0;

  const logos = partners.filter((partner) => (
    typeof partner?.imageSrc === "string" && partner.imageSrc.trim()
  )).map((partner, index) => {
    const preset = presets[index % presets.length];
    const width = Number.isFinite(partner.width) ? partner.width : preset.width;
    const height = Number.isFinite(partner.height) ? partner.height : preset.height;
    const logo = {
      src: partner.imageSrc.trim(),
      alt: pickText(partner.name, preset.alt),
      title: pickText(partner.name, preset.alt),
      left: currentLeft,
      top: preset.top,
      width,
      height,
    };

    currentLeft += width + gap;
    return logo;
  });

  return {
    logos,
    stripWidth: Math.max(currentLeft - gap + 120, 0),
  };
}

export function getActiveVacancy(vacancies, activeIndex) {
  if (!Array.isArray(vacancies) || vacancies.length === 0) {
    return {
      vacancy: null,
      vacancyIndex: 0,
      requirements: ["", "", ""],
      hasMultiple: false,
    };
  }

  const vacancyIndex = wrapIndex(activeIndex, vacancies.length);
  const vacancy = vacancies[vacancyIndex];
  const requirements = Array.from({ length: 3 }, (_, index) => pickText(vacancy.requirements?.[index]));

  return {
    vacancy: {
      ...vacancy,
      title: pickText(vacancy.title, "Название должности"),
      details: pickText(vacancy.details),
      applyLabel: pickText(vacancy.applyLabel, "Отправить резюме"),
      applyLink: pickText(vacancy.applyLink, "mailto:email@mail.ru"),
    },
    vacancyIndex,
    requirements,
    hasMultiple: vacancies.length > 1,
  };
}
