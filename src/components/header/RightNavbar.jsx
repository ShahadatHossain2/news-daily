import React from "react";
import SocialLogin from "../socialLogin/SocialLogin";
import { FaFacebook, FaInstagram, FaYoutube } from "react-icons/fa";
import swimming from "../../assets/swimming.png";
import classes from "../../assets/class.png";
import playGround from "../../assets/playground.png";

const RightNavbar = () => {
  return (
    <div>
      <h3 className="font-bold">Login with</h3>
      <section>
        <SocialLogin></SocialLogin>
      </section>
      <section className="mb-2">
        <h3 className="font-bold my-2">Find Us On</h3>
        <div className="join join-vertical w-full">
          <button className="btn join-item justify-start font-normal">
            <FaFacebook></FaFacebook> Facebook
          </button>
          <button className="btn join-item justify-start font-normal">
            <FaYoutube></FaYoutube> Youtube
          </button>
          <button className="btn join-item justify-start font-normal">
            {" "}
            <FaInstagram></FaInstagram> Instagram
          </button>
        </div>
      </section>
      <section className="bg-base-200 rounded-sm p-2 mt-4">
        <h3 className="font-bold">Q-Zone</h3>
        <img src={swimming} alt="" />
        <img src={classes} alt="" />
        <img src={playGround} alt="" />
      </section>
    </div>
  );
};

export default RightNavbar;
