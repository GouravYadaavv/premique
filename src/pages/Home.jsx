import React from "react";
import HeaderDisplay from "@/components/custom/HeaderDisplay";
import FilterMenu from "@/components/custom/FilterMenu";
import ProductList from "@/components/custom/ProductList";
import TrustHeading from "@/components/custom/TrustHeading";
import LiveVisitors from "@/components/custom/LiveVisitors";
import OrderPopup from "@/components/custom/OrderPopup";
const Home = () => {
  return (
    <div>
      <OrderPopup/>
      <TrustHeading/>
      <LiveVisitors/>
      <HeaderDisplay></HeaderDisplay>
      <FilterMenu></FilterMenu>
      <ProductList></ProductList>
    </div>
  );
};

export default Home;
