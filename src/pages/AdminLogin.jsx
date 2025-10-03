import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { setUserLogin } from '@/redux/slices/authSlice';
import axios from 'axios';
import React from 'react'
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';


const AdminLogin = () => {
   const dispatch = useDispatch();
   const Navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
   
    const username = e.target.username.value.trim();
    const password = e.target.password.value.trim();

    if (!username || !password) {
      return toast.error("Please fill in all fields");
    }

    try {

      const res = await axios.post(
        
        `${import.meta.env.VITE_API_URL}/admin-login`,
        {
          username,
          password,
        }
      );


      const data = res.data;

      dispatch(setUserLogin(data));
      toast.success(data.message || "Login successful");

      Navigate('/admin/dashboard');
      
      
    } catch (error) {
      toast.error(error?.response?.data?.message || "Login failed");
    }
  }
  return (
    <>
      <div className="w-[60vw] lg:w-[25vw] mx-auto my-32 grid gap-3">
        <h1 className="text-2xl font-bold">Login into your account</h1>
        <form className="grid gap-3" onSubmit={handleLogin}>
          <Input
            placeholder="Username here..."
            type="text"
            name="username"
          ></Input>

          <Input
            placeholder="Enter Your Password"
            type="password"
            name="password"
          ></Input>

          <Button>Log In</Button>
        </form>
      </div>
    </>
  );
}

export default AdminLogin
