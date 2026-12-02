import { createSlice } from "@reduxjs/toolkit";

type ImageSliceStore = {
  url?: string;
  isOpen: boolean;
};

const initialState: ImageSliceStore = {
  url: undefined,
  isOpen: false,
};

const imageSlice = createSlice({
  name: "toggle",
  initialState,
  reducers: {
    onOpen: (state) => {
      state.isOpen = true;
      state.url = undefined;
    },
    onClose: (state) => {
      state.isOpen = false;
      state.url = undefined;
    },
    onReplace: (state, action) => {
      state.isOpen = true;
      state.url = action.payload;
    },
  },
});

export const { onOpen, onClose, onReplace } = imageSlice.actions;

export default imageSlice.reducer;
