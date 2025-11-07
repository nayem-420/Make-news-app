import React from "react";
import swimming from "../assets/qZone1.png";
import classes from "../assets/qZone2.png";
import playGround from "../assets/qZone3.png";

const Qzone = () => {
  return (
    <div className="bg-base-300 p-4">
      <h1 className="font-bold">Q-Zone</h1>
      <div>
        <img src={swimming} alt="" />
        <img src={classes} alt="" />
        <img src={playGround} alt="" />
      </div>
    </div>
  );
};

export default Qzone;
