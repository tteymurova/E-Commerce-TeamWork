
import React from "react";
import { FaArrowLeftLong, FaArrowRightLong } from "react-icons/fa6";

function Categories() {
  return (
    <>
      <div className="w-[83%] m-auto pt-[5%]">
        <div className="flex gap-2 items-center">
          <div className="w-4 h-8 bg-[#DB4444] rounded-md"></div>
          <p className="text-[#DB4444] font-semibold text-[12px]">
            Categories
          </p>
        </div>

        <div className="flex items-center justify-between mt-3">
          <div className="flex items-end gap-15">
            <h1 className="text-[28px] font-semibold">
              Browse By Category
            </h1>
          </div>

          <div className="flex gap-3">
            <div className="flex items-center justify-center w-10 h-10 rounded-full bg-[#F5F5F5] cursor-pointer">
              <FaArrowLeftLong />
            </div>

            <div className="flex items-center justify-center w-[40px] h-[40px] rounded-full bg-[#F5F5F5] cursor-pointer">
              <FaArrowRightLong />
            </div>
          </div>
        </div>

        <div className="mt-[7vh] flex justify-between">

          <div className="group w-[150px] h-[140px] gap-[10px] rounded-[4px] border-[1.5px] flex flex-col items-center justify-center border-black/20 hover:bg-[#DB4444] hover:text-white hover:border-[#DB4444] transition-all duration-300 cursor-pointer">
            <svg
              className="w-10 h-10 group-hover:text-white"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            >
              <rect x="6" y="2" width="12" height="20" rx="2" />
              <path d="M11 18h2" />
            </svg>
            <p className="text-[15px]">Phones</p>
          </div>

          <div className="group w-[150px] h-[140px] gap-[10px] rounded-[4px] border-[1.5px] flex flex-col items-center justify-center border-black/20 hover:bg-[#DB4444] hover:text-white hover:border-[#DB4444] transition-all duration-300 cursor-pointer">
            <svg
              className="w-10 h-10 group-hover:text-white"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            >
              <rect x="2" y="3" width="20" height="14" rx="2" />
              <path d="M8 21h8M12 17v4" />
            </svg>
            <p className="text-[15px]">Computer</p>
          </div>

          <div className="group w-[150px] h-[140px] gap-[10px] rounded-[4px] border-[1.5px] flex flex-col items-center justify-center border-black/20 hover:bg-[#DB4444] hover:text-white hover:border-[#DB4444] transition-all duration-300 cursor-pointer">
            <svg
              className="w-10 h-10 group-hover:text-white"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            >
              <rect x="6" y="6" width="12" height="12" rx="3" />
              <path d="M9 2h6v4H9zM9 18h6v4H9z" />
            </svg>
            <p className="text-[15px]">SmartWatch</p>
          </div>

          <div className="group w-[150px] h-[140px] gap-[10px] rounded-[4px] border-[1.5px] flex flex-col items-center justify-center border-black/20 hover:bg-[#DB4444] hover:text-white hover:border-[#DB4444] transition-all duration-300 cursor-pointer">
            <svg
              className="w-10 h-10 group-hover:text-white"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            >
              <path d="M4 7h4l2-3h4l2 3h4a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2z" />
              <circle cx="12" cy="13" r="4" />
            </svg>
            <p className="text-[15px]">Camera</p>
          </div>

          <div className="group w-[150px] h-[140px] gap-[10px] rounded-[4px] border-[1.5px] flex flex-col items-center justify-center border-black/20 hover:bg-[#DB4444] hover:text-white hover:border-[#DB4444] transition-all duration-300 cursor-pointer">
            <svg
              className="w-10 h-10 group-hover:text-white"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            >
              <path d="M3 14v-3a9 9 0 0 1 18 0v3" />
              <rect x="3" y="12" width="5" height="9" rx="2" />
              <rect x="16" y="12" width="5" height="9" rx="2" />
            </svg>
            <p className="text-[15px]">HeadPhones</p>
          </div>

          <div className="group w-[150px] h-[140px] gap-[10px] rounded-[4px] border-[1.5px] flex flex-col items-center justify-center border-black/20 hover:bg-[#DB4444] hover:text-white hover:border-[#DB4444] transition-all duration-300 cursor-pointer">
            <svg
              className="w-10 h-10 group-hover:text-white"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            >
              <path d="M6 8h12a4 4 0 0 1 4 4l-1 6a2 2 0 0 1-3 1l-3-3H9l-3 3a2 2 0 0 1-3-1l-1-6a4 4 0 0 1 4-4z" />
              <path d="M7 11v4M5 13h4M16 12h.01M19 14h.01" />
            </svg>
            <p className="text-[15px]">Gaming</p>
          </div>

        </div>

        <div className="border-b border-black/20 mt-[50px]"></div>
      </div>
    </>
  );
}

export default Categories;
