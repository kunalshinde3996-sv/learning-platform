function decodeToken(token) {
  try {
    const payload = token.split(".")[1];
    return JSON.parse(atob(payload.replace(/-/g, "+").replace(/_/g, "/")));
  } catch (error) {
    console.error("Failed to decode token:", error);
    return null;
  }
}

export function getToken() {
  return localStorage.getItem("token");
}

export function getRoleFromToken() {
  const token = getToken();
  if (!token) return null;
  const decoded = decodeToken(token);
  return decoded?.role || null;
}

export function getStoredUser() {
  const raw = localStorage.getItem("user");
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

export function setSession(token, user) {
  localStorage.setItem("token", token);
  if (user) {
    localStorage.setItem("user", JSON.stringify(user));
  }
}

export function logout() {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
}

export const USER_UPDATED_EVENT = "user-updated";

export function updateStoredUser(updates) {
  const merged = { ...getStoredUser(), ...updates };
  localStorage.setItem("user", JSON.stringify(merged));
  window.dispatchEvent(new Event(USER_UPDATED_EVENT));
  return merged;
}
