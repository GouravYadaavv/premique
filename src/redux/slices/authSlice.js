import { createSlice } from "@reduxjs/toolkit";
import { act } from "react";

const getLocalUser = () => {
  try {
    const user = localStorage.getItem("user");
    if (!user || user === "undefined") return null; // 👈 yeh line important hai
    return JSON.parse(user);
  } catch (err) {
    return null;
  }
};

const authSlice = createSlice({
  name: "auth",

  initialState: {
    role: localStorage.getItem("role") || "",
    //  user: JSON.parse(localStorage.getItem("user")) || "",
    user: getLocalUser(),
    isAuthenticated: !!localStorage.getItem("token") || null,
  },

  reducers: {
    setUserLogin: (state, action) => {
      state.role = action.payload.user.role;
      state.user = action.payload.user;
      state.isAuthenticated = true;
      localStorage.setItem("role", action.payload.user.role);
      localStorage.setItem("user", JSON.stringify(action.payload.user));
      localStorage.setItem("token", action.payload.token);
      // console.log("Auth State after login:", action.payload.role, action.payload.user, state.isAuthenticated );
    },

    setUserLogout: (state, action) => {
      state.role = null;
      state.user = null;
      state.isAuthenticated = null;
      localStorage.removeItem("role");
      localStorage.removeItem("user");
      localStorage.removeItem("token");
    },
  },
});


export const {setUserLogin, setUserLogout} = authSlice.actions;

export default authSlice.reducer;