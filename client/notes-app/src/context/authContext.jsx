import React, { createContext, useEffect, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";


export const AuthContext = createContext();

const authContextProvider = (props) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);

  async function getUser() {
    try {
      const res = await axios.get("https://paste-app-fullstack.onrender.com/api/auth/me",{withCredentials:true});
      setUser(res.data.user);
    } catch (error) {
      console.error("Error fetching user:", error);
    }
  }
  useEffect(() => {
    getUser();
  }, []);

  async function login(email, password) {
    setLoading(true);
    
  try {
    
    const res = await axios.post("https://paste-app-fullstack.onrender.com/api/auth/login", { email, password },{withCredentials:true});
    setUser(res.data.user);
    



  } catch (err) {
    if(err.response.status==404){
        toast.error("Invalid email");
    }
    else if(err.response.status==401){
        toast.error("Invalid password")
    }
    else throw err;
    
  }
  setLoading(false);
}
async function register(email, password) {
    setLoading(true);
    
  try {
    
    const res = await axios.post("https://paste-app-fullstack.onrender.com/api/auth/register", { email, password },{withCredentials:true});
    setUser(res.data.user);
    



  } catch (err) {

    if(err.response.status==409){
            toast.error("User already exists");
        }

        else
        throw err;
  }
  setLoading(false);
}
async function logout(){
    try{
        const res=await axios.get("https://paste-app-fullstack.onrender.com/api/auth/logout",{withCredentials:true});
        setUser(null);

    }
    catch(err){

        throw err;

    }
}


  return (
    <div>
      <AuthContext.Provider value={{ user, setUser, login,logout ,register,loading,setLoading}}>
        {props.children}
      </AuthContext.Provider>
    </div>
  );
};

export default authContextProvider;
