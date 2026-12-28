import React, { useState } from 'react'
import { useLocation } from 'react-router-dom'
import Related from '../../components/related/Related';
import { Link } from "react-router-dom";
import Detailing from '../../components/detailing/Detailing';
function Detail() {
  //  const [liked, setLiked] = useState(false);
  
  const location=useLocation()
  const item= location?.state.item
  return (
    <>
     <nav className="flex gap-2 py-8 text-[13px] w-[84%] m-auto">
        <Link to="/" className="text-gray-500">Home</Link>
        <span className="text-gray-400">/</span>
        <span className="text-gray-500">{item.category}</span>
        <span className="text-gray-400">/</span>
        <span>{item.name}</span>
      </nav>
      {/* <div className="group bg-white rounded-md overflow-hidden transition-all duration-300 hover:-translate-y-1">
      <div className="relative h-48 bg-gray-100 flex items-center justify-center">
        <span className="absolute top-3 left-3 bg-red-500 text-white text-xs px-3 py-1 rounded">
          {item.discount}
        </span>

        <div className="absolute top-3 right-3 flex flex-col gap-3">
          <button
            onClick={() => setLiked(!liked)}
            className={`w-8 h-8 bg-white rounded-full flex items-center justify-center ${
              liked ? "text-red-500" : "text-black"
            }`}
          >
            {liked ? "♥" : "♡"}
          </button>
        </div>

        <img
          src={item.image}
          alt={item.name}
          className="w-[70%] h-[70%] object-contain"
        />
      </div>

      <div className="py-3">
        <h3 className="text-[14px] font-[550] text-gray-900 mb-2">
          {item.name}
        </h3>

        <div className="flex items-center gap-3 mb-2">
          <span className="text-red-500">${item.price}</span>
          <del className="text-gray-400">${item.oldPrice}</del>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex text-yellow-400 text-lg">
            {"★".repeat(item.rating)}
            {"☆".repeat(5 - item.rating)}
          </div>

          <span className="text-gray-500 text-sm">({item.reviews})</span>
        </div>
      </div>

      <button className="w-full bg-black text-white py-3 text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300 hover:bg-gray-800">
        Add To Cart
      </button>
    </div> */}
    <Detailing/>
      {item && <Related currentItem={item} />}
    </>
  )
}

export default Detail
