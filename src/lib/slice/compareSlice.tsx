import { createSlice } from "@reduxjs/toolkit";

const initialState =
  typeof window !== "undefined"
    ? localStorage?.getItem("reCompare")
      ? JSON.parse(localStorage?.getItem("reCompare") as any)
      : { listings: [], projects: [] }
    : null;

const compareSlice = createSlice({
  name: "compare",
  initialState,
  reducers: {
    addToCompare: (state, action) => {
      if (action.payload.listing) {
        // Note: we only need listing_name, listing_location, sale_consideration and discount_price
        const {
          _id,
          // listing_details: {
          // listing_name,
          // listing_location,
          // project: {
          //   locality_and_address: {
          //     address: { locality, sub_region },
          //   },
          //   media: { sample_flats },
          // },
          // },
          // commercial_details: {
          //   property_purpose,
          //   monthly_rent,
          //   sale_considration,
          //   discount_price,
          //   security_deposit,
          // },
          listingName,
          listingLocation,
          images,
          propertyPurpose,
          discountPrice,
          price,
          securityDeposit,
        } = action.payload.listing;
        // const listing_location = `${locality}, ${sub_region}`;

        const existingListing = state.listings.find(
          (listing: Record<string, any>) => listing._id === _id
        );

        if (existingListing) {
          state.listings = state.listings.filter(
            (listing: Record<string, any>) => listing._id !== _id
          );
        } else {
          state.listings = [
            ...state.listings,
            {
              listingName,
              listingLocation,
              images,
              propertyPurpose,
              discountPrice,
              price,
              securityDeposit,
              _id,
            },
          ];
        }
      }

      if (action.payload.project) {
        const {
          _id,
          general_information: { project_name },
          locality_and_address: {
            address: { locality, sub_region },
          },
          media: { images },
        } = action.payload.project;

        const project_location = `${locality}, ${sub_region}`;

        const existingProject = state.projects.find(
          (project: Record<string, any>) => project._id === _id
        );

        if (existingProject) {
          state.projects = state.projects.filter(
            (project: Record<string, any>) => project._id !== _id
          );
        } else {
          state.projects = [
            ...state.projects,
            {
              _id,
              project_name,
              project_location,
              images,
            },
          ];
        }
      }

      // if the lenght of compare is more than 3 then throw an error
      //   if (state.listings.length > 3) {
      //     return {
      //       ...state,
      //       error: "You can only compare 3 listings at a time",
      //     };
      //   }

      // Save the listings to local storage
      localStorage.setItem("reCompare", JSON.stringify(state));
    },
    removeFromCompare: (state, action) => {
      if (action.payload.listing) {
        state.listings = state.listings.filter(
          (listing: Record<string, any>) =>
            listing._id !== action.payload.listing
        );
      }

      if (action.payload.project) {
        state.projects = state.projects.filter(
          (project: Record<string, any>) =>
            project._id !== action.payload.project
        );
      }
      // Save the listings to local storage
      localStorage.setItem("reCompare", JSON.stringify(state));
    },
    // NOTE: here we need to reset state for when a user logs out so the next
    // user doesn't inherit the previous users listings and projects
    resetCompare: (state) => {
      state.listings = initialState.listings;
      state.projects = initialState.projects;
      // Save the listings to local storage
      localStorage.setItem("reCompare", JSON.stringify(state));
    },
    compareOnLoad: (state, action) => {
      if (action.payload.listing) {
        // Note: we only need listing_name, listing_location, sale_consideration and discount_price
        const listing = action.payload.listing ?? {};
        const listingDetails = listing.listing_details ?? {};
        const project = listingDetails.project ?? {};
        const projectAddress = project.locality_and_address?.address ?? {};
        const listingAddress = listing.listing_address ?? {};
        const locality =
          listingAddress.locality ??
          projectAddress.locality ??
          "";
        const sub_region =
          listingAddress.sub_region ??
          listingAddress.subregion ??
          projectAddress.sub_region ??
          "";
        const listing_location = [locality, sub_region].filter(Boolean).join(", ");
        const sample_flats = project.media?.sample_flats ?? [];
        const apartment = listing.images?.apartment ?? [];
        const {
          _id,
          listing_name,
        } = listingDetails;
        const {
          property_purpose,
          monthly_rent,
          sale_considration,
          discount_price,
        } = listing.commercial_details ?? {};

        const existingListing = state.listings.find(
          (listing: Record<string, any>) => listing._id === _id
        );

        if (!existingListing) {
          state.listings = [
            ...state.listings,
            {
              _id,
              listing_name,
              listing_location,
              property_purpose,
              monthly_rent,
              sale_considration,
              discount_price,
              sample_flats,
              apartment,
            },
          ];
        }
      }

      if (action.payload.project) {
        const project = action.payload.project ?? {};
        const projectAddress = project.locality_and_address?.address ?? {};
        const listingAddress = project.listing_address ?? {};
        const locality =
          listingAddress.locality ??
          projectAddress.locality ??
          "";
        const sub_region =
          listingAddress.sub_region ??
          listingAddress.subregion ??
          projectAddress.sub_region ??
          "";
        const project_location = [locality, sub_region].filter(Boolean).join(", ");
        const {
          _id,
          general_information: { project_name } = {},
          media: { images } = {},
        } = project;

        const existingProject = state.projects.find(
          (project: Record<string, any>) => project._id === _id
        );

        if (!existingProject) {
          state.projects = [
            ...state.projects,
            {
              _id,
              project_name,
              project_location,
              images,
            },
          ];
        }
      }

      // Save the listings to local storage
      localStorage.setItem("reCompare", JSON.stringify(state));
    },
  },
});

export const { addToCompare, removeFromCompare, resetCompare, compareOnLoad } =
  compareSlice.actions;

export default compareSlice.reducer;
