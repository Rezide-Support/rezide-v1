import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { StringBuffer } from "google-libphonenumber";

interface FilterData {
  sortBy: string;
  page: string;
  pageSize: string;
  project: string;
  views: string|string[];
  project_id: string;
  searchQuery: string;
  locality: any;
  selectedBudget:string|string[]
  region: any;
  sub_region: any;
  project_names_localities_subRegions: any;
  project_names_localities: string;
  property_purpose: string;
  availability: string;
  project_type: string;
  city?: string | string[];
  project_age: string | string[];
  bhk: string;
  furnishing: string;
  minBudget: string;
  maxBudget: string;
  minArea: string;
  maxArea: string;
  building_type: string;
  no_of_bathrooms: string;
  no_of_balconies: string;
  no_of_parkings: string;
  listing_with: string;
  building_age: string;
  floor_range: string;
  time_on_rezide: string;
  exit_direction: string;
  subRegions:string|string[];
  preffered_apartment: string;
  unit_type: string;
  project_new: string;
  project_uc: string;
  project_rtm: string;
  buttonActive: string;
  total_result: number;
  selected_filters_count?: number;
  project_with?:any;
  // headerCount?:any;
}

const initialState: FilterData = {
  sortBy: "",
  locality: "",
  region: "",
  sub_region: "",
  subRegions:"",
  selectedBudget:[],
  project_names_localities_subRegions: "",
  page: "",
  pageSize: "",
  views:"",
  project: "",
  project_id: "",
  searchQuery: "",
  city: "",
  project_names_localities: "",
  property_purpose: "",
  availability: "",
  project_type: "",
  project_age: "",
  bhk: "",
  furnishing: "",
  minBudget: "",
  maxBudget: "",
  minArea: "",
  maxArea: "",
  building_type: "",
  no_of_bathrooms: "",
  no_of_balconies: "",
  no_of_parkings: "",
  listing_with: "",
  building_age: "",
  floor_range: "",
  time_on_rezide: "",
  exit_direction: "",
  preffered_apartment: "",
  unit_type: "",
  project_new: "",
  project_uc: "",
  project_rtm: "",
  buttonActive: "",
  total_result: 0,
  selected_filters_count: 0,
  project_with:""
};

const filterFormSlice = createSlice({
  name: "filterData",
  initialState,
  reducers: {
    updateFilterData: (state, action) => {
      return action.payload;
    },
    resetFilterData: () => initialState,
  },
});

export const { updateFilterData, resetFilterData } = filterFormSlice.actions;

export default filterFormSlice.reducer;
