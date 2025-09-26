import React from "react";
import Banner from "../components/Banner";
import Products from "./Products";
import Checkout from "./Checkout";

const Home = () => {
  return (
    <div>
      <Banner />
      <Products />
      <Checkout /> 
    </div>
  );
};
export default Home;