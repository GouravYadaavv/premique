import React, { useEffect, useState } from "react";
import CheckoutProduct from "../components/custom/CheckoutProduct";
import { Card } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import PaymentOptions from "@/components/custom/PaymentOptions";
import { resetOrder, setAddress, setProducts } from "@/redux/slices/orderSlice";
import axios from "axios";
import { emptyCart } from "@/redux/slices/cartSlice";
import { IndianRupee } from "lucide-react";
import { setUserLogin } from "@/redux/slices/authSlice";

const Checkout = () => {
  const { cartItems, totalQuantity, totalPrice, totalOriginalPrice } =
    useSelector((state) => state.cart);
  const { isAuthenticated } = useSelector((state) => state.auth);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  // ek ek state upar me lo
  const [state, setState] = useState("");
  const [street, setStreet] = useState("");
  const [city, setCity] = useState("");
  const [landmark, setLandmark] = useState("");
  const [pincode, setPincode] = useState("");
  const [shouldSubmit, setShouldSubmit] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");


  const order = useSelector((state) => state.order);

  // const handleCheckout = async (e) => {
  //   e.preventDefault();

  //   if (cartItems.length === 0) {
  //     toast.error("Cart is empty! Please add a product before checkout.");
  //     return;
  //   }

  //   if (!state || !street || !city || !pincode) {
  //     toast.error("Please fill all required fields");
  //     return;
  //   }

  //   const products = cartItems.map((item) => {
  //     return {
  //       id: item._id,
  //       quantity: item.quantity,
  //       color: item.color,
  //       name: item.name,
  //       size: item.size,
  //     };
  //   });

  //   dispatch(setProducts(products));
  //   dispatch(setAddress({ state, street, city, landmark, pincode }));
  //   setShouldSubmit(true);
  // };



const handleCheckout = async (e) => {
  e.preventDefault();

  if (!name || !phone || !state || !street || !city || !pincode) {
    return toast.error("Please fill all required fields");
  }

  // Phone validation
  const phoneRegex = /^[6-9]\d{9}$/;
  if (!phoneRegex.test(phone)) {
    return toast.error("Please enter a valid Phone number");
  }

  try {
    // 1️⃣ Auto Login API call
  if (!isAuthenticated) {
    const res = await axios.post(`${import.meta.env.VITE_API_URL}/login`, {
      name,
      phone,
    });

    const data = res.data;
    dispatch(setUserLogin(data));
   // token store karna mat bhoolna
  }

    // 2️⃣ Redux me set karo
    // dispatch(setUserLogin(data));
    // dispatch(setPhoneRedux(phone));
    // localStorage.setItem("token", data.token); // agar token milta hai


    // 3️⃣ Ab order create karne ka logic
    const products = cartItems.map((item) => ({
      id: item._id,
      quantity: item.quantity,
      color: item.color,
      name: item.name,
      size: item.size,
    }));

    dispatch(setProducts(products));
    dispatch(setAddress({ state, street, city, landmark, pincode }));

    setShouldSubmit(true); // order create hoga useEffect se
  } catch (error) {
    toast.error("Auto login failed!");
  }
};

    useEffect(() => {
      const submitOrder = async () => {
        try {
          const finalOrder = { ...order };
          console.log(order); // latest store
          const res = await axios.post(
            import.meta.env.VITE_API_URL + "/create-order",
            finalOrder,
            {
              headers: {
                Authorization: `Bearer ${localStorage.getItem("token")}`,
              },
            }
          );

          navigate("/order-success");

          dispatch(resetOrder());
          dispatch(emptyCart());
        } catch (err) {
          toast.error("Order failed. Try again!");
        }
      };

      // Jab flag true ho aur order updated ho tab call karo
      if (shouldSubmit) {
        submitOrder();
        setShouldSubmit(false);
        // Reset flag
      }
    }, [shouldSubmit, order]);



  //   try {
  //     const res = await axios.post(
  //       import.meta.env.VITE_API_URL + "/create-order",
  //       finalOrder,
  //       {
  //         headers: {
  //           Authorization: `Bearer ${localStorage.getItem("token")}`,
  //         },
  //       }
  //     );

  //     console.log("Order Response:", res.data);

  //     // ✅ Success hone ke baad navigate
  //     navigate("/order-success");

  //     // ✅ Redux cleanup
  //     dispatch(resetOrder());
  //     dispatch(emptyCart());
  //   } catch (err) {
  //     console.error(err);
  //     toast.error("Order failed. Try again!");
  //   }
  // };

  // try {
  //   if (!state || !street || !city || !pincode) {
  //     toast.error("Please fill all required fields");
  //     return;
  //   }

  //   // Redux store me daalna
  // } catch (error) {
  //   toast.error("fill Details");
  // }

  return (
    <>
      <div
        className="mx-auto w-[90vw] sm:w-[60vw] flex justify-center 
    items-center sm:my-20"
      >
        <div className="flex flex-col sm:flex-row gap-5 mx-auto my-10">
          {/* PRODUCT DETAILS */}
          <div className="space-y-8">
            <div className="p-4 space-y-4">
              <h2 className="text-xl font-medium">Order Summary</h2>
              <div className="space-y-1 text-3xl">
                {cartItems.length === 0 ? (
                  <h2 className="text-primary text-3xl">
                    Nothing to Show , Please add some products...
                  </h2>
                ) : (
                  cartItems.map((item) => (
                    <CheckoutProduct key={item?.id} {...item} />
                  ))
                )}
              </div>
              <hr />
              <div className="p-4 rounded-md space-y-2">
                <p className="flex justify-between items-center">
                  <span className="font-semibold text-customGray text-xl">
                    Subtotal:
                  </span>
                  <span className="font-bold flex items-center text-xl">
                    <IndianRupee size={20} />
                    {totalOriginalPrice}{" "}
                  </span>
                </p>
                {/* <p className="flex justify-between items-center">
                  <span className="font-semibold text-customGray ">
                    Subtotal:
                  </span>
                  <span className="font-bold">₹{totalPrice}</span>
                </p> */}

                {/* <p className="flex justify-between items-center">
                  <span className="font-semibold text-customGray ">Tax:</span>
                  <span className="font-bold">₹0</span>
                </p> */}

                <p className="flex justify-between items-center">
                  <span className="font-semibold text-customGray text-xl">
                    Discount:
                  </span>
                  {/* <span className="text-red-600 font-extrabold text-xl">
                    {totalOriginalPrice > 0
                      ? `${Math.round(
                          ((totalOriginalPrice - totalPrice) /
                            totalOriginalPrice) *
                            100
                        )}% OFF`
                      : "No Discount"}
                  </span> */}
                  <span className="font-extrabold text-xl text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-orange-500">
                    {totalOriginalPrice > 0
                      ? `${Math.round(
                          ((totalOriginalPrice - totalPrice) /
                            totalOriginalPrice) *
                            100
                        )}% OFF`
                      : "No Discount"}
                  </span>
                </p>

                <p className="flex justify-between items-center text-xl">
                  <span className="font-semibold text-customGray ">
                    Shipping:
                  </span>
                  <span className="font-bold flex items-center text-xl">
                    {/* <IndianRupee size={15} /> */}
                    Free
                  </span>
                </p>
              </div>

              <hr />

              <p className="flex justify-between items-center px-3">
                <span className="font-semibold text-3xl">Total:</span>
                <span className="font-bold flex items-center text-3xl text-green-600">
                  <IndianRupee size={29} />
                  {totalPrice}
                </span>
              </p>
            </div>
          </div>

          {/* PERSONAL DETAILS */}
          <div className="w-[90vw] sm:w-[20vw] flex justify-center">
            <Card className="p-4 shadow-md space-y-2">
              <h2 className="text-2xl font-bold text-center relative pt-5 ">
                BILLING INFORMATION
              </h2>

              <form onSubmit={handleCheckout} className="space-y-3">
                {/* Address Fields */}

                <Label
                  className="block text-md font-medium text-gray-700"
                  htmlFor="name"
                >
                  Full Name
                </Label>
                <input
                  name="name"
                  placeholder="Enter your full name"
                  required
                  className="w-full px-4 py-3 border rounded-lg"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />

                <Label
                  className="block text-md font-medium text-gray-700"
                  htmlFor="phone"
                >
                  Phone Number
                </Label>
                <input
                  name="phone"
                  placeholder="Enter your Phone no."
                  type="tel"
                  required
                  className="w-full px-4 py-3 border rounded-lg"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
                <Label
                  className="block text-md font-medium text-gray-700"
                  htmlFor="state"
                >
                  State
                </Label>
                <input
                  name="state"
                  placeholder="Enter your state"
                  required
                  className="w-full px-4 py-3 border rounded-lg"
                  onChange={(e) => setState(e.target.value)}
                />

                <Label
                  className="block text-md font-medium text-gray-700"
                  htmlFor="city"
                >
                  City
                </Label>
                <input
                  name="city"
                  placeholder="Enter your city"
                  required
                  className="w-full px-4 py-3 border rounded-lg"
                  onChange={(e) => setCity(e.target.value)}
                />

                <Label
                  className="block text-md font-medium text-gray-700"
                  htmlFor="street"
                >
                  Street
                </Label>
                <input
                  name="street"
                  placeholder="Street address"
                  required
                  className="w-full px-4 py-3 border rounded-lg"
                  onChange={(e) => setStreet(e.target.value)}
                />

                <Label
                  className="block text-md font-medium text-gray-700"
                  htmlFor="landmark"
                >
                  Landmark (Optional)
                </Label>
                <input
                  name="landmark"
                  placeholder="e.g. Near City Mall"
                  className="w-full px-4 py-3 border rounded-lg"
                  onChange={(e) => setLandmark(e.target.value)}
                />

                <Label
                  className="block text-md font-medium text-gray-700"
                  htmlFor="pincode"
                >
                  Pincode
                </Label>
                <input
                  name="pincode"
                  placeholder="Pincode"
                  type="number"
                  required
                  className="w-full px-4 py-3 border rounded-lg"
                  onChange={(e) => setPincode(e.target.value)}
                />

                {/* Payment Options */}
                <PaymentOptions />

                {/* Submit Button */}
                <button
                  type="submit"
                  className="w-full bg-green-500 hover:bg-green-600 text-white font-semibold py-3 rounded-lg shadow-md transition-all"
                >
                  Place Order
                </button>
              </form>
              {/* <div className="space-y-2">
                <Label htmlFor="name">Full Name</Label>
                <Input
                  id="name"
                  placeholder="John Doe"
                  className="w-full"
                  value={user?.name?.name}
                  readOnly
                />
                <Label htmlFor="phone">Phone Number</Label>
                <Input
                  id="tel"
                  type="tel"
                  placeholder="9876543021"
                  className="w-full"
                  value={user?.phone}
                />
                <Label htmlFor="address">Shipping Address</Label>
                <Textarea
                  rows="7"
                  id="address"
                  placeholder="123 Main st.City, State"
                  className="w-full h-40"
                  onChange ={(e) => setAddress(e.target.value)}
                />
                <div>
                  <Button onClick={handleCheckout} className="w-full">Place Order</Button>
                </div>
              </div> */}
            </Card>
          </div>
        </div>
      </div>
    </>
  );
};

export default Checkout;
