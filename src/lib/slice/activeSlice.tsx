import { createSlice, PayloadAction } from "@reduxjs/toolkit";

type ActiveSliceProps = {
    activeTab: string;
    isFocused:boolean;
  };
  
  const initialState: ActiveSliceProps = {
    activeTab: '',
    isFocused:false
  };

  const activeSlice = createSlice({
    name: "activeTab",
    initialState,
    reducers: {
        setActiveTab(state, action: PayloadAction<string>) {
            state.activeTab = action.payload;
          },
      setisFocused(state, action: PayloadAction<boolean>) {
        state.isFocused = action.payload;
      },
  
    },
  });

  export const { setisFocused, setActiveTab } = activeSlice.actions;
export default activeSlice.reducer;