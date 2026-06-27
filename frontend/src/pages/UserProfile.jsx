import { useEffect } from "react";
import { useAtomValue, useSetAtom } from "jotai";
import { useParams } from "react-router";
import PostList from "../components/PostList";
import { clearPostsAtom, fetchPostsAtom, postsAtom } from "../atoms/postsAtoms";
import { fetchPublicProfileAtom, profileAtom } from "../atoms/profileAtoms";

const UserProfile = () => {
  const { username } = useParams();
  const {
    items: posts,
    loading: postsLoading,
    error: postsError
  } = useAtomValue(postsAtom);
  const {
    publicUser: profile,
    loading: profileLoading,
    error: profileError
  } = useAtomValue(profileAtom);
  const clearPosts = useSetAtom(clearPostsAtom);
  const fetchPublicProfile = useSetAtom(fetchPublicProfileAtom);
  const fetchPosts = useSetAtom(fetchPostsAtom);

  useEffect(() => {
    const loadUser = async () => {
      try {
        clearPosts();
        const user = await fetchPublicProfile(username);
        await fetchPosts(`?user.id=${user.id}&_sort=created_at:desc`);
      } catch {
        // The feature atoms own the visible error messages.
      }
    };

    loadUser();
  }, [clearPosts, fetchPosts, fetchPublicProfile, username]);

  return (
    <main className="container">
      {(profileLoading || postsLoading) && <p className="status">Loading profile...</p>}
      {(profileError || postsError) && <p className="error">{profileError || postsError}</p>}
      {profile && (
        <>
          <section className="panel public-profile">
            <p className="eyebrow">Author profile</p>
            <h1>{profile.username}</h1>
            <p>{profile.description || "No description."}</p>
          </section>
          <PostList posts={posts} />
        </>
      )}
    </main>
  );
};

export default UserProfile;
