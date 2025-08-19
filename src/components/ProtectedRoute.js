// import React, { useContext } from "react";
// import { Navigate } from "react-router-dom";
// import { AuthContext } from "../contexts/AuthContext";

// const ProtectedRoute = ({ children }) => {
//   const { user } = useContext(AuthContext);
//   return user ? children : <Navigate to="/" />;
// };

// export default ProtectedRoute;

import React, { useContext } from "react";
import { Navigate } from "react-router-dom";
import { AuthContext } from "../contexts/AuthContext";

/**
 * ProtectedRoute component
 * Wrap around any route component that should require login access.
 *
 * @param {ReactNode} children - The JSX to render inside the route.
 * @param {Array} roles - Optional array of allowed roles for this route.
 */
const ProtectedRoute = ({ children, roles = [] }) => {
  const { user } = useContext(AuthContext);

  if (!user) {
    // If user is not logged in, redirect to login
    return <Navigate to="/" replace />;
  }

  // Role-based auth check (optional)
  if (roles.length > 0 && !roles.includes(user.role)) {
    // If user does not have permission, redirect to dashboard or 403 page
    return <Navigate to="/dashboard" replace />;
  }

  return children;
};

export default ProtectedRoute;
