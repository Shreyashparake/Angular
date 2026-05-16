import api from "./axios";

// Register a new user
export const registerApi = async (user) => {
  const res = await api.post("/auth/register", user);
  return res.data;
};

// Login and get JWT token
export const loginApi = async (user) => {
  const res = await api.post("/auth/login", user);
  // Save token in localStorage
  localStorage.setItem("token", res.data);
  return res.data;
};

// Get current logged-in user
export const meApi = async () => {
  const res = await api.get("/auth/me");
  return res.data;
};

// Logout helper
export const logoutApi = () => {
  localStorage.removeItem("token");
};