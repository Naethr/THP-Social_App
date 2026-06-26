import { useDispatch, useSelector } from "react-redux";
import { deletePost, togglePostLike } from "../features/posts/postsSlice";
import PostCard from "./PostCard";

const PostList = ({ posts }) => {
  const dispatch = useDispatch();
  const currentUser = useSelector((state) => state.auth.user);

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
          onLike={(selectedPost) => dispatch(togglePostLike({ post: selectedPost, userId: currentUser.id }))}
          onDelete={(postId) => dispatch(deletePost(postId))}
        />
      ))}
    </section>
  );
};

export default PostList;
