import React from 'react'
import Card from "../card/Card";
import product from "../../data/product.json";

function OurProducts() {
   const  ourProducts= product.filter((item) =>
      item.sections.includes("ExploreProducts"),
    );
  return (
    <>
      <div className="w-[83%] m-auto pt-[5%] mb-[20vh]">
        <div className="flex gap-2 items-center justify-between">
          <div className="flex gap-2 items-center">
            <div className="w-4 h-8 bg-red-600 rounded-md"></div>
            <p className="text-red-600 font-semibold text-[12px]">Our Products</p>
          </div>
        </div>

        <div className="flex justify-between items-center">
          <h1 className="text-[28px] font-semibold mt-3">
         Explore Our Products
          </h1>

          
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-[3%]">
          {ourProducts.map((item) => (
            <Card key={item.id} item={item} />
          ))}
        </div>
        <div className="flex justify-center mt-10">
        <button className="bg-[#DB4444] text-white px-12 py-4 rounded-[4px] text-base font-medium hover:bg-[#E07575] transition-all duration-300">
          View All Products
        </button>
      </div>
      </div>
    </>
  )
}

export default OurProducts
