const CMS_SCHEMA_VERSION = 2;

const COLLECTION_LIMITS = {
  services: 50,
  vacancies: 100,
  projects: 3,
  partners: 100,
  teamMembers: 100,
  certificates: 100,
};

const SAFE_ACTION_LINK = /^(?:#|\/(?!\/)|https?:\/\/|\/\/|mailto:|tel:)/i;
const SAFE_IMAGE_SOURCE = /^\/(?:generated-assets|cms-uploads)\/[A-Za-z0-9._~!$&'()+,;=:@%/-]+$/;

function isObject(value) {
  return Boolean(value) && typeof value === "object" && !Array.isArray(value);
}

function validateString(value, path, { allowEmpty = true, max = 10_000 } = {}) {
  if (typeof value !== "string") return `${path} must be a string`;
  if (!allowEmpty && !value.trim()) return `${path} must not be empty`;
  if (value.length > max) return `${path} is too long`;
  return "";
}

function validateId(value, path) {
  return validateString(value, path, { allowEmpty: false, max: 200 });
}

function validateImageSource(value, path, { allowEmpty = true } = {}) {
  const stringError = validateString(value, path, { allowEmpty, max: 2_000 });
  if (stringError) return stringError;
  if (!value) return "";
  if (value.split("/").includes("..")) return `${path} must not contain path traversal`;
  return SAFE_IMAGE_SOURCE.test(value) ? "" : `${path} must be a local CMS image path`;
}

function validateActionLink(value, path) {
  const stringError = validateString(value, path, { max: 2_000 });
  if (stringError || !value) return stringError;
  return SAFE_ACTION_LINK.test(value) ? "" : `${path} contains an unsafe URL scheme`;
}

function validateCollection(content, key, { min = 0, exact } = {}) {
  const collection = content[key];
  if (!Array.isArray(collection)) return `${key} must be an array`;
  if (exact !== undefined && collection.length !== exact) return `${key} must contain exactly ${exact} items`;
  if (collection.length < min) return `${key} must contain at least ${min} items`;
  if (collection.length > COLLECTION_LIMITS[key]) return `${key} exceeds the ${COLLECTION_LIMITS[key]} item limit`;

  const ids = new Set();
  for (let index = 0; index < collection.length; index += 1) {
    const item = collection[index];
    if (!isObject(item)) return `${key}[${index}] must be an object`;
    const idError = validateId(item.id, `${key}[${index}].id`);
    if (idError) return idError;
    if (ids.has(item.id)) return `${key} contains duplicate id ${item.id}`;
    ids.add(item.id);
  }
  return "";
}

function validateTripleObjects(value, path) {
  if (!Array.isArray(value) || value.length !== 3) return `${path} must contain exactly 3 items`;
  for (let index = 0; index < value.length; index += 1) {
    const item = value[index];
    if (!isObject(item)) return `${path}[${index}] must be an object`;
    const errors = [
      validateId(item.id, `${path}[${index}].id`),
      validateString(item.title, `${path}[${index}].title`, { max: 500 }),
      validateString(item.description, `${path}[${index}].description`),
    ];
    const error = errors.find(Boolean);
    if (error) return error;
  }
  return "";
}

function validateServices(services) {
  for (let index = 0; index < services.length; index += 1) {
    const service = services[index];
    const fieldsError = [
      validateString(service.title, `services[${index}].title`, { allowEmpty: false, max: 500 }),
      validateString(service.description, `services[${index}].description`),
      validateString(service.goal, `services[${index}].goal`, { max: 1_000 }),
      validateTripleObjects(service.approach, `services[${index}].approach`),
      validateTripleObjects(service.results, `services[${index}].results`),
      validateImageSource(service.resultImageSrc, `services[${index}].resultImageSrc`),
      validateString(service.toolsDescription, `services[${index}].toolsDescription`),
      validateString(service.toolsButtonLabel, `services[${index}].toolsButtonLabel`, { allowEmpty: false, max: 100 }),
      validateActionLink(service.toolsLink, `services[${index}].toolsLink`),
    ].find(Boolean);
    if (fieldsError) return fieldsError;

    if (!["static", "carousel"].includes(service.equipmentDisplayMode)) {
      return `services[${index}].equipmentDisplayMode is invalid`;
    }
    if (!Array.isArray(service.equipmentImages) || service.equipmentImages.length !== 3) {
      return `services[${index}].equipmentImages must contain exactly 3 items`;
    }
    for (let imageIndex = 0; imageIndex < 3; imageIndex += 1) {
      const image = service.equipmentImages[imageIndex];
      if (!isObject(image)) return `services[${index}].equipmentImages[${imageIndex}] must be an object`;
      const error = validateId(image.id, `services[${index}].equipmentImages[${imageIndex}].id`)
        || validateImageSource(image.src, `services[${index}].equipmentImages[${imageIndex}].src`);
      if (error) return error;
    }
  }
  return "";
}

function validateVacancies(content) {
  const introError = validateString(content.vacanciesIntro, "vacanciesIntro");
  if (introError) return introError;
  for (let index = 0; index < content.vacancies.length; index += 1) {
    const vacancy = content.vacancies[index];
    const error = [
      validateString(vacancy.title, `vacancies[${index}].title`, { allowEmpty: false, max: 500 }),
      validateString(vacancy.details, `vacancies[${index}].details`),
      validateString(vacancy.applyLabel, `vacancies[${index}].applyLabel`, { allowEmpty: false, max: 100 }),
      validateActionLink(vacancy.applyLink, `vacancies[${index}].applyLink`),
    ].find(Boolean);
    if (error) return error;
    if (!Array.isArray(vacancy.requirements) || vacancy.requirements.length !== 3) {
      return `vacancies[${index}].requirements must contain exactly 3 items`;
    }
    for (let requirementIndex = 0; requirementIndex < 3; requirementIndex += 1) {
      const requirementError = validateString(
        vacancy.requirements[requirementIndex],
        `vacancies[${index}].requirements[${requirementIndex}]`,
      );
      if (requirementError) return requirementError;
    }
  }
  return "";
}

function validateProjects(projects) {
  for (let index = 0; index < projects.length; index += 1) {
    const project = projects[index];
    const error = [
      validateString(project.title, `projects[${index}].title`, { allowEmpty: false, max: 500 }),
      validateString(project.summary, `projects[${index}].summary`),
      validateString(project.story, `projects[${index}].story`),
      validateString(project.equipment, `projects[${index}].equipment`),
      validateImageSource(project.imageSrc, `projects[${index}].imageSrc`),
    ].find(Boolean);
    if (error) return error;
  }
  return "";
}

function validatePartners(partners) {
  for (let index = 0; index < partners.length; index += 1) {
    const partner = partners[index];
    const error = validateString(partner.name, `partners[${index}].name`, { allowEmpty: false, max: 500 })
      || validateImageSource(partner.imageSrc, `partners[${index}].imageSrc`);
    if (error) return error;
    for (const dimension of ["width", "height"]) {
      const value = partner[dimension];
      if (!Number.isFinite(value) || value < 1 || value > 5_000) {
        return `partners[${index}].${dimension} must be between 1 and 5000`;
      }
    }
  }
  return "";
}

function validateTeam(teamMembers) {
  for (let index = 0; index < teamMembers.length; index += 1) {
    const member = teamMembers[index];
    const error = ["lastName", "firstName", "middleName", "name", "role", "photoClass"]
      .map((field) => validateString(member[field], `teamMembers[${index}].${field}`, { max: field === "photoClass" ? 500 : 1_000 }))
      .find(Boolean)
      || validateImageSource(member.photoSrc, `teamMembers[${index}].photoSrc`);
    if (error) return error;
  }
  return "";
}

function validateCertificates(certificates) {
  for (let index = 0; index < certificates.length; index += 1) {
    const certificate = certificates[index];
    const error = [
      validateString(certificate.title, `certificates[${index}].title`, { allowEmpty: false, max: 500 }),
      validateString(certificate.className, `certificates[${index}].className`, { max: 500 }),
      validateString(certificate.description ?? "", `certificates[${index}].description`),
      validateImageSource(certificate.imageSrc, `certificates[${index}].imageSrc`),
      validateImageSource(certificate.downloadSrc ?? "", `certificates[${index}].downloadSrc`),
    ].find(Boolean);
    if (error) return error;
  }
  return "";
}

function validateContacts(contacts) {
  if (!isObject(contacts)) return "contacts must be an object";
  const error = ["phone", "email", "telegram", "address"]
    .map((field) => validateString(contacts[field], `contacts.${field}`, { max: 1_000 }))
    .find(Boolean);
  if (error) return error;

  const coordinates = [
    ["longitude", -180, 180],
    ["latitude", -90, 90],
  ];
  for (const [field, min, max] of coordinates) {
    if (contacts[field] === undefined) continue;
    if (!Number.isFinite(contacts[field]) || contacts[field] < min || contacts[field] > max) {
      return `contacts.${field} must be between ${min} and ${max}`;
    }
  }
  return "";
}

function validateContent(content) {
  if (!isObject(content)) return "Content must be a JSON object";
  if (content.schemaVersion !== CMS_SCHEMA_VERSION) {
    return `schemaVersion must be ${CMS_SCHEMA_VERSION}`;
  }
  const allowedKeys = new Set([
    "schemaVersion",
    "services",
    "vacanciesIntro",
    "vacancies",
    "projects",
    "partners",
    "teamMembers",
    "certificates",
    "contacts",
  ]);
  const unexpectedKey = Object.keys(content).find((key) => !allowedKeys.has(key));
  if (unexpectedKey) return `Unexpected top-level field: ${unexpectedKey}`;

  const collectionErrors = [
    validateCollection(content, "services", { min: 3 }),
    validateCollection(content, "vacancies"),
    validateCollection(content, "projects", { exact: 3 }),
    validateCollection(content, "partners"),
    validateCollection(content, "teamMembers"),
    validateCollection(content, "certificates"),
  ];
  const collectionError = collectionErrors.find(Boolean);
  if (collectionError) return collectionError;

  return validateServices(content.services)
    || validateVacancies(content)
    || validateProjects(content.projects)
    || validatePartners(content.partners)
    || validateTeam(content.teamMembers)
    || validateCertificates(content.certificates)
    || validateContacts(content.contacts);
}

module.exports = {
  CMS_SCHEMA_VERSION,
  validateContent,
};
