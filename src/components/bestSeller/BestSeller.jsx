import React from "react";
import product from "../../data/product.json";
import { FaArrowLeftLong, FaArrowRightLong } from "react-icons/fa6";
import Card from "../card/Card";

function BestSeller() {
  const bestSellerProducts = product.filter((item) =>
    item.sections.includes("BestSelling"),
  );
  return (
    <>
      <div className="w-[83%] m-auto pt-[5%]">
        <div className="flex gap-2 items-center justify-between">
          <div className="flex gap-2 items-center">
            <div className="w-4 h-8 bg-[#DB4444] rounded-md"></div>
            <p className="text-[#DB4444] font-semibold text-[12px]">
              This Month
            </p>
          </div>
        </div>

        <div className="flex justify-between items-center">
          <h1 className="text-[28px] font-semibold mt-3">
            Best Selling Products
          </h1>

          <button className="bg-[#DB4444] text-white h-[40px] w-[90px] rounded-[4px] text-base font-medium hover:bg-[#E07575] transition-all duration-300">
            View All
          </button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-[3%]">
          {bestSellerProducts.map((item) => (
            <Card key={item.id} item={item} />
          ))}
        </div>
      </div>
    </>
  );
}

export default BestSeller;
