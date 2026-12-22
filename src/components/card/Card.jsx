import React, { useState } from "react";
import { CiHeart } from "react-icons/ci";
import { FaHeart } from "react-icons/fa";
import { IoEyeOutline } from "react-icons/io5";
import { Link } from "react-router-dom";

function Card({ item }) {
  const [liked, setLiked] = useState(false);

  return (
    <div className="group bg-white rounded-md overflow-hidden transition-all duration-300 hover:-translate-y-1">
      <div className="relative h-[210px] bg-gray-100 flex items-center justify-center">
        {item.isNew ? (
          <span className="absolute top-3 left-3 bg-green-500 text-white text-xs px-3 py-1 rounded">
            NEW
          </span>
        ) : item.discount ? (
          <span className="absolute top-3 left-3 bg-red-600 text-white text-xs px-3 py-1 rounded">
            -{item.discount}%
          </span>
        ) : null}

        <div className="absolute top-3 right-3 flex flex-col gap-3">
          <button
            onClick={() => setLiked(!liked)}
            className={`w-8 h-8 bg-white rounded-full flex items-center justify-center ${
              liked ? "text-red-600" : "text-black"
            }`}
          >
            {liked ? <FaHeart /> : <CiHeart />}
          </button>

          <Link to={`/detail/${item.id}`} state={{ item }}>
            <button className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
              <IoEyeOutline />
            </button>
          </Link>
        </div>

        <img
          src={item.image}
          alt={item.name}
          className="w-[70%] h-[70%] object-contain"
        />
        <button className="absolute bottom-0 left-0 w-full bg-black text-white py-2 text-sm rounded-b-md font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300 ">
          Add To Cart
        </button>
      </div>

      <div className="py-3">
        <h3 className="text-[14px] font-[550] text-gray-900 mb-2">
          {item.name}
        </h3>

        <div className="flex items-center font-bold gap-3 mb-2">
          <span className="text-red-600 text-[15px]">${item.price}</span>

          {item.oldPrice && (
            <del className="text-gray-400 text-[15px]">${item.oldPrice}</del>
          )}
        </div>

        <div className="flex items-center gap-2">
          <div className="flex text-yellow-400 text-lg">
            {"★".repeat(item.rating)}
            {"☆".repeat(5 - item.rating)}
          </div>

          <span className="text-gray-500 text-sm">({item.reviews})</span>
        </div>
      </div>
    </div>
  );
}

export default Card;
