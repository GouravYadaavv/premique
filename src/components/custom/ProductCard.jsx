
import React from "react";
import { Link } from "react-router-dom";
import LinkButton from "./LinkButton";
import { starsGenerator } from "@/constants/helper";
import { IndianRupee, ShoppingCart } from "lucide-react";

const ProductCard = ({ product }) => {
  
  const {
    _id,
    name = "Product Title",
    price = 2000,
    rating = 4,
    image = {
      url: "https://images.pexels.com/photos/3801990/pexels-photo-3801990.jpeg",
      id: "322dadaf",
    },
    originalPrice = 2500,
    discount = 20, 
    ratingCount = 120,
  } = product || {};
     const productId = product?._id;
  return (
    <div>
      <div className=" block relative border w-fit overflow-clip  z-1 hover:shadow-md rounded-2xl cursor-pointer no-underline ">
        <Link to={`/product/${productId}`}>
          <img
            src={image}
            alt={name}
            className="object-cover w-full aspect-[2/3]"
          />{" "}
        </Link>

        {/* Add to Cart Icon */}
        {/* <button
          onClick={() => handleAddToCart(product)}
          className="absolute top-2 right-2 bg-white text-orange-600 p-2 rounded-full shadow-lg hover:bg-orange-100 transition-all"
        >
          <ShoppingCart size={20} />
        </button> */}

        {/* */}
        <div
          className="px-3 grid gap-0 md:gap-1 py-2  bg-white dark:bg-zinc-900 w-full bottom-0 xl:translate-y-[2.8rem]
       hover:translate-y-0 translate-y-0 transform transition-all ease-in-out rounded-xl duration-300 "
        >
          <h2 className="text-base font-medium line-clamp-2">{name}</h2>
          {/* Stars + Rating Count */}
          <div className="flex items-center gap-0 text-sm">
            <div className="flex text-xs">{starsGenerator(rating)}</div>
            <span className="text-gray-500">({ratingCount})</span>
          </div>

          {/* Price Section */}
          <div className="mt-0">
            <div className="flex items-center gap-2">
              <span className="text-green-600 font-bold text-base flex items-center">
                <IndianRupee size={14} />
                {product.price}
              </span>
              <span className="line-through text-gray-400 text-sm flex items-center">
                <IndianRupee size={14} />
                {originalPrice}
              </span>
            </div>
            <span className="text-red-500 font-semibold text-xs">
              {discount}% OFF
            </span>
          </div>

          <LinkButton
            to={`/product/${productId}`}
            text="View Product"
          ></LinkButton>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;

