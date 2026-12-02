import { createSlice, PayloadAction } from "@reduxjs/toolkit";

type FilterSliceProps = {
  isOpen: boolean;
  isFocused:boolean;
};

const initialState: FilterSliceProps = {
  isOpen: false,
  isFocused:false
};

const filterSlice = createSlice({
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
    setisFocused(state, action: PayloadAction<string>) {
      state.isFocused = !state.isFocused;
    },

  },
});

export const { onOpen, onClose, toggle, setisFocused } = filterSlice.actions;

export default filterSlice.reducer;
