import { addToCart, removeFromCart } from '@/redux/slices/cartSlice';
import { IndianRupee, Minus, Plus, Trash2 } from 'lucide-react';
import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'sonner';
import { Button } from '../ui/button';
import { useNavigate } from 'react-router-dom';
import { setProducts } from '@/redux/slices/orderSlice';



const CartProduct = ({ item }) => {
  const dispatch = useDispatch();
   const { _id, name, price, image, quantity, stock, originalPrice } = item; 
   const navigate = useNavigate();
   const {isAuthenticated} = useSelector((state) => state.auth)
    const [productQuantity, setProductQuantity] = useState(1);
    const productId = item?.product?._id || _id;
   
   

const handleRemove = () => {
  dispatch(
    removeFromCart({
      _id: item._id,
      quantity: item.quantity, // ya jitni quantity remove karni hai
      price: item.price,
    })
  );
};

   const handleBuyNow = async ()=> {
      if (!isAuthenticated) {
            dispatch(
              setProducts([
                {
                  id: productId, // ✅ original Product ID
                  // name,
                  // quantity,
                },
              ])
            );
          navigate("/login", { state: { from: "/address" } });
          return;
        }
    
         dispatch(
           setProducts([
             {
               _id, // ✅ original Product ID
               name,
               quantity,
             },
           ])
         );
    
        
    
         setProductQuantity(1);
    
        navigate("/address")


   }
    

  return (
    <div className="flex flex-row  w-full sm:max-w-[400px] sm:min-w-[400px]  sm:h-auto border rounded-2xl overflow-clip z-1 relative hover:shadow-md p-3">
      <img
        src={item.image}
        alt={item.name}
        className="w-1/2  aspect-[2/3] object-cover rounded-2xl sm:rounded-t-2xl"
      />
      <div className="flex flex-col flex-1 px-3 gap-1 py-2 bg-white w-full sm:w-[1/3] bottom-0 rounded-xl">
        <h2>{item?.name}</h2>
        <span className="font-semibold text-md flex items-center"><IndianRupee size={16}/>{item.price}</span>

        <div className="flex justify-between my-2">
          <div className="flex gap-3 items-center">
            <div className="flex items-center gap-5 bg-blend-darken rounded-lg px-3 py-2 w-fit">
              <Minus
                size={15}
                onClick={() => {
                  if (quantity > 1) {
                    setProductQuantity(quantity);
                    dispatch(removeFromCart({ _id, quantity: 1, price }));
                  } else {
                    toast.error("Minimum 1 product required");
                  }
                }}
              />
              <span className="text-slate-950 text-sm sm:text-md">
                {item.quantity}
              </span>
              <Plus
                size={15}
                onClick={() => {
                  setProductQuantity(quantity);
                  // stock === quantity
                  //   ? toast.error("Maximum Product reached") :
                     dispatch(addToCart({ _id, quantity: 1, price, originalPrice }));
                }}
              />
            </div>
          </div>
        </div>
        <Trash2
          onClick={handleRemove}
          size={20}
          className="text-red-500 cursor-pointer hover:text-red-700 transition-colors"
        />
        {/* <Button onClick={handleBuyNow} size="sm" className="mt-auto">
          Buy Now
        </Button> */}
      </div>
    </div>
  );
};

export default CartProduct
