
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { resetOrder, setAddress } from "@/redux/slices/orderSlice";
import { useNavigate } from "react-router-dom";
import PaymentOptions from "./PaymentOptions";
import { Label } from "../ui/label";
import { toast } from "sonner";
import axios from "axios";
import { Card } from "../ui/card";

const UserDetails = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // ek ek state upar me lo
  const [state, setState] = useState("");
  const [street, setStreet] = useState("");
  const [city, setCity] = useState("");
  const [landmark, setLandmark] = useState("");
  const [pincode, setPincode] = useState("");
  const [shouldSubmit, setShouldSubmit] = useState(false);

  
    const order = useSelector((state) => state.order);

    
    

  // Submit handler

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!state || !street || !city || !pincode) {
      toast.error("Please fill all required fields");
      return;
    }

    // Redux store me daalna
    dispatch(setAddress({ state, street, city, landmark, pincode }));

    setShouldSubmit(true);
  };

    useEffect(() => {
  const submitOrder = async () => {
    try {
      const finalOrder = { ...order }; // latest store
      const res = await axios.post(
        import.meta.env.VITE_API_URL + "/create-order",
        finalOrder,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );

      dispatch(resetOrder());
      navigate("/order-success");
    } catch (err) {
     
      toast.error("Order failed. Try again!");
    }
  };

  // Jab flag true ho aur order updated ho tab call karo
  if (shouldSubmit) {
    submitOrder();
    setShouldSubmit(false);
     dispatch(resetOrder()); // Reset flag
  }
}, [shouldSubmit, order]);


  

  return (
    <div className="max-w-lg mx-auto p-6 bg-white shadow-lg rounded-2xl ">
      <h2 className="text-2xl font-bold text-gray-800 text-center mb-6">
        User Details
      </h2>
       
         {/* <div className="w-[90vw] sm:w-[20vw]">
            <Card className="p-4 shadow-md space-y-4">
              <h2 className="text-xl font-medium">User Details</h2> */}
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Address Fields */}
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
          onClick={handleSubmit}
          type="submit"
          className="w-full bg-green-500 hover:bg-green-600 text-white font-semibold py-3 rounded-lg shadow-md transition-all"
        >
          Place Order
        </button>
      </form>
       {/* </Card>
       </div> */}
    </div>
  );
};

export default UserDetails;
