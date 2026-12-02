import { apiSlice } from "./apiSlice";

const HOME_URL = "/inventory/project/home-page";
const LISTING_URL = "/inventory/listing/home-page";

const homeSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getPossessionData: builder.query({
      query: ({ status, location }) => ({
        url: `${HOME_URL}/possession`,
        params: {
          status,
          location,
        },
      }),
    }),
    getBudgetData: builder.query({
      query: ({ location }) => ({
        url: `${HOME_URL}/budget`,
        params: {
          location,
        },
      }),
    }),
    getSaleData: builder.query({
      query: ({ property, subType }) => ({
        url: `${LISTING_URL}`,
        params: {
          property,
          subType,
        },
      }),
    }),
    getLocalitiesData: builder.query({
      query: ({ location }) => ({
        url: `${HOME_URL}/locality`,
        // params: {
        //       location
        // },
      }),
    }),
    getDevelopersData: builder.query({
      query: ({ location }) => ({
        url: `${HOME_URL}/developers`,
        params: {
          location,
        },
      }),
    }),
  }),
});

export const {
  useGetPossessionDataQuery,
  useGetBudgetDataQuery,
  useGetSaleDataQuery,
  useGetLocalitiesDataQuery,
  useGetDevelopersDataQuery,
} = homeSlice;
