import React from "react";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import useErrorLogout from "@/hooks/use-error-logout";
import { useDispatch } from "react-redux";
import { toast } from "sonner";
import axios from "axios";

const Settings = () => {

  const {handleErrorLogout} = useErrorLogout();

  const changeUsername = async (e) => {
    e.preventDefault();
  const formData = new FormData(e.target);
    const previousUsername = formData.get("previousUsername");
    const newUsername = formData.get("newUsername");
    if ( !newUsername || !previousUsername) {
      toast.error("Username change is required");
      return;
    }
    try {
      const res = await axios.put("/api/settings/change-username", {
        previousUsername,
        newUsername,
      }, {
        headers:{
          Authorization: `Bearer ${localStorage.getItem("token")}`
        }
      });

      const data = res.data;
      localStorage.setItem("user", JSON.stringify(data.user));

      e.target.reset();

      toast.success("Username changed successfully!");
    } catch (error) {
      handleErrorLogout(error, "Failed to change username");
    }
  }

   const changePassword = async (e) => {
     e.preventDefault();
     const formData = new FormData(e.target);
     const previousPassword = formData.get("previousPassword");
     const newPassword = formData.get("newPassword");
     if (!newPassword || !previousPassword) {
       toast.error("new password and previous password are required");
       return;
     }
     try {
       const res = await axios.put(
         "/api/settings/change-password",
         {
          userId: JSON.parse(localStorage.getItem("user"))._id,
           previousPassword,
           newPassword,
         },
         {
           headers: {
             Authorization: `Bearer ${localStorage.getItem("token")}`,
           },
         }
       );

       const data = res.data;
       localStorage.setItem("user", JSON.stringify(data.user));

       e.target.reset();

       toast.success("Password changed successfully!");
     } catch (error) {
       handleErrorLogout(error, "Failed to change Password");
     }
   };
  return (
    <div className="flex flex-col sm:flex-row justify-center items-center gap-3 w-screen sm:w-[75vw] sm:justify-start">
      {/* Change Username */}
      <div>
        <h2 className="text-2xl font-bold mb-3">Change Username</h2>
        <form action="" className="grid gap-3 w-[80vw] sm:w-[30vw]" onSubmit={changeUsername}>
          <Input
            type="text"
            placeholder="Enter previous username"
            name="previousUsername"
          />
          <Input
            type="text"
            placeholder="Enter new username"
            name="newUsername"
          />
          <Button type="submit">Change Username</Button>
        </form>
      </div>

      {/* Change Password */}
      <div>
        <h2 className="text-2xl font-bold mb-3">Change Password</h2>
        <form action="" className="grid gap-3 w-[80vw] sm:w-[30vw]" onSubmit={changePassword}>
          <Input
            type="text"
            placeholder="Enter previous password"
            name="previousPassword"
          />
          <Input
            type="text"
            placeholder="Enter new password"
            name="newPassword"
          />
          <Button type="submit">Change Password</Button>
        </form>
      </div>
    </div>
  );
};

export default Settings;
