import { createSlice } from "@reduxjs/toolkit";

const redirectSlice = createSlice({
  name: "redirect",
  initialState: { path: "/" },
  reducers: {
    setRedirect: (state, action) => {
      state.path = action.payload;
      console.log("REDUX", state.path);
    },
    clearRedirect: (state) => {
      state.path = "/";
    },
  },
});

export const { setRedirect, clearRedirect } = redirectSlice.actions;
export default redirectSlice.reducer;
