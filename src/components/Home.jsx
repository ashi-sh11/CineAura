import React from "react";
import Sidenav from "./templates/Sidenav";
import Topnav from "./templates/Topnav";

function Home() {
  document.title = "CineAura | Home Page";
  return (
    <div className="flex">
      <Sidenav />
      <div className="">
        <Topnav />
      </div>
    </div>
  );
}

export default Home;
