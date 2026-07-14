export const getToken = () =>
  typeof window !== "undefined" ? localStorage.getItem("token") : null;

export const getUser = () => {
  if (typeof window === "undefined") return null;
  try {
    return JSON.parse(localStorage.getItem("user") || "null");
  } catch {
    return null;
  }
};

export const getRole = () =>
  typeof window !== "undefined" ? localStorage.getItem("role") : null;

export const isLoggedIn = () => Boolean(getToken());

export const logout = () => {
  if (typeof window === "undefined") return;
  localStorage.removeItem("token");
  localStorage.removeItem("user");
  localStorage.removeItem("role");
};
