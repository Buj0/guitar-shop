import React from "react";
import App from "../images/App.png";
import AppIcon from "../images/AppIcon.png";

export default function AppInstall() {
  return (
    <div className="flex flex-wrap justify-center items-center">
      <img
        className="w-[200px] sm:w-[300px] md:w-[400px]"
        src={AppIcon}
        alt=""
      />
      <img className="w-[400px] sm:w-[500px] md:w-[600px]" src={App} alt="" />
    </div>
  );
}
