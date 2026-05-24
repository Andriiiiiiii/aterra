const BASE = "/api/cms";
const TOKEN_KEY = "aterra-cms-token";

export function getStoredToken() {
  return sessionStorage.getItem(TOKEN_KEY) || "";
}

function setStoredToken(token) {
  if (token) sessionStorage.setItem(TOKEN_KEY, token);
  else sessionStorage.removeItem(TOKEN_KEY);
}

async function getErrorBody(res) {
  return res.json().catch(() => ({}));
}

async function apiFetch(url, options = {}) {
  const token = getStoredToken();
  const res = await fetch(url, {
    ...options,
    headers: {
      ...(options.headers || {}),
      ...(token ? { "x-cms-token": token } : {}),
    },
  });
  return res;
}

export async function apiLogin(password) {
  const res = await fetch(`${BASE}/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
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

export async function apiLoadContent() {
  const res = await apiFetch(`${BASE}/content`);
  if (res.status === 401) return { unauthorized: true };
  if (!res.ok) return { error: true };
  const data = await res.json();
  return { data };
}

export async function apiSaveContent(content) {
  const res = await apiFetch(`${BASE}/content`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(content),
  });
  if (res.status === 401) return { unauthorized: true };
  if (!res.ok) {
    const body = await getErrorBody(res);
    return { error: body.error || "Save failed" };
  }
  return { ok: true };
}

export async function apiUploadImage(file) {
  const formData = new FormData();
  formData.append("file", file);
  const res = await apiFetch(`${BASE}/upload`, { method: "POST", body: formData });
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
  if (!res.ok) {
    const body = await getErrorBody(res);
    throw new Error(body.error || "Delete failed");
  }
  return true;
}
