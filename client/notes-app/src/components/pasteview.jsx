import { Copy } from "lucide-react";
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import toast from "react-hot-toast";
import { PasteContext } from "../context/pasteContext";

const pasteview = () => {
  const { id } = useParams();
  const [found, setFound] = useState(null);

  const context=React.useContext(PasteContext);

  useEffect(() => {

    setFound(context.pastes.find((p) => p._id === id));
  }, [id]);

  const copyText = () => {
    toast.success("Copied!", { duration: 700 });
    navigator.clipboard.writeText(found.content);
  };

  if (!found) return <p className="text-white p-8">Paste not found</p>;
  return (
    <div className="w-full max-w-200 h-[80vh] p-8 no-scroll py-4">
      <div className="flex flex-col text-white placeholder:text-white">
        <div className="text-[#222222] bg-[#d4d4d4] rounded py-3 px-5 w-full  mb-4">
          {found.title}
        </div>

        <div className="text-[#222222] bg-[#d4d4d4] relative  rounded py-3 px-5 text-sm h-126 ">
          <button
            onClick={copyText}
            className="absolute right-3 top-3 cursor-pointer rounded hover:text-[#e9e9e9] hover:bg-[#333333] text-[#222222] p-1"
          >
            <Copy size={20} />
          </button>
          {found.content}
        </div>
      </div>
    </div>
  );
};

export default pasteview;
