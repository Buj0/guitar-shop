import React from "react";
import SmoothBrowsinImg from "../images/category-2.png";
import EasyDeliveryImg from "../images/group.png";
import SwiftPaymentsImg from "../images/empty-wallet-tick.png";
import "../App.css";
import { useTranslation } from "react-i18next";

function WhyVibeString() {
  const { t } = useTranslation();

  const VibeString = [
    {
      id: 1,
      image: SmoothBrowsinImg,
      mainText: `${t("homePage.smoothBrowsing")}`,
      subText: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    },
    {
      id: 2,
      image: EasyDeliveryImg,
      mainText: `${t("homePage.easyDelivery")}`,
      subText: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    },
    {
      id: 3,
      image: SwiftPaymentsImg,
      mainText: `${t("homePage.swiftPayments")}`,
      subText: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    },
  ];
  return (
    <div
      id="paddingDiv"
      className="mt-[100px] bg-black pb-[80px] pt-[80px] pt-[100px]"
    >
      <p
        className=" text-white text-center font-bold text-[46px] leading-tight"
        style={{ fontFamily: "Satoshi" }}
      >
        {t("homePage.whyTry")}
        <span className="text-[#FF6428]"> VibeStrings</span>
      </p>

      <div className="flex align-center justify-between m-[50px]">
        {VibeString.map((item) => (
          <div
            className="flex flex-col items-center justify-between w-[230px]"
            key={item.id}
          >
            <div
              style={{
                backgroundColor: "#262626",
                padding: "20px",
                borderRadius: 20,
              }}
            >
              <img className="w-[28.67px]" src={item.image} alt="" />
            </div>
            <p
              style={{ fontFamily: "Satoshi" }}
              className="text-white font-bold mt-[40px] text-lg"
            >
              {item.mainText}
            </p>
            <p className="text-center text-[#666666] mt-2">{item.subText}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default WhyVibeString;
