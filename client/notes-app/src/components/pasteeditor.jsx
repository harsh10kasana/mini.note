import React, { useContext, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import toast from "react-hot-toast";
import { Plus } from "lucide-react";
import { PasteContext } from "../context/pasteContext";


const pasteeditor = () => {
  const { id } = useParams();

  const [title, setTitle] = useState("");
  const [note, setNote] = useState("");
  const context=useContext(PasteContext);


  useEffect(() => {
    if (id) {
      const pastes = context.pastes
      const paste = pastes.map((paste) => {
        if (id === paste._id) {
          setNote(paste.content);
          setTitle(paste.title);
        }
      });
    }
    else{
      setTitle("");
    setNote("");
    }
  }, [id]);

  const submitHandler = (e) => {
    e.preventDefault();
  };
  const createPaste = () => {
    if (!title.trim() || !note.trim()) {
      toast.error("empty!", { duration: 700 });
      return;
    }

    const paste = {
      title,
      content: note 

    };

    if (id) {
      toast.success("Paste updated!", { duration: 700 });
      context.updatePaste(id, paste);
    } else {
      toast.success("Paste created!", { duration: 700 });
      context.createPaste(paste);
    }
     setTitle("");
    setNote("");


   
  };

  return (
    <div className="w-full max-w-200 h-[80vh] p-8 py-4">
      <form
        className="flex flex-col"
        action=""
        onSubmit={submitHandler}
      >
        <div className="flex mb-4  justify-between gap-3">
          <input
            className="text-[#222222] bg-[#d4d4d4]
    transition-all duration-200  rounded py-3 px-5 w-full outline-none"
            onChange={(e) => {
              setTitle(e.target.value);
            }}
            value={title}
            type="text"
            placeholder="Title"
          />
          <button
            onClick={createPaste}
            className="w-full min-w-[70px] max-w-[100px] 
            text-[#222222] rounded border border-neutral-700
    hover:bg-[#333333] hover:text-[#e9e9e9] active:scale-95
    
    transition-all duration-150 "
          >
            
    <span className="">
      {id ? "Update" : "Create"}
    </span>
          </button>
        </div>
        <textarea
          className="text-[#222222] bg-[#d4d4d4]
    transition-all duration-150  rounded py-3 px-5 text-sm outline-none"
          rows={24}
          onChange={(e) => {
            setNote(e.target.value);
          }}
          value={note}
          name=""
          id=""
          placeholder="Paste here..."
        ></textarea>
      </form>
    </div>
  );
};

export default pasteeditor;
