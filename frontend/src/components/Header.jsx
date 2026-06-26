import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router";
import { logout } from "../features/auth/authSlice";
import { clearPosts } from "../features/posts/postsSlice";

const Header = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const user = useSelector((state) => state.auth.user);

  const handleLogout = () => {
    dispatch(logout());
    dispatch(clearPosts());
    navigate("/");
  };

  return (
    <header className="header">
      <Link className="brand" to="/">
        <span className="brand-mark">MS</span>
        <span>My Social Network</span>
      </Link>
      <nav>
        <Link to="/">Home</Link>
        {user ? (
          <>
            <Link to="/profile">Profile</Link>
            <button type="button" className="button secondary" onClick={handleLogout}>Logout</button>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link className="nav-cta" to="/register">Register</Link>
          </>
        )}
      </nav>
    </header>
  );
};

export default Header;
