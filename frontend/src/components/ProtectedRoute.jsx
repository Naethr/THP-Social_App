import { useSelector } from "react-redux";
import { Navigate } from "react-router";

const ProtectedRoute = ({ children }) => {
  const { user, initialized } = useSelector((state) => state.auth);

  if (!initialized) return <main className="container">Loading...</main>;
  if (!user) return <Navigate to="/login" replace />;

  return children;
};

export default ProtectedRoute;
