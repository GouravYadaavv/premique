import React, { useState } from 'react'
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import axios from 'axios';
import { useDispatch, useSelector } from 'react-redux';
import { setUserLogin } from '@/redux/slices/authSlice';
import { setPhone as setPhoneRedux } from "@/redux/slices/orderSlice";
import { Label } from '@/components/ui/label';
import { clearRedirect } from '@/redux/slices/redirectSlice';


const Login = () => {
  const [step, setStep] = useState(1); // 1 = enter phone, 2 = enter otp
  const [phone, setPhone] = useState("");
  const [name, setName] = useState("");
  const [otp, setOtp] = useState("");

  const navigate = useNavigate();
  const dispatch = useDispatch();
  const location = useLocation();
  // const redirectTo = location.state?.from;
  const redirectToo = useSelector((state) => state.redirect.path);


  // Step 1: Send OTP
  const handleSendOtp = async (e) => {
    e.preventDefault();
    dispatch(setPhoneRedux(phone));
    if (name.trim() === "" || phone.trim() === "") {
      return toast.error("Please fill all fields");
    }

    // Phone number validation
    const phoneRegex = /^[6-9]\d{9}$/;
    if (!phoneRegex.test(phone)) {
      return toast.error("Please enter a valid Phone number");
    }

    try {
      const res = await axios.post(`${import.meta.env.VITE_API_URL}/login`, {
        name: name,
        phone: phone,
      });

      const data = await res.data;

      dispatch(setUserLogin(data));

      // toast.success(data.message, {
      //   duration: 3000,
      // });

      // Explicit if-else redirect
     
       
    toast.success(data.message, { duration: 1500 });
    navigate(redirectToo || "/", { replace: true });
     setTimeout(() => {
       dispatch(clearRedirect());
     }, 500);

    // Redirect after short delay
    // setTimeout(() => {
    //   if (redirectTo) {
    //     navigate(redirectTo, { replace: true });
    //   } else {
    //     navigate("/", { replace: true }); // default home
    //   }
    // }, 1500);
    } catch (error) {
      const msg = error?.response?.data?.message || "Login failed, try again!";
      toast.error(msg);
    }
  };

  // Step 2: Verify OTP
  const handleVerifyOtp = async (e) => {
    e.preventDefault();

    if (otp.trim() === "") {
      return toast.error("Enter OTP");
    }

    try {
      // const res = await axios.post(
      //   `${import.meta.env.VITE_API_URL}/auth/verify-otp`,
      //   {
      //     name,
      //     phone,
      //     otp,
      //   }
      // );

      // const data = res.data;
      // dispatch(setUserLogin(data));
      // toast.success(data.message);
      // const res = await axios.post(`${import.meta.env.VITE_API_URL}/login`, {
      //   name: name,
      //   phone: phone,
      //   otp: otp,
      // });

      // const data = await res.data;
     
      // dispatch(setUserLogin(data));

      // toast.success(data.message, {
      //   duration: 3000,
      // });

      

      // // Explicit if-else redirect
      //   navigate(redirectTo);
    } catch (error) {
      const msg = error?.response?.data?.message || "Invalid OTP, try again!";
      toast.error(msg);
    }
  };

  return (
    <div className="w-[80vw] lg:w-[25vw] mx-auto my-32 grid gap-3">
      <h1 className="text-2xl font-bold">Enter you Name and Phone Number to Proceed</h1>

      {step === 1 && (
        <form className="grid gap-3" onSubmit={handleSendOtp}>
          <Label htmlfor="name">Name</Label>
          <Input
            placeholder="Enter Your Name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <Label htmlfor="phone">Phone No.</Label>
          <Input
            placeholder="Enter Your Phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />
          <Button>Continue</Button>
        </form>
      )}

      {/* {step === 2 && (
        <form className="grid gap-3" onSubmit={handleVerifyOtp}>
          <Input
            placeholder="Enter OTP"
            type="text"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
          />
          <Button>Verify OTP</Button>
        </form>
      )} */}
    </div>
  );
};

export default Login;






//     <>
//       <div className="w-[80vw] lg:w-[25vw] mx-auto my-32 grid gap-3">
//         <h1 className="text-2xl font-bold">Login into your account</h1>
//         <form className="grid gap-3" onSubmit={handleSubmit}>
        
//           <Input
//             placeholder="Enter Your Name"
//             type="text"
//             name="name"
//           ></Input>

//           <Input
//             placeholder="Enter Your Phone No."
//             type="password"
//             name="password"
//           ></Input>
//  <Button>Log In</Button>

          {/* <div className="flex gap-2 items-center">
            <label
              htmlFor="login"
              className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
            >
              Don't have an account?
            </label>

            <Link to={"/signup"}>
              <label
                htmlFor="login"
                className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70
              cursor-pointer"
              >
                SignUp
              </label>
            </Link>
          </div> */}
        {/* </form>
      </div> */}
    {/* </>
  );
} */}






  // const navigate = useNavigate();
  // const dispatch = useDispatch();

  // const handleSubmit = async (e) => {
  //   e.preventDefault();

  //   const { email, password } = e.target.elements;
  //   if (email.value.trim() === "" || password.value.trim() === "") {
  //     toast.error("Please fill in all fields.", {
  //       duration: 3000,
  //     });
  //   }

  //   try {
  //     const res = await axios.post(`${import.meta.env.VITE_API_URL}/login`, {
  //       email: email.value,
  //       password: password.value,
  //     });

  //     const data = await res.data;
  //     dispatch(setUserLogin(data));

  //     toast.success(data.message, {
  //       duration: 3000,
  //     });

  //     navigate("/");
  //   } catch (error) {
  //     const msg =
  //       error?.response?.data?.message || "Something went wrong, try again!";
  //     toast.error(msg);
  //   }
  // };