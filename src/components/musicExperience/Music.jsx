import React, { useEffect, useState } from "react";

function Music() {
  const [days, setDays] = useState(5);
  const [hours, setHours] = useState(23);
  const [minutes, setMinutes] = useState(59);
  const [seconds, setSeconds] = useState(35);

  useEffect(() => {
    const a = setTimeout(() => {
      if (seconds > 0) {
        setSeconds(seconds - 1);
      } else if (minutes > 0) {
        setMinutes(minutes - 1);
        setSeconds(59);
      } else if (hours > 0) {
        setHours(hours - 1);
        setMinutes(59);
        setSeconds(59);
      } else if (days > 0) {
        setDays(days - 1);
        setHours(23);
        setMinutes(59);
        setSeconds(59);
      }
    }, 1000);

    return () => clearTimeout(a);
  }, [days, hours, minutes, seconds]);

  return (
    <div className="music w-[83%] m-auto mt-[8%]">
      <div className="bg-black relative overflow-hidden w-full h-[34.72vw]">
        <img src="/Music/blur.png" alt="" className="absolute right-0 top-0 w-[56.8vw] h-[34.72vw]" />
        <img src="/Music/jbl.png" alt="jbl" className="absolute left-[37.7vw] top-[5.76vw] w-[39.44vw] h-[22.92vw]" />

        <div className="absolute left-[3.89vw] top-[4.79vw]">
          <p className="text-[#00FF66] text-[1.11vw] leading-[1.39vw] font-semibold">Categories</p>
          <h1 className="text-white text-[3.33vw] leading-[4.17vw] font-semibold tracking-[0.13vw] mt-[2.22vw]">
            Enhance Your <br /> Music Experience
          </h1>

          <div className="flex gap-[1.67vw] mt-[2.22vw]">
            <div className="bg-white rounded-full w-[4.31vw] h-[4.31vw] flex flex-col items-center justify-center pt-[0.2vw]">
              <p className="text-[1.11vw] leading-[1.39vw] font-semibold">{hours < 10 ? "0" + hours : hours}</p>
              <p className="text-[0.76vw] leading-[1.25vw] mt-[-0.28vw]">Hours</p>
            </div>
            <div className="bg-white rounded-full w-[4.31vw] h-[4.31vw] flex flex-col items-center justify-center pt-[0.2vw]">
              <p className="text-[1.11vw] leading-[1.39vw] font-semibold">{days < 10 ? "0" + days : days}</p>
              <p className="text-[0.76vw] leading-[1.25vw] mt-[-0.28vw]">Days</p>
            </div>
            <div className="bg-white rounded-full w-[4.31vw] h-[4.31vw] flex flex-col items-center justify-center pt-[0.2vw]">
              <p className="text-[1.11vw] leading-[1.39vw] font-semibold">{minutes < 10 ? "0" + minutes : minutes}</p>
              <p className="text-[0.76vw] leading-[1.25vw] mt-[-0.28vw]">Minutes</p>
            </div>
            <div className="bg-white rounded-full w-[4.31vw] h-[4.31vw] flex flex-col items-center justify-center pt-[0.2vw]">
              <p className="text-[1.11vw] leading-[1.39vw] font-semibold">{seconds < 10 ? "0" + seconds : seconds}</p>
              <p className="text-[0.76vw] leading-[1.25vw] mt-[-0.28vw]">Seconds</p>
            </div>
          </div>

          <button className="bg-[#00FF66] text-white w-[11.88vw] h-[3.89vw] rounded-[0.28vw] text-[1.11vw] font-medium mt-[2.78vw] cursor-pointer">
            Buy Now!
          </button>
        </div>
      </div>
    </div>
  );
}

export default Music;
