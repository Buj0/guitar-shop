import React from "react";
import Butterfly from "../images/Butterfly.png";
import Logo from "../images/VibeStrings.png";
import GuitarImage from "../images/Guitar.png";
import { useTranslation } from "react-i18next";
function Home1stSct() {
  const { t } = useTranslation();
  return (
    <div>
      <div className="flex items-center justify-start m-[50px] ml-20">
        <img className="w-[22px] h-[22px]" src={Butterfly} alt="" />
        <img className="w-[90px] h-[22px] mt-1" src={Logo} alt="" />
      </div>
      <div className="w-full flex justify-center sm:justify-start px-4 mt-[150px] mb-[300px]">
        <div className="max-w-[450px] text-center sm:text-left sm:ml-[30px]">
          <p
            className="text-center font-bold text-[46px] leading-tight"
            style={{ fontFamily: "Satoshi" }}
          >
            {t("homePage.title")}
            <br />
            <span className="text-[#FF6428]">
              {t("homePage.guitarText")} 
            </span>
             {t("homePage.meCilesiTeLarte")}
          </p>
          <p className="mt-4 text-center">{t("homePage.explore50K")}</p>
        </div>
      </div>

      <img
        style={{ position: "absolute", top: 0, right: 0 }}
        className="hidden lg:block md:max-w-[512px] lg:max-w-[576px] mx-auto"
        src={GuitarImage}
        alt=""
      />
    </div>
  );
}

export default Home1stSct;
