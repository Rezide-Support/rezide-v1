"use strict";
exports.__esModule = true;
exports.updateFilterData = void 0;
var toolkit_1 = require("@reduxjs/toolkit");
var initialState = {
    sortBy: "",
    locality: "",
    region: "",
    sub_region: "",
    project_names_localities_subRegions: "",
    page: "",
    pageSize: "",
    project: "",
    project_id: "",
    searchQuery: "",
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
    total_result: 0
};
var filterFormSlice = toolkit_1.createSlice({
    name: "filterData",
    initialState: initialState,
    reducers: {
        updateFilterData: function (state, action) {
            return action.payload;
        }
    }
});
exports.updateFilterData = filterFormSlice.actions.updateFilterData;
exports["default"] = filterFormSlice.reducer;
