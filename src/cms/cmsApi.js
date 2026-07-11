const BASE = "/api/cms";
const TOKEN_KEY = "aterra-cms-token";
const REQUEST_TIMEOUT_MS = 12_000;
const UPLOAD_TIMEOUT_MS = 60_000;
export const CMS_UNAUTHORIZED_EVENT = "aterra-cms-unauthorized";

export function getStoredToken() {
  return sessionStorage.getItem(TOKEN_KEY) || "";
}

function setStoredToken(token) {
  if (token) sessionStorage.setItem(TOKEN_KEY, token);
  else sessionStorage.removeItem(TOKEN_KEY);
}

function notifyUnauthorized() {
  setStoredToken("");
  window.dispatchEvent(new CustomEvent(CMS_UNAUTHORIZED_EVENT));
}

async function getErrorBody(res) {
  return res.json().catch(() => ({}));
}

async function fetchWithTimeout(url, options = {}, timeoutMs = REQUEST_TIMEOUT_MS) {
  const controller = new AbortController();
  const timeoutId = window.setTimeout(() => controller.abort(), timeoutMs);
  const externalSignal = options.signal;
  const handleExternalAbort = () => controller.abort();
  externalSignal?.addEventListener("abort", handleExternalAbort, { once: true });

  try {
    return await fetch(url, { ...options, signal: controller.signal });
  } catch (error) {
    if (controller.signal.aborted && !externalSignal?.aborted) {
      throw new Error("Request timed out");
    }
    throw error;
  } finally {
    window.clearTimeout(timeoutId);
    externalSignal?.removeEventListener("abort", handleExternalAbort);
  }
}

async function apiFetch(url, options = {}, timeoutMs = REQUEST_TIMEOUT_MS) {
  const token = getStoredToken();
  const res = await fetchWithTimeout(url, {
    ...options,
    headers: {
      Accept: "application/json",
      ...(options.headers || {}),
      ...(token ? { "x-cms-token": token } : {}),
    },
  }, timeoutMs);
  return res;
}

export async function apiLogin(password) {
  const res = await fetchWithTimeout(`${BASE}/login`, {
    method: "POST",
    headers: { Accept: "application/json", "Content-Type": "application/json" },
    body: JSON.stringify({ password }),
  });
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.error || "Login failed");
  }
  const { token } = await res.json();
  setStoredToken(token);
  return token;
}

export async function apiLogout() {
  await apiFetch(`${BASE}/logout`, { method: "POST" }).catch(() => {});
  setStoredToken("");
}

export async function apiCheckSession() {
  if (!getStoredToken()) return false;
  const res = await apiFetch(`${BASE}/session`);
  if (res.status === 401) {
    notifyUnauthorized();
    return false;
  }
  if (!res.ok) throw new Error("Session check failed");
  return true;
}

export async function apiLoadContent({ signal } = {}) {
  const res = await apiFetch(`${BASE}/content`, { signal });
  if (res.status === 401) return { unauthorized: true };
  if (!res.ok) return { error: true };
  const data = await res.json();
  return { data, revision: res.headers.get("etag") || "" };
}

export async function apiSaveContent(content, revision = "") {
  const res = await apiFetch(`${BASE}/content`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      ...(revision ? { "If-Match": revision } : {}),
    },
    body: JSON.stringify(content),
  });
  if (res.status === 401) {
    notifyUnauthorized();
    return { unauthorized: true };
  }
  if (res.status === 409) {
    return { conflict: true, error: "Контент был изменен в другой вкладке. Перезагрузите CMS." };
  }
  if (res.status === 428) {
    return { error: "Не удалось определить версию контента. Перезагрузите CMS." };
  }
  if (!res.ok) {
    const body = await getErrorBody(res);
    return { error: body.error || "Save failed" };
  }
  return { ok: true, revision: res.headers.get("etag") || "" };
}

export async function apiUploadImage(file) {
  const formData = new FormData();
  formData.append("file", file);
  const res = await apiFetch(`${BASE}/upload`, { method: "POST", body: formData }, UPLOAD_TIMEOUT_MS);
  if (res.status === 401) {
    notifyUnauthorized();
    throw new Error("Сессия истекла");
  }
  if (!res.ok) {
    const body = await getErrorBody(res);
    throw new Error(body.error || "Upload failed");
  }
  const { src } = await res.json();
  return src;
}

export async function apiDeleteImage(src) {
  const res = await apiFetch(`${BASE}/upload`, {
    method: "DELETE",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ src }),
  });
  if (res.status === 401) {
    notifyUnauthorized();
    throw new Error("Сессия истекла");
  }
  if (!res.ok) {
    const body = await getErrorBody(res);
    throw new Error(body.error || "Delete failed");
  }
  return true;
}
