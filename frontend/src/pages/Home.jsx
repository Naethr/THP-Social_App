import { useEffect } from "react";
import { useAtomValue, useSetAtom } from "jotai";
import { authAtom } from "../atoms/authAtoms";
import { fetchPostsAtom, postsAtom } from "../atoms/postsAtoms";
import PostForm from "../components/PostForm";
import PostList from "../components/PostList";

const welcomeText =
  "Welcome on My Social Network. This website is a training to React, global state handling and tokens. Here, authentification and routing will be used to create a small social media website.";

const Home = () => {
  const { user, initialized } = useAtomValue(authAtom);
  const { items, loading, error } = useAtomValue(postsAtom);
  const fetchPosts = useSetAtom(fetchPostsAtom);

  useEffect(() => {
    if (user) {
      fetchPosts("?_limit=30&_sort=created_at:desc").catch(() => {});
    }
  }, [fetchPosts, user]);

  if (!initialized) {
    return <main className="container">Loading...</main>;
  }

  if (!user) {
    return (
      <main className="container">
        <section className="welcome">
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
