import React from "react";
import { Navigate } from "react-router-dom";

export default function PrivateRoute({ user, allowed, children }){
  if(!user) return <Navigate to="/login" />;
  if(!allowed.includes(user.role)) return <Navigate to="/login" />;
  return children;
}
