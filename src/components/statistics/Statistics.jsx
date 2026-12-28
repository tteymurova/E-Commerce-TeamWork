
import React from "react";
import {
  FaStore,
  FaDollarSign,
  FaBagShopping,
  FaSackDollar,
} from "react-icons/fa6";

function Statistics() {
  const stats = [
    {
      id: 1,
      icon: <FaStore />,
      number: "10.5k",
      text: "Sallers active our site",
    },
    {
      id: 2,
      icon: <FaDollarSign />,
      number: "33k",
      text: "Monthly Product Sale",
    },
    {
      id: 3,
      icon: <FaBagShopping />,
      number: "45.5k",
      text: "Customer active in our site",
    },
    {
      id: 4,
      icon: <FaSackDollar />,
      number: "25k",
      text: "Anual gross sale in our site",
    },
  ];

  return (
    <div className="w-[83%] m-auto py-10">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {stats.map((item) => (
          <div
            key={item.id}
            className=" group h-[160px] w-[17vw] border-[1.5px] border-gray-300 rounded-sm flex flex-col items-center justify-center gap-2 bg-white text-black hover:bg-[#DB4444] hover:text-white hover:border-[#DB4444] hover:shadow-md transition-all duration-300 cursor-pointer"
          >
            <div className="w-[52px] h-[52px] rounded-full flex items-center justify-center bg-[#BDBDBD] group-hover:bg-[#EFA5A5]">
              <div className="w-[40px] h-[40px] rounded-full flex items-center justify-center text-[20px] bg-black text-white group-hover:bg-white group-hover:text-black">
                {item.icon}
              </div>
            </div>

            <h2 className="text-[23px] font-bold tracking-wide">
              {item.number}
            </h2>

            <p className="text-[11px]">
              {item.text}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Statistics;
