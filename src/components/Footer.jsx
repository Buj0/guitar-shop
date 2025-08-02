import React from "react";
import VibeStorm from "../images/VibeStormLogo.png";
import mail from "../images/sms.png";
import locations from "../images/location.png";
import facebook from "../images/Facebook.png";
import twitter from "../images/Twitter.png";
import insta from "../images/Instagram.png";
import "../App.css";
function Footer() {
  return (
    <footer className="bg-[#EEEEEE] text-gray-700 mt-[40px] py-8 px-4 sm:px-6 lg:px-8">
      <div id="footer-div" className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start">
          <div className="mb-6 md:mb-0">
            <img className="w-[130px] h-[42px] mt-1" src={VibeStorm} alt="" />
            <div className="flex mt-7">
              <img src={mail} alt="" />
              <p className="mb-1">Emaily@VibeStrings.com</p>
            </div>
            <div className="flex  mt-3">
              <img src={locations} alt="" />
              <p>San Francisco</p>
            </div>
          </div>

          <div className="flex gap-40">
            <div>
              <p
                style={{ fontFamily: "Satoshi", fontWeight: 700 }}
                className="text-[#121212]  text-sm  uppercase tracking-wider mb-4"
              >
                PAGES
              </p>
              <ul className="space-y-2">
                <li>
                  <a href="#" className="hover:text-gray-900">
                    Store
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-gray-900">
                    Collections
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-gray-900">
                    Support
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <p
                style={{ fontFamily: "Satoshi", fontWeight: 700 }}
                className="text-[#121212] text-sm font-semibold uppercase tracking-wider mb-4"
              >
                PRODUCT
              </p>
              <ul className="space-y-2">
                <li>
                  <a href="#" className="hover:text-gray-900">
                    Terms
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-gray-900">
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-gray-900">
                    Copyright
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <p
                style={{ fontFamily: "Satoshi", fontWeight: 700 }}
                className="text-[#121212] text-sm font-semibold uppercase tracking-wider mb-4"
              >
                FOLLOW US
              </p>
              <ul className="space-y-2 flex items-center justify-center">
                <li>
                  <a href="#" className="hover:text-gray-900">
                    <img
                      className="w-[30px] h-8 mt-[10px]"
                      src={facebook}
                      alt=""
                    />
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-gray-900">
                    <img
                      className="w-[30px] h-[40px] mt-1"
                      src={twitter}
                      alt=""
                    />
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-gray-900">
                    <img className="w-[30px] h-9 mt-1" src={insta} alt="" />
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      <div
        id="copyright"
        className="mt-8 pt-8  border-gray-200 text-center md:text-left"
      >
        <p className="text-center">© 2022 Copyright.VibeStrings</p>
      </div>
    </footer>
  );
}

export default Footer;
