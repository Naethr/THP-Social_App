import { atom } from "jotai";
import { getPosts, publishPost, removePost, toggleLike } from "../services/postsApi";
import { authAtom } from "./authAtoms";
import { recordPostCreationAtom } from "./pwaAtoms";

export const postsAtom = atom({
  items: [],
  loading: false,
  error: null
});

const runPostAction = async (set, action) => {
  set(postsAtom, (state) => ({ ...state, error: null }));

  try {
    return await action();
  } catch (error) {
    set(postsAtom, (state) => ({ ...state, error: error.message }));
    throw error;
  }
};

export const fetchPostsAtom = atom(null, async (_get, set, params = "") => {
  set(postsAtom, (state) => ({ ...state, loading: true, error: null }));

  try {
    const posts = await getPosts(params);
    set(postsAtom, { items: posts, loading: false, error: null });
    return posts;
  } catch (error) {
    set(postsAtom, (state) => ({
      ...state,
      loading: false,
      error: error.message
    }));
    throw error;
  }
});

export const createPostAtom = atom(null, async (get, set, text) => {
  const post = await runPostAction(set, () => publishPost(text));
  set(postsAtom, (state) => ({
    ...state,
    items: [post, ...state.items]
  }));

  const user = get(authAtom).user;
  if (user) {
    set(recordPostCreationAtom, user.id);
  }

  return post;
});

export const togglePostLikeAtom = atom(null, async (_get, set, post) => {
  const updatedPost = await runPostAction(set, () => toggleLike(post));
  set(postsAtom, (state) => ({
    ...state,
    items: state.items.map((item) => item.id === updatedPost.id ? updatedPost : item)
  }));
  return updatedPost;
});

export const deletePostAtom = atom(null, async (_get, set, postId) => {
  await runPostAction(set, () => removePost(postId));
  set(postsAtom, (state) => ({
    ...state,
    items: state.items.filter((post) => post.id !== postId)
  }));
});

export const clearPostsAtom = atom(null, (_get, set) => {
  set(postsAtom, { items: [], loading: false, error: null });
});
