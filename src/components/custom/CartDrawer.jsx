import React from "react";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import { Button } from "../ui/button";
import { IndianRupee, ShoppingCart } from "lucide-react";
import { Badge } from "../ui/badge";
import { Link, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import CartProduct from "./CartProduct";
import LinkButton from "./LinkButton";
import { FaRupeeSign } from "react-icons/fa";

const CartDrawer = () => {

 const {  isAuthenticated } = useSelector((state) => state.auth);
  const {cartItems, totalQuantity, totalPrice} =useSelector((state) => state.cart);

  const navigate = useNavigate();

  const handleCheckout = () => {
    // yahan redirect ho raha hai
    //  if (!isAuthenticated) {
    //      navigate("/login", { state: { from: "/checkout" } });
    //      return;
    //  }

      if (cartItems.length === 0) {
        alert("Please add some products to the cart before checkout.");
        return;
      }

      // agar sab ok hai to checkout page bhej do
      navigate("/checkout");

  };


  return (
    <Drawer>
      <DrawerTrigger className="relative">
        {totalQuantity > 0 && (
          <Badge className={`absolute px-1 py-0`}>{totalQuantity}</Badge>
        )}
        <ShoppingCart
          className="text-grey-800 dark:text-white hover:scale-105 transition-all ease-in-out cursor-pointer"
          strokeWidth={1.3}
          size={28}
        />
      </DrawerTrigger>

      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>Proceed to Checkout</DrawerTitle>
          <DrawerDescription className="flex items-center justify-center">
            Total items : {totalQuantity}, Total Price :<IndianRupee size={10}/>{totalPrice}
          </DrawerDescription>
        </DrawerHeader>

        <div className="flex flex-col sm:flex-row justify-start gap-3  overflow-y-scroll sm:overflow-y-hidden sm:overflow-x-auto h-[70vh] mx-3  ">
          {cartItems.length === 0 ? (
            <h2>Nothing to show, please add some products</h2>
          ) : (
            cartItems.map((item) => <CartProduct key={item._id} item={item} />)
          )}
        </div>

        <DrawerFooter>
          <Button className="w-full" onClick={handleCheckout}>
            Checkout
          </Button>

          <DrawerClose>
            <Button variant="outline">Cancel</Button>
          </DrawerClose>
        </DrawerFooter>

        {/* <DrawerFooter>
          <LinkButton to="/checkout" text="Checkout" />
          <DrawerClose>
            <Button variant="outline">Cancel</Button>
          </DrawerClose>
        </DrawerFooter> */}
      </DrawerContent>
    </Drawer>
  );
};

export default CartDrawer;
