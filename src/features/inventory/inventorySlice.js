import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  items: [],
};

const inventorySlice = createSlice({
  name: "inventory",
  initialState,
  reducers: {
    addItem: (state, action) => {
      const newItem = {
        id: Date.now(),
        name: action.payload.name,
        quantity: action.payload.quantity,
      };
      state.items.push(newItem);
    },
  },
});

export const { addItem } = inventorySlice.actions;
export default inventorySlice.reducer;