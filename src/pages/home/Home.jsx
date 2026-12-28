import React from "react";
import Hero from "../../components/hero/Hero";
import Delivery from "../../components/delivery/Delivery";
import Flash from "../../components/flashSales/Flash";
import BestSeller from "../../components/bestSeller/BestSeller";
import OurProducts from "../../components/ourProducts/OurProducts";

function Home() {
  return (
    <>
      <Hero />
      <Flash/>
      <BestSeller/>
      <OurProducts/>
      <Delivery />
    </>
  );
}

export default Home;
