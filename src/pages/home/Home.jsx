import React from "react";
import Hero from "../../components/hero/Hero";
import Delivery from "../../components/delivery/Delivery";
import Music from "../../components/musicExperience/Music";
import Flash from "../../components/flashSales/Flash";
import BestSeller from "../../components/bestSeller/BestSeller";
import Categories from "../../components/browseCategory/Categories";
import OurProducts from "../../components/ourProducts/OurProducts";

function Home() {
  return (
    <>
      <Hero />
      <Flash />
      <Categories/>
      <BestSeller/>
      {/* <Music/> */}
      {/* <OurProducts/> */}
      <Delivery/>

 
    
    </>
  );
}

export default Home;
