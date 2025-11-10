import React, { use } from "react";
import { AuthContext } from "../components/context/Context";
import { Navigate, useLocation } from "react-router";

const PrivateRoute = ({ children }) => {
  const { loading, user } = use(AuthContext);
  const { pathname } = useLocation();
  console.log(loading, user);
  if (loading) {
    return <span className="loading loading-dots loading-xl"></span>;
  }
  if (!user) {
    console.log("no user");
    return <Navigate state={pathname} to="/login"></Navigate>;
  }
  return children;
};

export default PrivateRoute;
