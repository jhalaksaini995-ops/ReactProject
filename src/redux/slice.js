import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  items: localStorage.getItem("cart")
    ? JSON.parse(localStorage.getItem("cart"))
    : [],
};
export const AddToCart = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addItems: (state, action) => {
      // check if item already exists
      const exists = state.items.find((item) => item.id === action.payload.id);

      if (!exists) {
        state.items.push(action.payload);
        localStorage.setItem("cart", JSON.stringify(state.items));
      }
    },
    removeItems: (state, action) => {
      console.log("anshul");
      const cartData = state.items.filter(
        (item) => item.id != action.payload.id
      );
      state.items = cartData;
      localStorage.setItem("cart", JSON.stringify(cartData));
    },
    clearItems: (state) => {
      state.value = 0;
    },
  },
});
export const { addItems, removeItems, clearItems } = AddToCart.actions;
export default AddToCart.reducer;
