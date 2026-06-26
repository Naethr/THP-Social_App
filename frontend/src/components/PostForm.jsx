import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { createPost } from "../features/posts/postsSlice";

const PostForm = () => {
  const dispatch = useDispatch();
  const user = useSelector((state) => state.auth.user);
  const [text, setText] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    if (!text.trim()) {
      setError("Post text is required");
      return;
    }

    try {
      await dispatch(createPost({ text, user: user.id })).unwrap();
      setText("");
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <form className="panel composer" onSubmit={handleSubmit}>
      <div>
        <p className="eyebrow">New post</p>
        <label htmlFor="post-text">What are you working on?</label>
      </div>
      <textarea
        id="post-text"
        placeholder="Share a short update..."
        value={text}
        onChange={(event) => setText(event.target.value)}
        rows="4"
      />
      {error && <p className="error">{error}</p>}
      <button type="submit" className="button align-right">Publish</button>
    </form>
  );
};

export default PostForm;
