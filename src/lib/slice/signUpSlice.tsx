import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { StringBuffer } from "google-libphonenumber";

interface FormData {
  user_group: string;
  user_role: string;
  salutation: string;
  firstname: string;
  lastname: string;
  email: string;
  phone: string;
  password: string;
}

const initialState: FormData = {
  user_group: "",
  user_role: "",
  salutation: "",
  firstname: "",
  lastname: "",
  email: "",
  phone: "",
  password: "",
};

const signUpSlice = createSlice({
  name: "formData",
  initialState,
  reducers: {
    updateFormData: (state, action) => {
      return action.payload;
    },
  },
});

export const { updateFormData } = signUpSlice.actions;

export default signUpSlice.reducer;
