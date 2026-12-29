const API_URL = import.meta.env.VITE_API_URL || "http://localhost:4000";
const REQUEST_TIMEOUT_MS = 12000;

function tokenExpiresAt(token) {
  try {
    const payload = token.split(".")[1];
    const normalized = payload.replace(/-/g, "+").replace(/_/g, "/");
    const decoded = JSON.parse(atob(normalized));
    return Number(decoded.exp) * 1000;
  } catch {
    return 0;
  }
}

export function getSession() {
  try {
    const token = localStorage.getItem("accessToken");
    const user = JSON.parse(localStorage.getItem("user") || "null");
    if (!token || !user || tokenExpiresAt(token) <= Date.now()) {
      clearSession();
      return null;
    }
    return { token, user };
  } catch {
    localStorage.removeItem("accessToken");
    localStorage.removeItem("user");
    return null;
  }
}

export function saveSession(data) {
  localStorage.setItem("accessToken", data.accessToken);
  localStorage.setItem("user", JSON.stringify(data.user));
}

export function clearSession() {
  localStorage.removeItem("accessToken");
  localStorage.removeItem("user");
  localStorage.removeItem("properties");
}

export function dashboardForRole(role) {
  if (role === "tenant") return "/tenant/lease";
  if (role === "owner") return "/owner/overview";
  if (role === "admin") return "/admin/overview";
  return "/";
}

async function request(path, options = {}) {
  const controller = new AbortController();
  const timeout = window.setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
  let response;
  try {
    response = await fetch(`${API_URL}${path}`, {
      ...options,
      signal: controller.signal,
      headers: {
        "Content-Type": "application/json",
        ...options.headers,
      },
    });
  } catch (error) {
    if (error.name === "AbortError") {
      throw new Error("The request took too long. Please try again.", {
        cause: error,
      });
    }
    throw new Error(
      "Unable to reach PROMA. Check your connection and try again.",
      { cause: error },
    );
  } finally {
    window.clearTimeout(timeout);
  }
  const body = await response.json().catch(() => null);
  if (!response.ok) {
    throw new Error(body?.error?.message || "Something went wrong.");
  }
  return body;
}

export function login(email, password, role) {
  return request("/api/auth/login", {
    method: "POST",
    body: JSON.stringify({ email, password, role }),
  }).then((body) => body.data);
}

export function signup({ name, email, password, role }) {
  return request("/api/auth/signup", {
    method: "POST",
    body: JSON.stringify({ name, email, password, role }),
  }).then((body) => body.data);
}

export function createProperty(property) {
  const session = getSession();
  return request("/api/properties", {
    method: "POST",
    headers: { Authorization: `Bearer ${session?.token || ""}` },
    body: JSON.stringify(property),
  }).then((body) => body.data);
}

function authenticatedRequest(path) {
  const session = getSession();
  return request(path, {
    headers: { Authorization: `Bearer ${session?.token || ""}` },
  }).then((body) => body.data);
}

export function getDashboard() {
  return authenticatedRequest("/api/dashboard");
}

export function getAdminOverview() {
  return authenticatedRequest("/api/admin/overview");
}

export function getProperties() {
  return authenticatedRequest("/api/properties");
}

export function getResource(name) {
  return authenticatedRequest(`/api/${name}`);
}

export function createMaintenance(request) {
  const session = getSession();
  return request("/api/maintenance", {
    method: "POST",
    headers: { Authorization: `Bearer ${session?.token || ""}` },
    body: JSON.stringify(request),
  }).then((body) => body.data);
}

export function updateMaintenance(id, status) {
  const session = getSession();
  return request(`/api/maintenance/${id}`, {
    method: "PATCH",
    headers: { Authorization: `Bearer ${session?.token || ""}` },
    body: JSON.stringify({ status }),
  }).then((body) => body.data);
}

export function getProfile() {
  return authenticatedRequest("/api/auth/me");
}

export function updateProfile(profile) {
  const session = getSession();
  return request("/api/auth/me", {
    method: "PUT",
    headers: { Authorization: `Bearer ${session?.token || ""}` },
    body: JSON.stringify(profile),
  }).then((body) => body.data);
}

export function changePassword(currentPassword, newPassword) {
  const session = getSession();
  return request("/api/auth/password/change", {
    method: "POST",
    headers: { Authorization: `Bearer ${session?.token || ""}` },
    body: JSON.stringify({ currentPassword, newPassword }),
  }).then((body) => body.data);
}

export function forgotPassword(email) {
  return request("/api/auth/password/forgot", {
    method: "POST",
    body: JSON.stringify({ email }),
  }).then((body) => body.data);
}

export function resetPassword(token, password) {
  return request("/api/auth/password/reset", {
    method: "POST",
    body: JSON.stringify({ token, password }),
  }).then((body) => body.data);
}

export function deleteProfile() {
  const session = getSession();
  return request("/api/auth/me", {
    method: "DELETE",
    headers: { Authorization: `Bearer ${session?.token || ""}` },
  }).then((body) => body.data);
}
