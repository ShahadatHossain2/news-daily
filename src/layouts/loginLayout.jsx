import React from "react";
import NavBar from "../components/header/NavBar";
import { Outlet } from "react-router";

const loginLayout = () => {
  return (
    <div>
      <NavBar></NavBar>
      <Outlet></Outlet>
    </div>
  );
};

export default loginLayout;
