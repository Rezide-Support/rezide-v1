import { createSlice } from "@reduxjs/toolkit";

type ConfirmSliceStore = {
  isOpen: boolean;
};

const initialState: ConfirmSliceStore = {
  isOpen: false,
};

const confirmSlice = createSlice({
  name: "confirm",
  initialState,
  reducers: {
    onOpen: (state) => {
      state.isOpen = true;
    },
    onClose: (state) => {
      state.isOpen = false;
    },
    toggle: (state) => {
      state.isOpen = !state.isOpen;
    },
  },
});

export const { onOpen, onClose, toggle } = confirmSlice.actions;

export default confirmSlice.reducer;
