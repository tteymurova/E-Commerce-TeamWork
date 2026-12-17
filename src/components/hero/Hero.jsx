import React, { useEffect, useState } from "react";
import { FaApple } from "react-icons/fa";
import { IoIosArrowForward } from "react-icons/io";
import slides from "../../data/slider.json";

function Hero() {
  const [activeSlide, setActiveSlide] = useState(0);

  const currentSlide = slides[activeSlide];

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-[80%] m-auto grid grid-cols-[1fr_3fr]">
      <div className="sidebar w-[180px] border-r pt-[6%] border-black/20">
        <ul className="leading-[36px] font-['Poppins'] pr-3 tracking-[0.5px] text-[14px]">
          <li className="flex items-center justify-between">
            Woman’s Fashion <IoIosArrowForward />
          </li>
          <li className="flex items-center justify-between">
            Men’s Fashion <IoIosArrowForward />
          </li>
          <li>Electronics</li>
          <li>Home & Lifestyle</li>
          <li>Medicine</li>
          <li>Sports & Outdoor</li>
          <li>Baby’s & Toys</li>
          <li>Groceries & Pets</li>
          <li>Health & Beauty</li>
        </ul>
      </div>

      <div className="pl-7 pt-5">
        <div className="relative bg-black text-white h-[300px] flex items-center overflow-hidden">
          <div
            key={currentSlide.id + "-text"}
            className="pl-12 z-10 animate-[fadeIn_0.7s_ease-in-out]"
          >
            <div className="flex items-center gap-4 mb-5">
              <FaApple className="text-[38px]" />
              <p className="text-sm">{currentSlide.subtitle}</p>
            </div>

            <h1 className="text-[40px] font-semibold leading-[1.2] mb-6">
              {currentSlide.title}
              <br />
              {currentSlide.title2}
            </h1>

            <div className="flex items-center gap-2">
              <p className="text-sm border-b border-white pb-1 cursor-pointer">
                Shop Now
              </p>
              <IoIosArrowForward />
            </div>
          </div>

          <div className="absolute right-0 top-0 w-[48%] h-full flex items-center">
            <img
              key={currentSlide.id}
              src={currentSlide.image}
              alt="iPhone"
              className="w-full h-[90%] object-contain animate-[fadeIn_0.7s_ease-in-out]"
            />
          </div>

          <div className="absolute bottom-3 left-[45%] flex items-center gap-2">
            {slides.map((item, index) => (
              <span
                key={item.id}
                className={`w-2.5 h-2.5 rounded-full cursor-pointer ${
                  activeSlide === index
                    ? "bg-red-500 border-2 border-white"
                    : "bg-gray-500"
                }`}
                onClick={() => setActiveSlide(index)}
              ></span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Hero;
