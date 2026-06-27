import { useAtomValue, useSetAtom } from "jotai";
import { Link, useNavigate } from "react-router";
import { authAtom, logoutAtom } from "../atoms/authAtoms";
import { clearPostsAtom } from "../atoms/postsAtoms";
import { clearProfilesAtom } from "../atoms/profileAtoms";

const Header = () => {
  const navigate = useNavigate();
  const user = useAtomValue(authAtom).user;
  const logout = useSetAtom(logoutAtom);
  const clearPosts = useSetAtom(clearPostsAtom);
  const clearProfiles = useSetAtom(clearProfilesAtom);

  const handleLogout = () => {
    logout();
    clearPosts();
    clearProfiles();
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
