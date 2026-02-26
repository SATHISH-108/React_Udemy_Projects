import React from "react";
import { Navigate } from "react-router";

export default function ProtectedRoute({ children, user }) {
  if (!user) {
    return <Navigate to="/login" />;
    // Navigate is not a component wont navigate to navigate component we importing Navigate from react-router
  }
  return children;
}
