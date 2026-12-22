import axios from "axios";
import React, { useEffect, useState } from "react";
import { FaArrowLeftLong, FaArrowRightLong } from "react-icons/fa6";
import Card from "../card/Card";

function Flash() {
  const [time, setTime] = useState({
    days: 3,
    hours: 23,
    minutes: 19,
    seconds: 56,
  });
  useEffect(() => {
    const interval = setInterval(() => {
      setTime((prevTime) => {
        if (prevTime.seconds > 0) {
          return {
            ...prevTime,
            seconds: prevTime.seconds - 1,
          };
        }

        if (prevTime.minutes > 0) {
          return {
            ...prevTime,
            minutes: prevTime.minutes - 1,
            seconds: 59,
          };
        }
        if (prevTime.hours > 0) {
          return {
            ...prevTime,
            hours: prevTime.hours - 1,
            minutes: 59,
            seconds: 59,
          };
        }
        if (prevTime.days > 0) {
          return {
            ...prevTime,
            days: prevTime.days - 1,
            minutes: 59,
            seconds: 59,
            hours: 23,
          };
        }
        return prevTime;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const [data, setData] = useState([]);
  async function getData() {
    const res = await axios.get("/src/data/flash.json");
    const data = res.data;
    setData(data);
  }
  useEffect(() => {
    getData();
  }, []);

  // const [liked, setLiked] = useState(false);
  return (
    <div className="w-[79%] m-auto pt-[8%] pb-[5%] border-b border-black/20">
      <div className="flex gap-2 items-center">
        <div className="w-[16px] h-[32px] bg-red-600 rounded-[6px]"></div>
        <p className="text-red-600 font-[600] text-[12px]">Today's</p>
      </div>

      <div className="flex items-center justify-between mt-3">
        <div className="flex items-end gap-15">
          <h1 className="text-[30px] font-[600]">Flash Sales</h1>

          <div className="flex items-end gap-2">
            <div className="flex flex-col">
              <p className="text-[10px] font-[500]">Days</p>
              <p className="text-[24px] font-[700]">
                {String(time.days).padStart(2, "0")}
              </p>
            </div>

            <span className="text-red-600 text-[22px] font-bold pb-1">:</span>

            <div className="flex flex-col">
              <p className="text-[10px] font-[500]">Hours</p>
              <p className="text-[24px] font-[700]">
                {String(time.hours).padStart(2, "0")}
              </p>
            </div>

            <span className="text-red-600 text-[22px] font-bold pb-1">:</span>

            <div className="flex flex-col">
              <p className="text-[10px] font-[500]">Minutes</p>
              <p className="text-[24px] font-[700]">
                {String(time.minutes).padStart(2, "0")}
              </p>
            </div>

            <span className="text-red-600 text-[22px] font-bold pb-1">:</span>

            <div className="flex flex-col">
              <p className="text-[10px] font-[500]">Seconds</p>
              <p className="text-[24px] font-[700]">
                {String(time.seconds).padStart(2, "0")}
              </p>
            </div>
          </div>
        </div>

        <div className="flex gap-3">
          <div className="flex items-center justify-center w-[40px] h-[40px] rounded-full bg-[#F5F5F5] cursor-pointer">
            <FaArrowLeftLong />
          </div>

          <div className="flex items-center justify-center w-[40px] h-[40px] rounded-full bg-[#F5F5F5] cursor-pointer">
            <FaArrowRightLong />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-[3%]">
        {data.map((item) => (
          <Card key={item.id} item={item} />
        ))}
      </div>
      <div className="flex justify-center mt-10">
        <button className="bg-red-600 text-white px-12 py-4 rounded-md text-base font-medium hover:bg-[#E07575] transition-all duration-300">
          View All Products
        </button>
      </div>
    </div>
  );
}

export default Flash;
