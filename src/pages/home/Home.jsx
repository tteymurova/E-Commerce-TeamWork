import React from "react";
import Hero from "../../components/hero/Hero";
import Flash from "../../components/flashSales/Flash";
import Delivery from "../../components/delivery/Delivery";

function Home() {
  return (
    <>
      <Hero />
      <Flash />
      <Delivery/>
    </>
  );
}

export default Home;
