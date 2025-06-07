import React from "react";
import "../../styles/loader.css";

const Loader = () => {
  return (
    <div className="w-full h-screen fixed z-[9999999999] bg-black/80 left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 flex items-center justify-center">
      <span className="loader"></span>
    </div>
  );
};

export default Loader;
