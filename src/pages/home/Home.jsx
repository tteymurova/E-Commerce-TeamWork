import React from "react";
import Hero from "../../components/hero/Hero";
import Flash from "../../components/flashSales/Flash";
import Delivery from "../../components/delivery/Delivery";
import Music from "../../components/musicExperience/Music";
function Home() {
  return (
    <>
      <Hero />
      <Flash />
      <Delivery/>
      <Music/>
    </>
  );
}

export default Home;
