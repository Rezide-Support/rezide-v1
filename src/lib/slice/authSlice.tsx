import { createSlice } from "@reduxjs/toolkit";


interface AuthState {
  userInfo: any; // Replace with your actual user info type
  isAuthenticated: boolean;
  pendingDownload: (() => void) | null; // Ensure this is a callable function or null
}

const initialState:AuthState = {
  userInfo:
    typeof window !== "undefined" && localStorage.getItem("userInfo")
      ? JSON.parse(localStorage.getItem("userInfo") as any)
      : null,
  isAuthenticated:
    typeof window !== "undefined" && localStorage.getItem("userInfo")
      ? true
      : false, // Set based on stored userInfo
  pendingDownload: null, // Store pending download action
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setCredentials: (state, action) => {
      state.userInfo = action.payload;
      state.userInfo.rand = Math.floor(Math.random() * 12);
      state.isAuthenticated = true; // Update authentication state
      localStorage.setItem("userInfo", JSON.stringify(state.userInfo));
    },
    logout: (state) => {
      state.userInfo = null;
      state.isAuthenticated = false;
      localStorage.removeItem("userInfo");
    },
    setPendingDownload: (state, action) => {
      state.pendingDownload = action.payload; // Store pending function
    },
  },
});

export const { setCredentials, logout, setPendingDownload } = authSlice.actions;
export default authSlice.reducer;
