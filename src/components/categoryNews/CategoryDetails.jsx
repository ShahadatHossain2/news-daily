import React from "react";
import { FaBookmark, FaEye, FaStar } from "react-icons/fa";
import { FaShare } from "react-icons/fa6";
import { Link } from "react-router";

const CategoryDetails = ({ news }) => {
  const { author, image_url, rating, details, total_view, title, _id } = news;

  return (
    <div className="rounded-2xl p-3 border border-base-300 my-2 mx-1">
      <div className="px-2 py-1 bg-base-200 rounded-t-md flex items-center justify-between">
        <div className="flex gap-2">
          <img className="w-10 rounded-[20px]" src={author.img} alt="" />
          <div>
            <h3>{author.name}</h3>
            <p className="text-accent">{author.published_date}</p>
          </div>
        </div>
        <div className="text-accent flex gap-1">
          <span>
            <FaBookmark></FaBookmark>
          </span>
          <span>
            <FaShare></FaShare>
          </span>
        </div>
      </div>
      <div className="my-2">
        <h3 className="my-2 font-bold">{title}</h3>
        <img className="my-2" src={image_url} alt="" />
        <div>
          {details.length > 200 ? (
            <>
              <p className="text-accent">{details.slice(0, 200)}...</p>
              <Link
                to={`/newsDetails/${_id}`}
                className="border-0  text-orange-500 cursor-pointer"
              >
                Read More
              </Link>
            </>
          ) : (
            details
          )}
        </div>
      </div>
      <hr className="text-base-300 my-4" />
      <div className="flex justify-between text-accent">
        <div className="flex gap-2 items-center">
          <div className="flex">
            {[...Array(5)].map((_, i) => (
              <FaStar
                key={i}
                className={
                  i < Math.round(rating.number)
                    ? "text-yellow-500"
                    : "text-gray-300"
                }
              />
            ))}
          </div>
          <p>{rating.number}</p>
        </div>
        <div className="flex gap-1 items-center">
          <span>
            <FaEye></FaEye>
          </span>
          <p>{total_view}</p>
        </div>
      </div>
    </div>
  );
};

export default CategoryDetails;
