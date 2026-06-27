import { useAtomValue, useSetAtom } from "jotai";
import { authAtom } from "../atoms/authAtoms";
import { deletePostAtom, togglePostLikeAtom } from "../atoms/postsAtoms";
import PostCard from "./PostCard";

const PostList = ({ posts }) => {
  const currentUser = useAtomValue(authAtom).user;
  const togglePostLike = useSetAtom(togglePostLikeAtom);
  const deletePost = useSetAtom(deletePostAtom);

  if (!posts.length) {
    return (
      <section className="empty-state">
        <p className="eyebrow">Timeline</p>
        <h2>No posts yet</h2>
        <p>Publish the first update to start filling your local feed.</p>
      </section>
    );
  }

  return (
    <section className="post-list">
      {posts.map((post) => (
        <PostCard
          key={post.id}
          post={post}
          currentUser={currentUser}
          onLike={(selectedPost) => togglePostLike(selectedPost).catch(() => {})}
          onDelete={(postId) => deletePost(postId).catch(() => {})}
        />
      ))}
    </section>
  );
};

export default PostList;
