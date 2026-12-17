import React, { useState } from "react";
import { MdOutlineKeyboardArrowDown } from "react-icons/md";
import { IoIosSearch } from "react-icons/io";
import { CiHeart } from "react-icons/ci";
import { SlBasket } from "react-icons/sl";
import { Link, NavLink } from "react-router-dom";

function Navbar() {
  const [languageOpen, setLanguageOpen] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState("English");
  return (
    <div className="border-b border-black/20">
      <div className="bg-black text-white h-[28px]">
        <div className="w-[80%] mx-auto h-full grid grid-cols-[1fr_2fr_1fr] items-center">
          <div></div>

          <p className="text-[10px] tracking-[0.5px] font-[300] whitespace-nowrap ml-[-4px]">
            Summer Sale For All Swim Suits And Free Express Delivery - OFF 50%!{" "}
            <span className=" text-[10px] font-semibold underline cursor-pointer ml-[7px]">
              ShopNow
            </span>
          </p>

          <div className="relative flex justify-end">
            <button
              onClick={() => setLanguageOpen(!languageOpen)}
              className="flex items-center gap-1 text-[11px] cursor-pointer"
            >
              {selectedLanguage}
              <MdOutlineKeyboardArrowDown className="text-sm" />
            </button>

            {languageOpen && (
              <div className="absolute top-6 right-0 w-[50px] bg-white text-black  rounded-md border z-50">
                <ul className="text-[10px]">
                  <li
                    onClick={() => {
                      setSelectedLanguage("English");
                      setLanguageOpen(false);
                    }}
                    className="px-3 py-2 hover:bg-gray-100 cursor-pointer"
                  >
                    Eng
                  </li>

                  <li
                    onClick={() => {
                      setSelectedLanguage("Aze");
                      setLanguageOpen(false);
                    }}
                    className="px-3 py-2 hover:bg-gray-100 cursor-pointer"
                  >
                    Aze
                  </li>

                  <li
                    onClick={() => {
                      setSelectedLanguage("Ru");
                      setLanguageOpen(false);
                    }}
                    className="px-3 py-2 hover:bg-gray-100 cursor-pointer"
                  >
                    Ru
                  </li>
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="w-[80%] mx-auto h-[65px] grid grid-cols-[1fr_2fr_1fr] items-center">
        <h1 className="font-bold text-[20px]">Exclusive</h1>

        <ul className="flex items-center gap-7 tracking-[0.5px]  text-[11px]">
          <li>
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                `pb-1 border-b transition-all ${
                  isActive ? "border-black" : "border-transparent"
                }`
              }
            >
              Home
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/contact"
              className={({ isActive }) =>
                `pb-1 border-b transition-all ${
                  isActive ? "border-black" : "border-transparent"
                }`
              }
            >
              Contact
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/about"
              className={({ isActive }) =>
                `pb-1 border-b transition-all ${
                  isActive ? "border-black" : "border-transparent"
                }`
              }
            >
              About
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/signup"
              className={({ isActive }) =>
                `pb-1 border-b transition-all ${
                  isActive ? "border-black" : "border-transparent"
                }`
              }
            >
              Sign Up
            </NavLink>
          </li>
        </ul>

        <div className="flex items-center justify-end gap-4">
          <form className="relative flex items-center">
            <input
              className="w-[180px] h-[28px] pl-3 pr-8 rounded-sm bg-gray-100 text-[10px] outline-none"
              type="text"
              placeholder="What are you looking for?"
            />

            <IoIosSearch className="absolute right-2 text-[16px] cursor-pointer" />
          </form>

          <div className="flex items-center gap-3 text-[20px]">
            <Link to="/wishlist">
              <CiHeart className="cursor-pointer" />
            </Link>

            <Link to="/basket">
              <SlBasket className="cursor-pointer" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Navbar;
