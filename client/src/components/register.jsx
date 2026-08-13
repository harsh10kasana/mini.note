import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import { AuthContext } from "../context/authContext";
import { useContext } from "react";
import toast from "react-hot-toast";
import { LoaderCircle } from "lucide-react";

const register = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPass, setConfirmPass] = useState("");

  const context=useContext(AuthContext);

  const submitHandler = (e) => {
    e.preventDefault();
    if (!email.trim() || !password.trim() || !confirmPass.trim()) {
      toast.error("empty!")
      return;
    }
    if(confirmPass!== password){
        toast.error("Passwords do not match");
        setConfirmPass("");
        return; 
    }
    context.register(email,password)

  };

  return (
    <div className="w-full max-w-200 h-[80vh] p-8 py-4">
      <form
        className="flex flex-col text-white placeholder:text-white items-center"
        action=""
        onSubmit={submitHandler}
      >
        <div className="flex flex-col items-center ">
          <div className="text-3xl font-semibold text-[#222222]">Create Account</div>
          <div className="text-sm mb-6 text-[#333333]">Please enter your details to sign up</div>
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
        <input
          className="text-[#222222] mb-4 border-b border-b-gray-400
    transition-all duration-200 rounded py-3 px-5  w-[100%]  outline-none"
          placeholder="Confirm password"
          value={confirmPass}
          onChange={(e) => setConfirmPass(e.target.value)}
          type="password"
        />
        <button
          className="flex items-center  justify-center hover:bg-[#333333]  cursor-pointer rounded-xl py-1 px-3 text-lg  
    bg-[#222222] text-[#e9e9e9] h-12 
    active:scale-95
    transition-all duration-150 w-[100%] mb-2"
          type="submit"
        >
          {context.loading?(<LoaderCircle className=" animate-spin w-7 h-7 text-[#e9e9e9]"/>):(<>Register</>)}
        </button>
        <span className="text-gray-500 font-light">
          Already a user?{" "}
          <NavLink to="/login" className="text-[#222222] font-light">
            Login here
          </NavLink>
        </span>
      </form>
    </div>
  );
};

export default register;
