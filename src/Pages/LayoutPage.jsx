import React from "react";
import LeftAside from "./LeftAside";
import { Outlet } from "react-router";
import RightAside from "./RightAside";

const LayoutPage = () => {
  return (
    <div className="grid md:grid-cols-12 w-11/12 mx-auto">
      <div className="col-span-3 sticky top-0 h-fit">
        <LeftAside></LeftAside>
      </div>
      <div className="col-span-6">
        <Outlet></Outlet>
      </div>
      <div className="col-span-3 sticky top-0 h-fit">
        <RightAside></RightAside>
      </div>
    </div>
  );
};

export default LayoutPage;
