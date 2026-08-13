import { Copy, Eye, SquarePen, Trash } from "lucide-react";
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import { PasteContext } from "../context/pasteContext.jsx";
import gsap from 'gsap'

const pastelist = () => {
  const { pastes, setPastes, deletePaste } = React.useContext(PasteContext);
  const [search, setSearch] = useState("");


  



  const filteredPastes = pastes.filter((paste) =>
    paste.title.toLowerCase().includes(search.toLowerCase()),
  );

  useEffect(() => {

  gsap.fromTo(".paste-item", 
    { 
      scale: 0,     
      y: 100,          
      
    }, 
    {
      scale: 1,       
      y: 0,           

      duration: 0.5,  
      stagger: 0.05,  
      ease: "back.out(1)", 
      overwrite: "auto" 
    }
  );
}, []);



useEffect(() => {

  if (filteredPastes.length!= pastes.length) {

    gsap.fromTo(".paste-item", {
      scale:0,
      y:-50
      

    },
  {
         y:0,
      scale: 1,
      duration: 0.6,  
      stagger: 0.06,  
      ease: "back.out(1)", 
      overwrite: "auto" 
  });
    



  }
}, [filteredPastes.length]); 

  const getPreview = (text, maxLength = 100) => {
    if (!text) return "";
    return text.length > maxLength ? text.slice(0, maxLength) + "..." : text;
  };

  const handleDel = (pasteid) => {
    toast.success("Deleted!", { duration: 700 });
    deletePaste(pasteid);
  };
  const copyText = (c) => {
    toast.success("Copied!", { duration: 700 });
    navigator.clipboard.writeText(c);
  };

  return (
    <div className="w-full max-w-200 h-[80vh] p-8 py-4 text-white ">
      <input
        value={search}
        onChange={(e) => {
          setSearch(e.target.value);
        }}
        className="text-[#222222] bg-[#d4d4d4]
    transition-all duration-200  rounded py-3 px-5 w-full outline-none mb-3"
        type="text"
        placeholder="Search.."
      />
      <div className="no-scroll">
        {filteredPastes.map((paste) => (
          <div
            key={paste._id}
            className="paste-item shadow-md bg-[#222222] p-4 rounded mt-1 w-full"
          >
            <div className="flex justify-between items-center">
              <h2 className="text-xl text-[#e9e9e9] ">{paste.title}</h2>
              <div className="flex justify-between items-center w-[50%] max-w-40 ">
                <button className="cursor-pointer rounded hover:bg-[#e9e9e9] text-[#e9e9e9] hover:text-[#222222] p-1 ">
                  <Link to={`/${paste._id}`}>
                    {" "}
                    <SquarePen size={20} />
                  </Link>
                </button>
                <button className="cursor-pointer rounded hover:bg-[#e9e9e9] text-[#e9e9e9] hover:text-[#222222] p-1">
                  <Link to={`/pastes/${paste._id}`}>
                    <Eye size={20} />
                  </Link>
                </button>
                <button
                  onClick={() => {
                    copyText(paste.content);
                  }}
                  className="cursor-pointer rounded hover:bg-[#e9e9e9] text-[#e9e9e9] hover:text-[#222222] p-1 "
                >
                  <Copy size={20} />
                </button>

                <button
                  onClick={() => {
                    handleDel(paste._id);
                  }}
                  className="cursor-pointer rounded hover:bg-[#e9e9e9] text-[#e9e9e9] hover:text-[#222222] p-1"
                >
                  <Trash size={20} />
                </button>
              </div>
            </div>
            <p className="text-[#e9e9e9] mt-2 font-extralight text-sm">
              {getPreview(paste.content, 80)}
            </p>
            <p className="text-xs text-gray-400 font-extralight">
              {new Date(paste.createdAt).toLocaleString()}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default pastelist;
