import React from "react";
import HeaderDisplay from "@/components/custom/HeaderDisplay";
import FilterMenu from "@/components/custom/FilterMenu";
import ProductList from "@/components/custom/ProductList";
import TrustHeading from "@/components/custom/TrustHeading";
const Home = () => {
  return (
    <div>
      <TrustHeading/>
      <HeaderDisplay></HeaderDisplay>
      <FilterMenu></FilterMenu>
      <ProductList></ProductList>
    </div>
  );
};

export default Home;
