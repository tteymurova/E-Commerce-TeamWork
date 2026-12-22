import React from "react";
import Hero from "../../components/hero/Hero";
import Delivery from "../../components/delivery/Delivery";
import Flash from "../../components/flashSales/Flash";
import BestSeller from "../../components/bestSeller/BestSeller";

function Home() {
  return (
    <>
      <Hero />
      <Flash/>
      <BestSeller/>
      <Delivery />
    </>
  );
}

export default Home;
