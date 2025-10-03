import React from "react";
import { Colors } from "@/constants/colors";
import { IndianRupee } from "lucide-react";
import { FaRupeeSign } from "react-icons/fa";

const CheckoutProduct = ({
  name = "keyboard",
  price = 299,
  quantity = 2,
  image = {
    url: "https://images.pexels.com/photos/788946/pexels-photo-788946.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
  }
}) => {
  let color = Colors.customYellow;
  return (
    <>
      <div className="flex justify-between items-start p-3 rounded-lg bg-gray-100 dark:bg-zinc-900">
        <div className="flex flex-row items-center gap-2">
          <img
            src={image}
            alt={name}
            className="w-20 h-35 aspect-[2/3] object-cover sm:w-24 rounded-lg"
          />
          <div className="grid sm:gap-4">
            <h1 className="font-semibold text-sm sm:text-base font-serif text-gray-900 items-center">
              {name}
            </h1>
            <p className="flex flex-col sm:flex-row sm:gap-2 text-gray-800 dark:text-customGray text-sm sm:text-sm my-0">
              {/* <span className="font-semibold">
                Color : <span style={{ backgroundColor: color }}>{color}</span>
              </span>
              <span className="hidden sm:block">|</span> */}
              <span className="font-semibold">
                Qty :{" "}
                <span className="font-medium text-customYellow">
                  {quantity}
                </span>{" "}
              </span>

              <span className="hidden sm:block">|</span>
              <span className="font-semibold flex ">
                Price : 
                <span className="font-medium text-customYellow flex items-center ">
                   <IndianRupee size={15} />
                  {price} / Item
                </span>{" "}
              </span>
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default CheckoutProduct;
