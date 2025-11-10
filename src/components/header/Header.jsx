import React from "react";
import logo from "../../assets/logo.png";
import NavBar from "./NavBar";
import LatestNews from "../latestNews/LatestNews";

const Header = () => {
  const today = new Date();
  return (
    <div>
      <div className="flex justify-center flex-col items-center my-4">
        <img className="w-120 h-25" src={logo} alt="" />
        <p className="text-xl text-accent">Journalism Without Fear or Favour</p>
        <p className="font-bold">{today.toDateString()}</p>
      </div>
      <LatestNews></LatestNews>
      <nav>
        <NavBar></NavBar>
      </nav>
    </div>
  );
};

export default Header;
