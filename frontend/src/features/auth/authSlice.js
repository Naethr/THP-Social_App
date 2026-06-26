import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { apiRequest, getStoredToken, setStoredToken } from "../../services/apiClient";

const initialToken = getStoredToken();

export const register = createAsyncThunk("auth/register", async (payload) => {
  return apiRequest("/api/auth/local/register", { method: "POST", body: payload, token: null });
});

export const login = createAsyncThunk("auth/login", async (payload) => {
  return apiRequest("/api/auth/local", { method: "POST", body: payload, token: null });
});

export const restoreSession = createAsyncThunk("auth/restoreSession", async (_, { rejectWithValue }) => {
  const token = getStoredToken();
  if (!token) {
    return rejectWithValue("No token");
  }
  const user = await apiRequest("/api/users/me", { token });
  return { jwt: token, user };
});

const authSlice = createSlice({
  name: "auth",
  initialState: {
    token: initialToken,
    user: null,
    loading: Boolean(initialToken),
    initialized: !initialToken,
    error: null
  },
  reducers: {
    logout(state) {
      state.token = null;
      state.user = null;
      state.error = null;
      state.initialized = true;
      setStoredToken(null);
    },
    setCurrentUser(state, action) {
      state.user = action.payload;
    }
  },
  extraReducers: (builder) => {
    const pending = (state) => {
      state.loading = true;
      state.error = null;
    };

    const fulfilledAuth = (state, action) => {
      state.loading = false;
      state.initialized = true;
      state.token = action.payload.jwt;
      state.user = action.payload.user;
      setStoredToken(action.payload.jwt);
    };

    const rejected = (state, action) => {
      state.loading = false;
      state.initialized = true;
      state.error = action.payload === "No token" ? null : action.payload || action.error.message || "Authentication failed";
      state.token = null;
      state.user = null;
      setStoredToken(null);
    };

    builder
      .addCase(register.pending, pending)
      .addCase(register.fulfilled, fulfilledAuth)
      .addCase(register.rejected, rejected)
      .addCase(login.pending, pending)
      .addCase(login.fulfilled, fulfilledAuth)
      .addCase(login.rejected, rejected)
      .addCase(restoreSession.pending, pending)
      .addCase(restoreSession.fulfilled, fulfilledAuth)
      .addCase(restoreSession.rejected, rejected);
  }
});

export const { logout, setCurrentUser } = authSlice.actions;
export default authSlice.reducer;
