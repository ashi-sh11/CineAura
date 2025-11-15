import React from "react";
import { Link } from "react-router-dom";

const Sidenav = () => {
  return (
    <>
      <div className="w-[20vw] h-full border-r-2 border-zinc-400 p-8">
        <h1 className="text-2xl text-white font-semibold">
          <i class="text-red-300 mr-3 ri-movie-ai-fill"></i>
          <span>CineAura</span>
        </h1>
        <nav className=" flex flex-col gap-6 text-zinc-400 text-xl ">
          <h1 className="text-white font-semibold mt-10 mb-5">New Feed</h1>
          <Link className=" rounded-md hover:bg-[#9FB798] hover:text-white hover:p-3 duration-300">
            <i class="mr-2 ri-fire-fill"></i>
            Trending
          </Link>
          <Link className="rounded-md hover:bg-[#9FB798] hover:text-white hover:p-3 duration-300">
            <i class="mr-2 ri-star-fill"></i>
            Popular
          </Link>
          <Link className=" rounded-md hover:bg-[#9FB798] hover:text-white hover:p-3 duration-300">
            <i class="mr-2 ri-movie-2-ai-line"></i>
            Movies
          </Link>
          <Link className="rounded-md hover:bg-[#9FB798] hover:text-white hover:p-3 duration-300">
            <i class="mr-2 ri-slideshow-3-line"></i>
            TV Show
          </Link>
          <Link className=" rounded-md hover:bg-[#9FB798] hover:text-white hover:p-3 duration-300">
            <i class="mr-2 ri-user-line"></i>
            People
          </Link>
        </nav>
        <hr className="border-none h-[1px] bg-zinc-400 mt-5" />
        <nav className=" flex flex-col gap-6 text-zinc-400 text-xl ">
          <h1 className="text-white font-medium mt-5 ">Website Infomation</h1>
          <Link className="rounded-md hover:bg-[#9FB798] hover:text-white hover:p-3 duration-300">
            <i class="mr-2 ri-info-i"></i>
            About
          </Link>
          <Link className=" rounded-md hover:bg-[#9FB798] hover:text-white hover:p-3 duration-300">
            <i class="mr-2 ri-contacts-book-3-fill"></i>
            Contact Us
          </Link>
        </nav>
      </div>
    </>
  );
};

export default Sidenav;
