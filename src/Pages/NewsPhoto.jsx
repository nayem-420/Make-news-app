import React from "react";
import one from "../assets/1.png";
import two from "../assets/2.png";
import three from "../assets/3.png";

const NewsPhoto = () => {
  return (
    <div>
      <div className="bg-base-300 p-3">
        <img className="mb-3" src={one} alt="" />
        <img className="mb-3" src={two} alt="" />
        <img className="mb-3" src={three} alt="" />
      </div>
    </div>
  );
};

export default NewsPhoto;
