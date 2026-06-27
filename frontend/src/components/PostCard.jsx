import { Link } from "react-router";

const formatLikes = (value) => {
  const count = value ?? 0;
  return `${count} ${count <= 1 ? "like" : "likes"}`;
};

const PostCard = ({ post, currentUser, onLike, onDelete }) => {
  const liked = (post.users_likes || []).includes(currentUser.id);
  const ownPost = post.user.id === currentUser.id;

  return (
    <article className="post">
      <div className="post-meta">
        <Link className="author" to={`/user/${post.user.username}`}>
          <span className="avatar">{post.user.username.slice(0, 2).toUpperCase()}</span>
          <span>{post.user.username}</span>
        </Link>
        <span>{new Date(post.created_at).toLocaleString()}</span>
      </div>
      <p className="post-text">{post.text}</p>
      <div className="post-actions">
        <span className="like-count">{formatLikes(post.like)}</span>
        <button type="button" className={liked ? "button secondary" : "button"} onClick={() => onLike(post)}>
          {liked ? "Unlike" : "Like"}
        </button>
        {ownPost && (
          <button type="button" className="button danger" onClick={() => onDelete(post.id)}>
            Delete
          </button>
        )}
      </div>
    </article>
  );
};

export default PostCard;
