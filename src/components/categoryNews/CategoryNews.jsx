import React from "react";
import { useLoaderData } from "react-router";
import CategoryDetails from "./CategoryDetails";

const CategoryNews = () => {
  const { data } = useLoaderData();
  return (
    <div>
      {data.map((news) => (
        <CategoryDetails key={news._id} news={news}></CategoryDetails>
      ))}
    </div>
  );
};

export default CategoryNews;
