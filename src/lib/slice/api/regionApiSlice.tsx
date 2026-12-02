import { apiSlice } from "./apiSlice";

export const regionApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getRegions: builder.query({
      query: (args) => {
        const cityId = args?.cityId;
        return {
          url: `/master/region`,
          params: cityId ? { city: cityId } : undefined,
        };
      },
    }),
    getSubRegionsByRegion: builder.mutation({
      query: (body) => ({
        url: `/repository/sub_region/regions`,
        method: "POST",
        body: body,
      }),
    }),
    getSubRegions: builder.query({
      query: (body) => ({
        url: `/repository/sub_region/regions`,
        method: "POST",
        body: body,
      }),
    }),
    getLocalityBySubRegion: builder.mutation({
      query: (body) => ({
        url: `/repository/locality/sub-regions`,
        method: "POST",
        body: body,
      }),
    }),
  }),
});

export const {
  useGetRegionsQuery,
  useGetSubRegionsByRegionMutation,
  useGetSubRegionsQuery,
  useGetLocalityBySubRegionMutation,
} = regionApiSlice;
