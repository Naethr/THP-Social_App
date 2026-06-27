import { atom } from "jotai";
import { getStoredToken, setStoredToken } from "../services/apiClient";
import { getCurrentUser, loginUser, registerUser } from "../services/authApi";

const initialToken = getStoredToken();

export const authAtom = atom({
  token: initialToken,
  user: null,
  loading: Boolean(initialToken),
  initialized: !initialToken,
  error: null
});

const authenticate = async (set, request) => {
  set(authAtom, (state) => ({ ...state, loading: true, error: null }));

  try {
    const session = await request();
    setStoredToken(session.jwt);
    set(authAtom, {
      token: session.jwt,
      user: session.user,
      loading: false,
      initialized: true,
      error: null
    });
    return session;
  } catch (error) {
    setStoredToken(null);
    set(authAtom, {
      token: null,
      user: null,
      loading: false,
      initialized: true,
      error: error.message
    });
    throw error;
  }
};

export const registerAtom = atom(null, async (_get, set, payload) =>
  authenticate(set, () => registerUser(payload))
);

export const loginAtom = atom(null, async (_get, set, payload) =>
  authenticate(set, () => loginUser(payload))
);

export const restoreSessionAtom = atom(null, async (get, set) => {
  const token = get(authAtom).token || getStoredToken();

  if (!token) {
    set(authAtom, {
      token: null,
      user: null,
      loading: false,
      initialized: true,
      error: null
    });
    return null;
  }

  set(authAtom, (state) => ({ ...state, loading: true, error: null }));

  try {
    const user = await getCurrentUser(token);
    set(authAtom, {
      token,
      user,
      loading: false,
      initialized: true,
      error: null
    });
    return user;
  } catch (error) {
    setStoredToken(null);
    set(authAtom, {
      token: null,
      user: null,
      loading: false,
      initialized: true,
      error: null
    });
    throw error;
  }
});

export const logoutAtom = atom(null, (_get, set) => {
  setStoredToken(null);
  set(authAtom, {
    token: null,
    user: null,
    loading: false,
    initialized: true,
    error: null
  });
});
