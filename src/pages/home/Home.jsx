import React from "react";
import Hero from "../../components/hero/Hero";
import Delivery from "../../components/delivery/Delivery";
import Music from "../../components/musicExperience/Music";
import Flash from "../../components/flashSales/Flash";
import BestSeller from "../../components/bestSeller/BestSeller";

function Home() {
  return (
    <>
      <Hero />
      <Flash />
      <BestSeller/>
      <Music/>
      <Delivery/>
 
    
    </>
  );
}

export default Home;
