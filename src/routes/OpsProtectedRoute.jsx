import React from "react";
import { Navigate, Outlet } from "react-router-dom";
import { hasOpsToken } from "../services/opsApi";

const OpsProtectedRoute = () => {
  if (!hasOpsToken()) {
    return <Navigate to="/ops/login" replace />;
  }
  return <Outlet />;
};

export default OpsProtectedRoute;
