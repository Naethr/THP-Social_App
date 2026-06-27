import { apiRequest } from "./apiClient";

export const getPosts = (params = "") =>
  apiRequest(`/api/posts${params}`);

export const publishPost = (text) =>
  apiRequest("/api/posts", {
    method: "POST",
    body: { text }
  });

export const toggleLike = (post) =>
  apiRequest(`/api/posts/${post.id}`, {
    method: "PUT",
    body: { users_likes: post.users_likes }
  });

export const removePost = (postId) =>
  apiRequest(`/api/posts/${postId}`, { method: "DELETE" });
