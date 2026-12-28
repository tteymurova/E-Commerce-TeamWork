import React from "react";
import { CiTwitter } from "react-icons/ci";
import { FaInstagram } from "react-icons/fa";
import { RiLinkedinLine } from "react-icons/ri";

function TeamMembers() {
  const team = [
    {
      id: 1,
      image: "/Team/erkeksus1.png",
      name: "Tom Cruise",
      work: "Founder & Chairman",
      icon1: <CiTwitter />,
      icon2: <FaInstagram />,
      icon3: <RiLinkedinLine />,
    },
    {
      id: 2,
      image: "/Team/diva.png",
      name: "Emma Watson",
      work: "Managing Director",
      icon1: <CiTwitter />,
      icon2: <FaInstagram />,
      icon3: <RiLinkedinLine />,
    },
    {
      id: 3,
      image: "/Team/erkeksus2.png",
      name: "Will Smith",
      work: "Product Designer",
      icon1: <CiTwitter />,
      icon2: <FaInstagram />,
      icon3: <RiLinkedinLine />,
    },
  ];
  return (
    <>
      <div className="container mb-[100px] mt-[80px] w-[83%] m-auto">
        <div className="cards  flex w-[100%] justify-between">
        {team.map((item) => (
          <div className="card flex flex-col gap-1" key={item.id}>
            <img className="w-[92%]" src={item.image} alt={item.name} />
            <h1 className="mt-[20px] font-semibold text-[20px]">{item.name}</h1>
            <p className="text-[13px]">{item.work}</p>
            <div className="icons flex gap-1.5">
              {item.icon1}
              {item.icon2}
              {item.icon3}
            </div>
          </div>
        ))}
        
      </div>
      <div className="flex justify-center items-center gap-2 mt-8">
          <span className="w-[8px] h-[8px] rounded-full bg-gray-300"></span>
          <span className="w-[8px] h-[8px] rounded-full bg-gray-300"></span>
          <span className="w-[8px] h-[8px] rounded-full bg-[#DB4444] ring-2 ring-gray-300 ring-offset-1"></span>
          <span className="w-[8px] h-[8px] rounded-full bg-gray-300"></span>
          <span className="w-[8px] h-[8px] rounded-full bg-gray-300"></span>
        </div>
      </div>
    </>
  );
}

export default TeamMembers;
