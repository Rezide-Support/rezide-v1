import { ReadonlyURLSearchParams } from "next/navigation";
import { apiSlice } from "./apiSlice";

export const listingApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getListing: builder.query({
      query: (id) => `/inventory/Listing/${id}`,
    }),
    getListings: builder.query({
      query: (body) => ({
        url: `/inventory/Listing/mobile/all`,
        method: "POST",
        body: body,
      }),
    }),
    getListingsNew: builder.query({
      query: (body) => ({
        url: `/inventory/Listing/mobile/new/all`,
        method: "POST",
        body: body,
      }),
    }),
    getListingWithParams: builder.query({
      query: ({ args, body }) => ({
        url: `/inventory/Listing/mobile/all`,
        params: args,
        method: "POST",
        body: body,
      }),
    }),
    getListingsCount: builder.query({
      query: ({ args, body }) => ({
        url: `/inventory/Listing/mobile/filter/count`,
        params: args,
        method: "POST",
        body: body,
      }),
    }),
    getListingsByProjectId: builder.mutation({
      query: (body) => ({
        url: `/inventory/Listing/mobile/all`,
        method: "POST",
        body: body,
      }),
    }),
    getListingsByListingID: builder.mutation({
      query: (id) => ({
        url: `/inventory/Listing/${id}`,
      }),
    }),
    getProjectBycombineWith: builder.mutation({
      query: (body) => ({
        url: `/Inventory/unit/specific`,
        method: "POST",
        body: body,
      }),
    }),
    getBroker: builder.query({
      query: (id) => `/brokers/get-broker/${id}`,
    }),
    getBrokerByLisitngId: builder.mutation({
      query: (id) => `/brokers/get-broker/${id}`,
    }),
    getSimilarListing: builder.mutation({
      query: (id) => `/inventory/Listing/${id}`,
    }),
    getListingFilterCounter: builder.query({
      query: (body) => ({
        url: `/inventory/Listing/mobile/filter/count`,
        method: "POST",
        body: body,
      }),
    }),
    addShortlist: builder.mutation({
      query: (args) => ({
        url: `/shortlist/user/statistic/${args}`,
        method: "POST",
      }),
    }),
    getShortlisted: builder.query({
      query: (args) => ({
        url: `/shortlist/user/statistic/${args}`,
      }),
    }),
    getOffers: builder.query({
      query: (id) => ({
        url: `/offer/${id}?utm_source=web`,
        method: "POST",
      }),
    }),
    getListingsByID: builder.query({
      query: (body) => ({
        url: `/Inventory/listing/ids`,
        method: "POST",
        body: body,
      }),
    }),
    addViewed: builder.mutation({
      query: (args) => ({
        url: `/user/statistic/last/visit/${args}`,
        method: "POST",
      }),
    }),
    getViewed: builder.query({
      query: (args) => ({
        url: `/user/statistic/last/visi/${args}`,
      }),
    }),
    getShared: builder.query({
      query: (args) => ({
        url: `/share/listing/user/shared`,
        params: args,
      }),
    }),
  }),
});

export const {
  useGetListingQuery,
  useGetListingsQuery,
  useGetListingsNewQuery,
  useGetListingWithParamsQuery,
  useGetListingsCountQuery,
  useGetListingsByProjectIdMutation,
  useGetListingsByListingIDMutation,
  useGetProjectBycombineWithMutation,
  useGetBrokerByLisitngIdMutation,
  useGetBrokerQuery,
  useGetSimilarListingMutation,
  useGetListingFilterCounterQuery,
  useAddShortlistMutation,
  useGetShortlistedQuery,
  useGetOffersQuery,
  useGetListingsByIDQuery,
  useAddViewedMutation,
  useGetViewedQuery,
  useGetSharedQuery,
} = listingApiSlice;
