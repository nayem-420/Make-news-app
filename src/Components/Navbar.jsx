import React, { use } from "react";
import { NavLink } from "react-router";
import userLogo from "../assets/user.png";
import { AuthContext } from "../Provider/AuthProvider";

const Navbar = () => {
  const { user, logOut } = use(AuthContext);
  const handleLogout = () => {
    logOut()
      .then(() => {
        alert("Sign-out successful.");
      })
      .catch((error) => {
        console.log(error);
      });
  };
  return (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-4 w-11/12 mx-auto my-5">
      {/* <div className="col-span-3">{user && user.email}</div> */}
      <div className="col-span-3"></div>
      <div className="col-span-6 flex gap-4 justify-center">
        <NavLink to={"/"}>Home</NavLink>
        <NavLink to={"/about"}>About</NavLink>
        <NavLink to={"/career"}>Career</NavLink>
      </div>
      <div className="col-span-3 flex gap-3 justify-end">
        <img
          src={`${user ? user.photoURL : userLogo}`}
          className="w-10 rounded-full"
          alt=""
        />
        {user ? (
          <button onClick={handleLogout} className={"btn btn-secondary"}>
            LogOut
          </button>
        ) : (
          <NavLink className={"btn btn-secondary"} to={"/auth/login"}>
            Login
          </NavLink>
        )}
      </div>
    </div>
  );
};

export default Navbar;
