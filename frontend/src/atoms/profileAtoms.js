import { atom } from "jotai";
import { authAtom } from "./authAtoms";
import { getOwnProfile, getUserByUsername, updateOwnProfile } from "../services/usersApi";

export const profileAtom = atom({
  user: null,
  publicUser: null,
  loading: false,
  error: null
});

export const fetchProfileAtom = atom(null, async (_get, set) => {
  set(profileAtom, (state) => ({ ...state, loading: true, error: null }));

  try {
    const user = await getOwnProfile();
    set(profileAtom, (state) => ({ ...state, user, loading: false }));
    return user;
  } catch (error) {
    set(profileAtom, (state) => ({
      ...state,
      loading: false,
      error: error.message
    }));
    throw error;
  }
});

export const updateProfileAtom = atom(null, async (_get, set, payload) => {
  set(profileAtom, (state) => ({ ...state, loading: true, error: null }));

  try {
    const user = await updateOwnProfile(payload);
    set(profileAtom, (state) => ({ ...state, user, loading: false }));
    set(authAtom, (state) => ({ ...state, user }));
    return user;
  } catch (error) {
    set(profileAtom, (state) => ({
      ...state,
      loading: false,
      error: error.message
    }));
    throw error;
  }
});

export const fetchPublicProfileAtom = atom(null, async (_get, set, username) => {
  set(profileAtom, (state) => ({
    ...state,
    publicUser: null,
    loading: true,
    error: null
  }));

  try {
    const publicUser = await getUserByUsername(username);
    set(profileAtom, (state) => ({
      ...state,
      publicUser,
      loading: false
    }));
    return publicUser;
  } catch (error) {
    set(profileAtom, (state) => ({
      ...state,
      loading: false,
      error: error.message
    }));
    throw error;
  }
});

export const clearProfilesAtom = atom(null, (_get, set) => {
  set(profileAtom, {
    user: null,
    publicUser: null,
    loading: false,
    error: null
  });
});
