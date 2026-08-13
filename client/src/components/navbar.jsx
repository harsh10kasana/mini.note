import axios from "axios";
import React, { useContext, useEffect, useRef } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { AuthContext } from "../context/authContext";

const Navbar = () => {

  const context=useContext(AuthContext);

  const location = useLocation();
  const isLoginPage = location.pathname === "/login" || location.pathname==="/register";

  return (
    <div className="text-[#222222] px-8 w-full max-w-200 mb-3">
      <div className="flex gap-2  items-center  px-5 py-1 mt-4 rounded-xl  ">
        <div className="font-extrabold text-3xl">mini.note</div>
        {isLoginPage ? (
          <></>
        ) : (
          <>
          <div className="px-2 gap-2 flex">
            <NavLink
          to="/"
          end
          className={({ isActive }) =>
            ` hover:text-gray-500 transition duration-200 text-sm   ${
              isActive ? "border-b border-b-[#222222]" : ""
            }`
          }
        >
          Home
        </NavLink>

        <NavLink
          to="/pastes"
          
          className={({ isActive }) =>
            ` hover:text-gray-500 transition duration-200 text-sm  ${
              isActive ? "border-b border-b-[#222222]" : ""
            }`
          }
        >
          Pastes
        </NavLink> 
          </div>
        
        <button onClick={context.logout} className="
        hover:bg-[#333333]
        cursor-pointer rounded px-2 text-sm
 bg-black transition duration-200 child py-1 text-[#e9e9e9]">
          Log out
        </button>
          </>)}
      </div>
    </div>
  );
};

export default Navbar;