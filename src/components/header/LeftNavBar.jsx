import React, { use } from "react";
import { NavLink } from "react-router";
const categoryPromise = fetch(
  "https://openapi.programming-hero.com/api/news/categories"
).then((res) => res.json());

const LeftNavBar = () => {
  const categories = use(categoryPromise).data;
  const { news_category } = categories;

  return (
    <div>
      <h3 className="font-bold">All Category</h3>
      <div className="grid grid-cols-1 mt-5">
        {news_category.map((category) => (
          <NavLink
            to={`/category/${category.category_id}`}
            key={category.category_id}
            className="btn font-normal text-sm mt-1 bg-base-100 border-0 hover:bg-base-200"
          >
            {category.category_name}
          </NavLink>
        ))}
      </div>
    </div>
  );
};

export default LeftNavBar;
