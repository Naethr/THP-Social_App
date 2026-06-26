import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { apiRequest } from "../../services/apiClient";
import { setCurrentUser } from "../auth/authSlice";

export const fetchProfile = createAsyncThunk("profile/fetchProfile", async () => {
  return apiRequest("/api/users/me");
});

export const updateProfile = createAsyncThunk(
  "profile/updateProfile",
  async ({ id, username, description }, { dispatch }) => {
    const user = await apiRequest(`/api/users/${id}`, {
      method: "PUT",
      body: { username, description }
    });
    dispatch(setCurrentUser(user));
    return user;
  }
);

const profileSlice = createSlice({
  name: "profile",
  initialState: {
    user: null,
    loading: false,
    error: null
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchProfile.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchProfile.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
      })
      .addCase(fetchProfile.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      .addCase(updateProfile.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateProfile.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
      })
      .addCase(updateProfile.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  }
});

export default profileSlice.reducer;
