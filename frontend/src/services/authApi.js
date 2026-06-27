import { apiRequest } from "./apiClient";

export const registerUser = (payload) =>
  apiRequest("/api/auth/local/register", {
    method: "POST",
    body: payload,
    token: null
  });

export const loginUser = (payload) =>
  apiRequest("/api/auth/local", {
    method: "POST",
    body: payload,
    token: null
  });

export const getCurrentUser = (token) =>
  apiRequest("/api/users/me", { token });
