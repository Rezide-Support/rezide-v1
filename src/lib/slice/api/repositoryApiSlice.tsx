import { apiSlice } from "./apiSlice";

export const repositoryApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getSalutation: builder.query({
      query: (id) => `/repository/salutation/${id}`,
    }),
    getSalutations: builder.query({
      query: (body) => ({
        url: `/repository/salutation/`,
      }),
    }),
    getAvailabilityStatus: builder.query({
      query: (body) => ({
        url: `/repository/availabilityStatus/`,
      }),
    }),
    getBHKS: builder.query({
      query: (body) => ({
        url: `/repository/bhk/`,
      }),
    }),
    getFurnishings: builder.query({
      query: (body) => ({
        url: `/repository/furnishing/`,
      }),
    }),
    getProjectTypes: builder.query({
      query: () => ({
        url: `/repository/projectType/`,
      }),
    }),
    getLabels: builder.query({
      query: () => ({
        url: `/repository/label/`,
      }),
    }),
    getPartitionLabels: builder.query({
      query: () => ({
        url: `/repository/partitionLabel/`,
      }),
    }),
    getConfigTypes: builder.query({
      query: () => ({
        url: `/repository/configType/`,
      }),
    }),
    getCities: builder.query({
      query: (params: { query?: string; page?: number; pageSize?: number }) => ({
        url: `/master/city/search`,
        params,
      }),
    }),
     getViews: builder.query({
      query: (body) => ({
        url: `/repository/apartment-view-group/by-headers?header=${body.header}&page=${body.page}&pageSize=${body.pageSize}&searchQuery=${body.searchQuery}`,
        method: "GET",
      }),
    }),
  }),
});

export const {
  useGetSalutationQuery,
  useGetSalutationsQuery,
  useGetAvailabilityStatusQuery,
  useGetBHKSQuery,
  useGetFurnishingsQuery,
  useGetProjectTypesQuery,
  useGetLabelsQuery,
  useGetPartitionLabelsQuery,
  useGetConfigTypesQuery,
  useGetCitiesQuery,
  useGetViewsQuery
} = repositoryApiSlice;
