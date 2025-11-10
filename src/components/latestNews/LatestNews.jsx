import React from "react";
import Marquee from "react-fast-marquee";

const LatestNews = () => {
  return (
    <div className="flex gap-4 bg-base-200 px-3 py-2 items-center">
      <p className="btn btn-secondary">Latest</p>{" "}
      <Marquee speed={50}>
        <p>
          Match Highlights: Germany vs Spain — as it happened ! Match
          Highlights: Germany vs Spain as...
        </p>
      </Marquee>
    </div>
  );
};

export default LatestNews;
