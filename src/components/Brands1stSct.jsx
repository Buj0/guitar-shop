import React from "react";
import Butterfly from "../images/Butterfly.png";
import Logo from "../images/VibeStrings.png";
import GradientShape from '../images/GradientShape.png'
import { useTranslation } from "react-i18next";

function Brands1stSct() {
    const { t } = useTranslation();
  
  return (
    <div>
      <div className="flex items-center justify-start m-[20px] ml-20">
        <img className="w-[22px] h-[22px]" src={Butterfly} alt="" />
        <img className="w-[90px] h-[22px] mt-1" src={Logo} alt="" />
      </div>
      <div className="w-full flex justify-center sm:justify-start px-4 mt-[100px] mb-[300px]">
        <div className="max-w-[450px] text-center sm:text-left sm:ml-[30px]">
          <p
            className="font-bold text-[46px] leading-tight text-center"
            style={{ fontFamily: "Satoshi" }}
          >
          {t("brandPage.playLikeA")}
            <span className="text-[#FF6428]"> Rock star</span>
          </p>
          <p className="mt-4 text-center">
          {t("brandPage.brandExplaination")}
          </p>
        </div>
      </div>

      <img
        style={{ position: "absolute", top: 0, right: 0 }}
        className="hidden lg:block md:max-w-[512px] lg:max-w-[576px] mx-auto"
        src={GradientShape}
        alt=""
      />
    </div>
  );
}

export default Brands1stSct;
