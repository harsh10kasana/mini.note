import axios from "axios";
import React, { useState } from "react";
import { useContext } from "react";
import { AuthContext } from "../context/authContext.jsx";
import { NavLink } from "react-router-dom";
import { LoaderCircle } from 'lucide-react';
import toast from "react-hot-toast";



const login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const context=useContext(AuthContext);

  const submitHandler = async (e) => {
    e.preventDefault();
    if(!email.trim() || !password.trim()){
      toast.error("empty!");
      return;
    }
    
    context.login(email,password);
  };

  return (
    <div className="w-full max-w-200 h-[80vh] p-8 py-4">
      <form
        className="flex flex-col items-center"
        action=""
        onSubmit={submitHandler}
      >
        <div className="flex flex-col items-center ">
          <div className="text-3xl font-semibold text-[#222222]">Login</div>
          <div className="text-sm mb-6 text-[#333333]">Please enter your details to sign in</div>
        </div>
          <input
            className="text-[#222222] mb-4 border-b border-b-gray-400
    transition-all duration-200 rounded py-3 px-5  w-[100%]  outline-none"
            placeholder="Enter email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            type="email"
          />
          <input
            className="text-[#222222] mb-4 border-b border-b-gray-400
    transition-all duration-200 rounded py-3 px-5  w-[100%]  outline-none"
            placeholder="Enter password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            type="password"
          />
          <button
            className="flex items-center  justify-center hover:bg-[#333333]  cursor-pointer rounded-xl py-1 px-3 text-lg  
    bg-[#222222] text-[#e9e9e9] h-12 
    active:scale-95
    transition-all duration-150 w-[100%] mb-2"
            type="submit"
            
          >
            {context.loading?(<LoaderCircle className=" animate-spin w-7 h-7 text-white"/>):(<>Login</>)}
            
          </button>
          <span className="text-gray-500 font-light">Not a user?  {" "}
            <NavLink to="/register" className="text-[#222222] font-light">
              Register here
            </NavLink>
          </span>

        
      </form>
    </div>
  );
};

export default login;
