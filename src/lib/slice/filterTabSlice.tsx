import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { StringBuffer } from "google-libphonenumber";

interface FilterTab {
  activeTab: string;
  sectionTab: string;
}

const initialState: FilterTab = {
  activeTab: "",
  sectionTab: "",
};

const filterTabSlice = createSlice({
  name: "filterTab",
  initialState,
  reducers: {
    updateFilterTab: (state, action) => {
      return action.payload;
    },
  },
});

export const { updateFilterTab } = filterTabSlice.actions;

export default filterTabSlice.reducer;
