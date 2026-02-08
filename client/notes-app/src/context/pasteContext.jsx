import axios from "axios";
import React, { useEffect, useState } from "react";
import { createContext } from "react";
import { useContext } from "react";
import { AuthContext } from "./authContext.jsx";

export const PasteContext = createContext();

const pasteContextProvider = (props) => {
  const [pastes, setPastes] = useState([]);

  const context = useContext(AuthContext);

  useEffect(() => {
    if (!context.user) {
      setPastes([]);
      return;
    }
    async function fetchPastes() {
      const res = await axios.get("https://paste-app-fullstack.onrender.com/api/pastes", {
        withCredentials: true,
      });
      setPastes(res.data.pastes);

    }
    fetchPastes();
  }, [context.user]);

  const deletePaste = async (id) => {
    const updatedPastes = pastes.filter((paste) => paste._id !== id);
    
    const res = await axios.delete(`https://paste-app-fullstack.onrender.com/api/pastes/${id}`, {
      withCredentials: true,
    });

    setPastes(updatedPastes);
  };

  const createPaste = async (paste) => {
    await axios.post("https://paste-app-fullstack.onrender.com/api/pastes", paste, {
      withCredentials: true,
    });
    const res = await axios.get("https://paste-app-fullstack.onrender.com/api/pastes", {
      withCredentials: true,
    });
    setPastes(res.data.pastes);
  };
  const updatePaste = async (id, paste) => {
    await axios.patch(`https://paste-app-fullstack.onrender.com/api/pastes/${id}`, paste, {
      withCredentials: true,
    });
    const res = await axios.get("https://paste-app-fullstack.onrender.com/api/pastes", {
      withCredentials: true,
    });
    setPastes(res.data.pastes);
  };

  return (
    <div>
      <PasteContext.Provider
        value={{ pastes, setPastes, deletePaste, createPaste, updatePaste }}
      >
        {props.children}
      </PasteContext.Provider>
    </div>
  );
};

export default pasteContextProvider;
