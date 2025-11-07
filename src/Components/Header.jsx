import React from "react";
import logo from "../assets/logo.png";
import { format } from "date-fns";
import Marquees from "./Marquees";

const Header = () => {
  return (
    <div>
      <div className="flex justify-center items-center my-5">
        <div>
          <img className="flex mx-auto" src={logo} alt="" />
          <p className="text-center text-accent">
            Journalism Without Fear or Favour
          </p>
          <p className="text-center">
            {format(new Date(), "EEEE, LLLL dd, yyyy")}
          </p>
        </div>
      </div>
      <Marquees></Marquees>
    </div>
  );
};

export default Header;
