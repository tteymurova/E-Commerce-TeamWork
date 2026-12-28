import React from 'react'
import { Link } from "react-router-dom";

const metnler = [
  "Launched in 2015, Exclusive is South Asia’s premier online shopping marketplace with an active presence in Bangladesh. Supported by a wide range of tailored marketing, data and service solutions, Exclusive has 10,500 sellers and 300 brands and serves 3 millioons customers across the region.",
  "Exclusive has more than 1 Million products to offer, growing at a very fast. Exclusive offers a diverse assortment in categories ranging from consumer.",
];

function OurStory() {
  return (
    <main className=" bg-white text-black font-[Poppins,sans-serif] pb-16">
      <nav className="flex gap-2 px-6 pt-8 text-xs lg:pl-[10%]">
        <Link to="/" className="text-gray-500">Home</Link>
        <span className="text-gray-400">/</span>
        <span>About</span>
      </nav>

      <section className="mt-6 grid items-center gap-8 lg:grid-cols-2 ">
        <div className="px-6 pt-5 lg:pl-[18%] lg:pr-6">
          <h1 className="mb-5 text-[36px] font-semibold tracking-wider text-black">Our Story</h1>
          {metnler.map((metn) => (
            <p key={metn} className="mb-4 max-w-[400px] text-[12px] leading-[21px] tracking-[0.02em] [word-spacing:2px] text-gray-800">{metn}</p>
          ))}
        </div>
         <img
          src="/OurStory/img.png"
          alt="OurStory"
          className="h-[435px] w-full object-cover object-top rounded-1"
        />
      </section>
    </main>
  );
}

export default OurStory
