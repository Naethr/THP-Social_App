import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router";
import PostList from "../components/PostList";
import { fetchPosts } from "../features/posts/postsSlice";
import { apiRequest } from "../services/apiClient";

const UserProfile = () => {
  const { username } = useParams();
  const dispatch = useDispatch();
  const posts = useSelector((state) => state.posts.items);
  const [profile, setProfile] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadUser = async () => {
      try {
        setError("");
        const user = await apiRequest(`/api/users/by-username/${username}`);
        setProfile(user);
        dispatch(fetchPosts(`?user.id=${user.id}&_sort=created_at:desc`));
      } catch (err) {
        setError(err.message);
      }
    };

    loadUser();
  }, [dispatch, username]);

  return (
    <main className="container">
      {error && <p className="error">{error}</p>}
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
