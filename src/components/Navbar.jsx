import React from "react";
import Logo from "../assets/logo.png"
import { Link, NavLink } from "react-router";

const Navbar = () => {
  const Links = (
    <>
      <li>
        <NavLink to={"/"}>Home</NavLink>
      </li>
      <li>
        <NavLink to={"/my-bookings"}>My-Bookings</NavLink>
      </li>
      <li>
        <NavLink to={"/blogs"}>Blogs</NavLink>
      </li>
      <li>
        <NavLink to={"/contact-us"}>Contact Us</NavLink>
      </li>
    </>
  );
  return (
    <div className="navbar w-11/12 mx-auto">
      <div className="navbar-start">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {" "}
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h8m-8 6h16"
              />{" "}
            </svg>
          </div>
          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
            
          >{Links}</ul>
        </div>
        <Link to={"/"} className="text-xl">
            <div className="flex justify-center items-center gap-2">
                <img className="w-7 h-7 object-cover" src={Logo} alt="logo" />
                <span className="text-xl font-bold">Phudu</span>
            </div>
        </Link>
      </div>
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1 text-xl font-semibold">
            {Links}
        </ul>
      </div>
      <div className="navbar-end">
        <a className="btn py-4 px-6 rounded-3xl bg-[#176AE5] text-lg font-bold text-white">Emergency</a>
      </div>
    </div>
  );
};

export default Navbar;
