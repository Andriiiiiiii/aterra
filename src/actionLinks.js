export const DEFAULT_SERVICE_ACTION_LINK = "#equipment";

const SAFE_ACTION_LINK_PATTERN = /^(?:#|\/(?!\/)|https?:\/\/|\/\/|mailto:|tel:)/i;

/**
 * Keeps CMS-controlled links useful without allowing executable URL schemes.
 * Empty service links intentionally fall back to the equipment page.
 */
export function normalizeActionLink(value, fallback = "") {
  const normalizedFallback = typeof fallback === "string" ? fallback.trim() : "";
  const candidate = typeof value === "string" && value.trim() ? value.trim() : normalizedFallback;

  if (!candidate || !SAFE_ACTION_LINK_PATTERN.test(candidate)) {
    return normalizedFallback && SAFE_ACTION_LINK_PATTERN.test(normalizedFallback)
      ? normalizedFallback
      : "";
  }

  return candidate;
}

export function isExternalActionLink(value) {
  return /^(?:https?:)?\/\//i.test(value || "");
}

export function openActionLink(value, fallback = "") {
  const link = normalizeActionLink(value, fallback);
  if (!link || typeof window === "undefined") {
    return false;
  }

  if (isExternalActionLink(link)) {
    window.open(link, "_blank", "noopener,noreferrer");
  } else {
    window.location.href = link;
  }

  return true;
}
