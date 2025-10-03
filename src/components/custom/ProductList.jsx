import React from 'react'
import ProductCard from './ProductCard'
import { useSelector } from 'react-redux';

const ProductList = () => {
  const {products} = useSelector((state) => state.product);

  return (
    <>
    <div
      className="w-[95vw] grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 mx-auto gap-3
    place-content-center my-4 md:my-10"
    >
      {products?.map((product) => (
        <ProductCard key={product._id} product={product} />))}

      
    </div></>
  );
}

export default ProductList
