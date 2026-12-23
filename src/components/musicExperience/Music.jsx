import React, { useEffect, useState } from "react";

const speaker =
  "data:image/webp;base64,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";

function Music() {
  const [time, setTime] = useState({
    days: 5,
    hours: 23,
    minutes: 59,
    seconds: 35,
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setTime((prev) => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        }
        if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        }
        if (prev.hours > 0) {
          return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        }
        if (prev.days > 0) {
          return { days: prev.days - 1, hours: 23, minutes: 59, seconds: 59 };
        }
        return prev;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const timer = [
    { label: "Hours", value: time.hours },
    { label: "Days", value: time.days },
    { label: "Minutes", value: time.minutes },
    { label: "Seconds", value: time.seconds },
  ];

  return (
    <div className="w-[80%] m-auto pt-[8%]">
      <div className="relative bg-black flex flex-col-reverse md:flex-row md:items-center md:h-[500px] overflow-hidden">
        <div className="relative z-10 px-6 pb-10 md:px-14 md:pb-0">
          <p className="text-[#00FF66] text-[16px] font-[600]">Categories</p>

          <h1 className="text-white text-[30px] md:text-[44px] font-[600] leading-tight md:leading-[60px] tracking-[1px] mt-6 md:mt-8">
            Enhance Your <br />
            Music Experience
          </h1>

          <div className="flex gap-2 md:gap-6 mt-6 md:mt-8">
            {timer.map((item) => (
              <div
                key={item.label}
                className="w-[54px] h-[54px] md:w-[62px] md:h-[62px] shrink-0 rounded-full bg-white flex flex-col items-center justify-center"
              >
                <p className="text-[14px] md:text-[16px] font-[600] leading-5">
                  {String(item.value).padStart(2, "0")}
                </p>
                <p className="text-[9px] md:text-[11px] leading-[18px]">{item.label}</p>
              </div>
            ))}
          </div>

          <button className="bg-[#00FF66] text-white w-[171px] h-[56px] rounded-[4px] text-[16px] font-[500] mt-8 md:mt-10 cursor-pointer hover:bg-[#00e65c] transition-all duration-300">
            Buy Now!
          </button>
        </div>

        <div className="relative md:absolute md:right-0 md:top-0 md:h-full">
          <img
            src={speaker}
            alt="JBL Speaker"
            className="w-full md:w-auto md:h-full object-contain"
          />
          <div className="hidden md:block absolute left-0 inset-y-0 w-24 bg-linear-to-r from-black to-transparent pointer-events-none"></div>
          <div className="md:hidden absolute bottom-0 inset-x-0 h-16 bg-linear-to-t from-black to-transparent pointer-events-none"></div>
        </div>
      </div>
    </div>
  );
}

export default Music;