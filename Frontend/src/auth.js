const API_URL = import.meta.env.VITE_API_URL || "http://localhost:4000";

export function getSession() {
  try {
    const token = localStorage.getItem("accessToken");
    const user = JSON.parse(localStorage.getItem("user") || "null");
    return token && user ? { token, user } : null;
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
  localStorage.removeItem("demoMode");
}

export function dashboardForRole(role) {
  if (role === "tenant") return "/tenant";
  if (role === "vendor") return "/vendor";
  return "/app/overview";
}

async function request(path, options = {}) {
  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
  });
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
