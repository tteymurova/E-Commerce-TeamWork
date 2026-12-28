
import React from "react";
import product from "../../data/product.json";
import Card from "../card/Card";

function Related({ currentItem }) {

  const relatedProducts = product.filter((item) => {
    return (
      item.category === currentItem?.category &&
      item.id !== currentItem?.id
    );
  });

  return (
    <>
      <div className="w-[84%] m-auto pt-[5%]">

        <div className="flex gap-2 items-center">
          <div className="w-4 h-8 bg-[#DB4444] rounded-md"></div>

          <p className="text-[#DB4444] font-semibold text-[12px]">
            Related Item
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-[3%]">
          {relatedProducts.slice(0, 4).map((item) => (
            <Card key={item.id} item={item} />
          ))}
        </div>

      </div>
    </>
  );
}

export default Related;
