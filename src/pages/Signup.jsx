import React, { useState } from "react";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import axios from "axios";


const Signup = () => {
  const [enabled, setEnabled] = useState(false);
  const navigate = useNavigate();
  
  

  const handleSubmit = async (e) => {
    e.preventDefault();

    const { name, email, phone, password } = e.target.elements;
    if(
      name.value.trim() === "" ||
      email.value.trim() === "" ||
      phone.value.trim() === "" ||
      password.value.trim() === ""
    ) {
      toast.error("Please fill in all fields.",{
        duration: 3000, 
      })
    }

    try {
console.log("Request URL:", `${import.meta.env.VITE_API_URL}/signup`);

      const res = await axios.post(`${import.meta.env.VITE_API_URL}/signup`, {
        name: name.value,
        email: email.value,
        phone: phone.value,
      password: password.value,
      });

      console.log("Response:", res.data);

      const data = await res.data;

      toast.success(data.message, {
        duration: 3000,})

        navigate("/login");
      
    } catch (error) {
      const msg =
        error?.response?.data?.message || "Something went wrong, try again!";
      toast.error(msg);
    }
  }
  return (
    
      <div className="w-[80vw] lg:w-[25vw] mx-auto my-10 grid gap-3">
        <h1 className="text-2xl font-bold">Register your account</h1>
        <form className="mt-3 sm:mt-0 grid gap-3" onSubmit={handleSubmit}>
          <Input placeholder="Enter Your Name" type="text" name="name"></Input>
          <Input
            placeholder="Enter Your Email"
            type="email"
            name="email"
          ></Input>

          <Input placeholder="Enter Your Phone" 
          type="tel" 
          name="phone"
          ></Input>

          <Input
            placeholder="Enter Your Password"
            type="password"
            name="password"
          ></Input>

          <div className="flex items-center space-x-2">
            <Checkbox id="terms" onCheckedChange={(e) => setEnabled(e)}/>
            <label
              htmlFor="terms"
              className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
            >
              Accept Terms and Conditions
            </label>
          </div>
          <Button disabled={!enabled}>Sign Up</Button>

          <div className="flex gap-2 items-center">
            <label
              htmlFor="login"
              className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
            >
              Already have an account?
            </label>

            <Link to={"/login"}>
              <label
                htmlFor="login"
                className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70
                cursor-pointer"
              >
                Login
              </label>
            </Link>
          </div>
        </form>
      </div>
    
  );
};

export default Signup;
