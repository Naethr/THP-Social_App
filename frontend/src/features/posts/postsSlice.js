import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { apiRequest } from "../../services/apiClient";

export const fetchPosts = createAsyncThunk("posts/fetchPosts", async (params = "") => {
  return apiRequest(`/api/posts${params}`);
});

export const createPost = createAsyncThunk("posts/createPost", async ({ text, user }) => {
  return apiRequest("/api/posts", { method: "POST", body: { text, user } });
});

export const togglePostLike = createAsyncThunk("posts/togglePostLike", async ({ post, userId }) => {
  const usersLikes = post.users_likes.includes(userId)
    ? post.users_likes.filter((id) => id !== userId)
    : [...post.users_likes, userId];

  return apiRequest(`/api/posts/${post.id}`, {
    method: "PUT",
    body: { like: usersLikes.length, users_likes: usersLikes }
  });
});

export const deletePost = createAsyncThunk("posts/deletePost", async (postId) => {
  await apiRequest(`/api/posts/${postId}`, { method: "DELETE" });
  return postId;
});

const postsSlice = createSlice({
  name: "posts",
  initialState: {
    items: [],
    loading: false,
    error: null
  },
  reducers: {
    clearPosts(state) {
      state.items = [];
      state.error = null;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchPosts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchPosts.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchPosts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      .addCase(createPost.fulfilled, (state, action) => {
        state.items = [action.payload, ...state.items];
      })
      .addCase(togglePostLike.fulfilled, (state, action) => {
        state.items = state.items.map((post) => (post.id === action.payload.id ? action.payload : post));
      })
      .addCase(deletePost.fulfilled, (state, action) => {
        state.items = state.items.filter((post) => post.id !== action.payload);
      });
  }
});

export const { clearPosts } = postsSlice.actions;
export default postsSlice.reducer;
