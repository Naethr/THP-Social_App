import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchPosts } from "../features/posts/postsSlice";
import PostForm from "../components/PostForm";
import PostList from "../components/PostList";

const welcomeText =
  "Welcome on My Social Network. This website is a training to React, global state handling and tokens. Here, authentification and routing will be used to create a small social media website.";

const Home = () => {
  const dispatch = useDispatch();
  const user = useSelector((state) => state.auth.user);
  const { items, loading, error } = useSelector((state) => state.posts);

  useEffect(() => {
    if (user) {
      dispatch(fetchPosts("?_limit=30&_sort=created_at:desc"));
    }
  }, [dispatch, user]);

  if (!user) {
    return (
      <main className="container">
        <section className="welcome">
          <p className="eyebrow">Training project</p>
          <h1>Build the core flow of a local social network.</h1>
          <p>{welcomeText}</p>
        </section>
      </main>
    );
  }

  return (
    <main className="container">
      <section className="feed-header">
        <div>
          <p className="eyebrow">Timeline</p>
          <h1>Latest posts</h1>
        </div>
        <p>Signed in as <strong>{user.username}</strong></p>
      </section>
      <PostForm />
      {loading && <p className="status">Loading posts...</p>}
      {error && <p className="error">{error}</p>}
      <PostList posts={items} />
    </main>
  );
};

export default Home;
