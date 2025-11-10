import React from "react";
import { Outlet } from "react-router";
import logo from "../assets/logo.png";
import RightNavbar from "../components/header/RightNavbar";

const NewsLayout = () => {
  const today = new Date();
  return (
    <div className="w-11/12 mx-auto">
      <section className="flex justify-center flex-col items-center my-4">
        <img className="w-120 h-25" src={logo} alt="" />
        <p className="text-xl text-accent">Journalism Without Fear or Favour</p>
        <p className="font-bold">{today.toDateString()}</p>
      </section>
      <section className="grid grid-cols-8 gap-4">
        <div className="col-span-4 md:col-span-5">
          <Outlet></Outlet>
        </div>
        <div className="col-span-4 md:col-span-3">
          <RightNavbar></RightNavbar>
        </div>
      </section>
    </div>
  );
};

export default NewsLayout;
