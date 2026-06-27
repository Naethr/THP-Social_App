import { apiRequest } from "./apiClient";

export const getOwnProfile = () =>
  apiRequest("/api/users/me");

export const updateOwnProfile = ({ id, username, description }) =>
  apiRequest(`/api/users/${id}`, {
    method: "PUT",
    body: { username, description }
  });

export const getUserByUsername = (username) =>
  apiRequest(`/api/users/by-username/${encodeURIComponent(username)}`);
