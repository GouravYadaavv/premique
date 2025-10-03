import React, { useEffect, useState } from "react";
import { Input } from "../ui/input";
import { setProducts } from "@/redux/slices/productSlice";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useDispatch } from "react-redux";
import axios from "axios";


  const categoryData = {
    
    trigger: "Category",
    items: ["Lehenga", "Saree", "Kurti", "Girl Top", "Girl T-shirt", "Gown", "BottomWear", "Boy Shirt", "Boy T-shirt", "Kurta","Jeans"],
  };

  const priceData = {
    trigger: "Price",
    items: [300, 500, 800, 1000, 2000],
  };


    const FilterMenu = () => {
      const [category, setCategory] = useState("");
      const [price, setPrice] = useState("");
      const [search, setSearch] = useState("");


      const dispatch = useDispatch();

      useEffect(() => {
        const getFilterProducts = async () => {
          const res = await axios.get(
            import.meta.env.VITE_API_URL + `/get-products?category=${category}&price=${price}&search=${search}`
          );

          
          const data = await res.data;
          dispatch(setProducts(data.data));
        };
        getFilterProducts();
      }, [category, price, search]);
      return (
        <>
          <div className="w-[93vw] flex flex-col sm:flex-row justify-between items-center mx-auto my-4 md:my-10 gap-3 sm:gap-0">
            {/* DROPDOWN FILTERS  */}

            <div className="flex sm:w-[30%] w-full gap-3">
              {/* FOR CATEGORY */}
              <Select onValueChange={(value) => setCategory(value)}>
                <SelectTrigger id={categoryData.trigger}>
                  <SelectValue placeholder={categoryData.trigger} />
                </SelectTrigger>
                <SelectContent position="popper">
                  {categoryData.items.map((item) => (
                    <SelectItem key={item} value={item}>
                      {item}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              {/* FOR PRICE */}
              <Select onValueChange={(value) => setPrice(value)}>
                <SelectTrigger id={priceData.trigger}>
                  <SelectValue placeholder={priceData.trigger} />
                </SelectTrigger>
                <SelectContent position="popper">
                  {priceData.items.map((item) => (
                    <SelectItem key={item} value={item} className="capitalize">
                      Less than {item}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* SEARCH INPUT */}
            {/* <div className="sm:w-[60%] w-full">
              <Input
                id="search"
                placeholder="Search Here..."
                onChange={(e) => setSearch(e.target.value)}
              />
            </div> */}
          </div>
        </>
      );
    };

export default FilterMenu;
