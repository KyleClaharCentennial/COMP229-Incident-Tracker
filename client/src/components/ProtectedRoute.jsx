import { Navigate } from "react-router-dom";
import { getAuth } from "../auth";

// Shows the page only when signed in; otherwise sends the user to Sign In
function ProtectedRoute({ children }) {
  return getAuth() ? children : <Navigate to="/signin" replace />;
}

export default ProtectedRoute;
