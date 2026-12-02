import { createSlice } from "@reduxjs/toolkit";

type UserAuthSliceStore = {
  isOpen: boolean;
};

const initialState: UserAuthSliceStore = {
  isOpen: false,
};

const userAuthSlice = createSlice({
  name: "search",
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

export const { onOpen, onClose, toggle } = userAuthSlice.actions;

export default userAuthSlice.reducer;
