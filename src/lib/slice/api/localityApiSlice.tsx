import { apiSlice } from "./apiSlice";

export const localityApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getLocality: builder.query({
      query: (id) => `/Repository/Locality/${id}`,
    }),
    getLocalities: builder.query({
      query: (body) => ({
        url: `/Repository/Locality${`?page=${body.page}&pageSize=${body.pageSize}`}`,
      }),
    }),
    getLocalitiesFilter: builder.query({
      query: ({ url, filterDataSearch }) => ({
        url: `/Repository/Locality/filter?${url}`,
        method: "POST",
        body: filterDataSearch,
      }),
    }),
    getLandmarks: builder.query({
      query: ({ projectId, category }) =>
        `/repository/locality/landmark/${projectId}?category=${category}&pageSize=4`,
    }),
    getLocalitiesByRegion: builder.query({
      query: (body) => ({
        url: `/repository/sub_region/by-region?region=${body.region}&page=${body.page}&pageSize=${body.pageSize}&searchQuery=${body.searchQuery}`,
        method: "GET",
        // body: body,
      }),
    })
  }),
});

export const {
  useGetLocalityQuery,
  useGetLocalitiesQuery,
  useGetLocalitiesFilterQuery,
  useGetLandmarksQuery,
  useGetLocalitiesByRegionQuery
} = localityApiSlice;
