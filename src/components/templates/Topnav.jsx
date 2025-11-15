import React, { useState } from "react";
import { Link } from "react-router-dom";

const Topnav = () => {
  const [query, setquery] = useState("");
  console.log(query);

  return (
    <div className="w-[60vw] h-[8vh] text-zinc-400 flex items-center justify-start ml-[18%]">
      <i class="text-2xl ri-seo-line"></i>
      <input
        onChange={(e) => setquery(e.target.value)}
        value={query}
        className="w-[70%] m-4 p-2 border-e border-b border-l rounded-3xl text-xl outline-none  bg-transparent"
        type="text"
        placeholder="Search Anything"
      />
      {query.length > 0 && (
        <i
          onClick={() => setquery("")}
          class="text-2xl ri-close-circle-line"
        ></i>
      )}
      <div className="absolute overflow-auto w-[45%] max-h-[50vh] bg-zinc-100 top-[15%]">
        <Link className=" hover:text-white hover:bg-[#9FB798] duration-300 text-zinc-600 font-semibold w-[100%] p-10 flex items-center justify-start border-b-2 border-zinc-400">
          <img src="" alt="" />
          <span>Hello EveryOne</span>
        </Link>
      </div>
    </div>
  );
};
export default Topnav;
