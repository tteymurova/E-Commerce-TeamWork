
import React, { useState } from "react";
import { useLocation } from "react-router-dom";
import { CiHeart } from "react-icons/ci";
import { FaHeart } from "react-icons/fa";
import { FiTruck, FiRefreshCw } from "react-icons/fi";

function Detailing() {
  const location = useLocation();
  const item = location.state?.item;

  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedColor, setSelectedColor] = useState("");
  const [selectedSize, setSelectedSize] = useState("XS");
  const [quantity, setQuantity] = useState(1);
  const [liked, setLiked] = useState(false);


  const sizes = ["XS", "S", "M", "L", "XL"];

  const colorMap = {
    aciqred: "#FB1314",
    red: "#DB4444",
    sari: "#EEFF61",
    qara: "#000000",
    yasil: "#184A48",
  };

  const images =
    item.images && item.images.length > 0
      ? item.images
      : Array(4).fill(item.image);

  return (
    <div className="w-[84%] m-auto py-[5%]">

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_2.5fr_2fr] gap-6">

        <div className="flex lg:flex-col gap-3">
          {images.slice(0, 4).map((img, index) => (
            <div
              key={index}
              onClick={() => setSelectedImage(index)}
              className={`w-[140px] h-[115px] bg-[#F5F5F5] rounded-md flex items-center justify-center cursor-pointer border-[2px] ${
                selectedImage === index
                  ? "border-[#DB4444]"
                  : "border-transparent"
              }`}
            >
              <img
                src={img}
                alt={item.name}
                className="w-[80%] h-[85%] object-contain"
              />
            </div>
          ))}
        </div>

        <div className="h-[500px] w-[100%] bg-[#F5F5F5] rounded-md flex items-center justify-center">
          <img
            src={images[selectedImage]}
            alt={item.name}
            className="w-[85%] h-[85%] object-contain"
          />
        </div>

        <div className="flex flex-col gap-4">

          <h1 className="text-[23px] font-semibold">
            {item.name}
          </h1>

          <div className="flex items-center gap-3">
            <div className="flex text-yellow-400 text-lg">
              {"★".repeat(item.rating)}
              <span className="text-gray-300">
                {"★".repeat(5 - item.rating)}
              </span>
            </div>

            <span className="text-gray-500 text-[12px]">
              ({item.reviews} Reviews)
            </span>

            <span className="text-gray-300">|</span>

            <span className="text-green-400 text-[12px]">
              In Stock
            </span>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-[22px]">
              ${Number(item.price).toFixed(2)}
            </span>

            {item.oldPrice && (
              <del className="text-gray-400 text-[16px]">
                ${Number(item.oldPrice).toFixed(2)}
              </del>
            )}
          </div>

          <p className="text-[13px] leading-6 text-gray-700">
            {item.name} - {item.description}
          </p>

          <div className="border-b border-black/30"></div>

          {item.color && item.color.length > 0 && (
            <div className="flex items-center gap-4">
              <p className="text-[18px]">Colours:</p>

              <div className="flex items-center gap-3">
                {item.color.map((color, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedColor(color)}
                    title={color}
                    className={`w-[17px] h-[17px] rounded-full border border-gray-300 ${
                      selectedColor === color
                        ? "ring-2 ring-black ring-offset-2"
                        : ""
                    }`}
                    style={{
                      backgroundColor: colorMap[color] || color,
                    }}
                  />
                ))}
              </div>
            </div>
          )}

          <div className="flex items-center gap-5">
            <p className="text-[18px]">Size:</p>

            <div className="flex items-center gap-2">
              {sizes.map((size) => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`w-[35px] h-[35px] rounded border text-[12px] font-medium transition-all ${
                    selectedSize === size
                      ? "bg-[#DB4444] text-white border-[#DB4444]"
                      : "border-gray-400 hover:bg-[#DB4444] hover:text-white"
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-3 mt-1">

            <div className="flex items-center border border-gray-400 rounded overflow-hidden h-[40px]">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="w-[38px] h-full hover:bg-[#DB4444] hover:text-white"
              >
                −
              </button>

              <span className="w-[48px] text-center border-x border-gray-400">
                {quantity}
              </span>

              <button
                onClick={() => setQuantity(quantity + 1)}
                className="w-[38px] h-full bg-[#DB4444] text-white"
              >
                +
              </button>
            </div>

            <button className="flex-1 h-[40px] bg-[#DB4444] text-white rounded text-[14px] hover:bg-red-700 transition">
              Buy Now
            </button>

            <button
              onClick={() => setLiked(!liked)}
              className="w-[40px] h-[40px] border border-gray-400 rounded flex items-center justify-center text-[21px]"
            >
              {liked ? (
                <FaHeart className="text-[#DB4444]" />
              ) : (
                <CiHeart />
              )}
            </button>

          </div>

          <div className="border border-gray-400 rounded-md mt-4">

            <div className="flex items-center gap-4 p-4">
              <FiTruck className="text-[30px]" />

              <div>
                <h3 className="font-medium text-[14px]">
                  Free Delivery
                </h3>

                <p className="text-[11px] underline mt-1 cursor-pointer">
                  Enter your postal code for Delivery Availability
                </p>
              </div>
            </div>

            <div className="border-t border-gray-400"></div>

            <div className="flex items-center gap-4 p-4">
              <FiRefreshCw className="text-[27px]" />

              <div>
                <h3 className="font-medium text-[14px]">
                  Return Delivery
                </h3>

                <p className="text-[11px] mt-1">
                  Free 30 Days Delivery Returns.{" "}
                  <span className="underline cursor-pointer">
                    Details
                  </span>
                </p>
              </div>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
}

export default Detailing;
