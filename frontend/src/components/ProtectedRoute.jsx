import { useAtomValue } from "jotai";
import { Navigate } from "react-router";
import { authAtom } from "../atoms/authAtoms";

const ProtectedRoute = ({ children }) => {
  const { user, initialized } = useAtomValue(authAtom);

  if (!initialized) return <main className="container">Loading...</main>;
  if (!user) return <Navigate to="/login" replace />;

  return children;
};

export default ProtectedRoute;
