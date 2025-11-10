import React from "react";
import { FaArrowLeft } from "react-icons/fa";
import { useLoaderData, useNavigate } from "react-router";

const NewsDetails = () => {
  const { data } = useLoaderData();
  const navigate = useNavigate();
  const handleNavigate = () => {
    navigate(-1);
  };
  const { image_url, title, details } = data[0];
  return (
    <div>
      <h3 className="font-bold">Dragon News</h3>
      <div className="border border-base-300 p-4 rounded-lg mt-2">
        <img src={image_url} alt="" />
        <h3 className="font-bold my-2.5">{title}</h3>
        <p className="text-[14px] text-accent">{details}</p>
        <div className="flex items-center cursor-pointer gap-1 text-white bg-secondary px-2 md:w-1/2">
          <FaArrowLeft></FaArrowLeft>
          <a className="text-[16px]" onClick={handleNavigate}>
            All news in this category
          </a>
        </div>
      </div>
    </div>
  );
};

export default NewsDetails;
