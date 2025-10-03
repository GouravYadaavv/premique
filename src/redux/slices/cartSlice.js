import {createSlice} from "@reduxjs/toolkit";

const cartSlice = createSlice({
  name: "cart",

  initialState: {
    cartItems: [],
    totalQuantity: 0,
    totalPrice: 0,
    totalOriginalPrice: 0,
  },

  reducers: {
    addToCart: (state, action) => {
      const newItem = action.payload;
      const existingItemIndex = state.cartItems.findIndex(
        (item) => item._id === newItem._id
      );

      const discount = newItem.originalPrice
        ? Math.round(
            ((newItem.originalPrice - newItem.price) / newItem.originalPrice) *
              100
          )
        : 0;

        if (existingItemIndex === -1) {
          state.cartItems.push({
            ...newItem,
            quantity: newItem.quantity,
            totalItemPrice: newItem.quantity * newItem.price,
            originalPrice: newItem.originalPrice || newItem.price,
            discount,
          });
        } else {
          const existingItem = state.cartItems[existingItemIndex]; // ✅ define correctly
          existingItem.quantity += newItem.quantity;
          existingItem.totalItemPrice += newItem.price * newItem.quantity;
          existingItem.originalPrice = newItem.originalPrice || newItem.price;
          existingItem.discount = discount;
        }


      // if (existingItemIndex === -1) {
      //   state.cartItems.push({
      //     ...newItem,
      //     quantity: newItem.quantity,
      //     totalItemPrice: newItem.quantity * newItem.price,
      //     originalPrice: newItem.originalPrice || newItem.price, // add originalPrice
      //     discount, // add discount %
      //   });
      // } else {
      //   state.cartItems[existingItemIndex].quantity += newItem.quantity;
      //   state.cartItems[existingItemIndex].totalItemPrice +=
      //     newItem.price * newItem.quantity;
      //   existingItem.totalItemPrice += newItem.price * newItem.quantity;
      //   existingItem.originalPrice = newItem.originalPrice || newItem.price;
      //   existingItem.discount = discount;
      // }

      // ✅ **Changes added here:**
      // totalQuantity ko dynamically calculate kar rahe hain
      state.totalQuantity = state.cartItems.reduce(
        (acc, item) => acc + item.quantity,
        0
      );

      // totalPrice ko dynamically calculate kar rahe hain
      state.totalPrice = state.cartItems.reduce(
        (acc, item) => acc + item.totalItemPrice,
        0
      );
      state.totalOriginalPrice = state.cartItems.reduce(
        (acc, item) => acc + item.originalPrice * item.quantity,
        0
      );

    },

    removeFromCart: (state, action) => {
  const itemToRemove = action.payload; // { _id, quantity, price }

  const existingItemIndex = state.cartItems.findIndex(
    (item) => item._id === itemToRemove._id
  );

  if (existingItemIndex === -1) return; // agar item cart me nahi hai, return

  const existingItem = state.cartItems[existingItemIndex];

  // agar remove karne wali quantity >= current quantity, poora item remove karo
  if (itemToRemove.quantity >= existingItem.quantity) {
    state.cartItems.splice(existingItemIndex, 1); // sirf ye item remove
  } else {
    // quantity reduce karo
    existingItem.quantity -= itemToRemove.quantity;
    existingItem.totalItemPrice -= itemToRemove.price * itemToRemove.quantity;
  }

  // totalQuantity, totalPrice, totalOriginalPrice update karo
  state.totalQuantity = state.cartItems.reduce(
    (acc, item) => acc + item.quantity,
    0
  );

  state.totalPrice = state.cartItems.reduce(
    (acc, item) => acc + item.totalItemPrice,
    0
  );

  state.totalOriginalPrice = state.cartItems.reduce(
    (acc, item) => acc + item.originalPrice * item.quantity,
    0
  );
},


    // removeFromCart: (state, action) => {
    //   const ItemToRemove = action.payload;

    //   const existingItemIndex = state.cartItems.findIndex(
    //     (item) => item._id === ItemToRemove._id
    //   );

    //   if (existingItemIndex === -1) return;

    //   const existingItem = state.cartItems[existingItemIndex];
    //   existingItem.quantity -= ItemToRemove.quantity;
    //   existingItem.totalItemPrice -= ItemToRemove.price * ItemToRemove.quantity;

    //   (state.totalQuantity -= ItemToRemove.quantity),
    //     (state.totalPrice = Number(
    //       (
    //         state.totalPrice -
    //         ItemToRemove.price * ItemToRemove.quantity
    //       ).toFixed(2)
    //     ));
    //   if (existingItem.quantity <= 0) {
    //     state.cartItems = state.cartItems.splice(existingItemIndex, 1);
    //         state.cartItems = state.cartItems.filter(
    //           (item) => item._id !== ItemToRemove._id
    //         );
    //   }
    //   state.totalOriginalPrice = state.cartItems.reduce(
    //     (acc, item) => acc + item.originalPrice * item.quantity,
    //     0
    //   );

    // },

    emptyCart: (state) => {
      state.cartItems = [];
      state.totalQuantity = 0;
      state.totalPrice = 0;
      state.totalOriginalPrice = 0;

    },
  },
});

export const {addToCart, removeFromCart, emptyCart} = cartSlice.actions;

export default cartSlice.reducer;
