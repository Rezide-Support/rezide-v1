import { apiSlice } from "./apiSlice";

export const projectApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getProject: builder.query({
      query: ({ id, responseType }) => ({
        url: `/Inventory/project/${id}`,
        params: { responseType },
      }),
    }),
    getProjects: builder.query({
      query: (body) => ({
        url: `/Inventory/project/mobile`,
        method: "POST",
        body: body,
      }),
    }),
    getProjectsAll: builder.query({
      query: (body) => ({
        url: `/inventory/Listing/mobile/all`,
        method: "POST",
        body,
      }),
    }),
    getAllProjectsSearch: builder.query({
      query: (body) => ({
        url: `/Inventory/project/mobile`,
        method: "POST",
        body: body,
      }),
    }),
    getProjectsByLocalityId: builder.mutation({
      query: (body) => ({
        url: `/Inventory/project/mobile`,
        method: "POST",
        body: body,
      }),
    }),
    getProjectSimilar: builder.mutation({
      query: (id) => `/Inventory/project/${id}`,
    }),
    getListingAvailable: builder.mutation({
      query: (body) => ({
        url: `/inventory/Listing/mobile/all`,
        method: "POST",
        body: body,
      }),
    }),
    getProjectBrochure: builder.query({
      query: (url) => `/file/upload/${url}`,
    }),
    getLocalitySearch: builder.query({
      query: (query) => `/repository/locality/search/list/${query}`,
    }),
    getProjectsByID: builder.query({
      query: (body) => ({
        url: `/Inventory/project/ids`,
        method: "POST",
        body: body,
      }),
    }),
    getProjectsByFilters: builder.query({
      query: (body) => ({
        url: `/Inventory/project/filter/new`,
        method: "POST",
        body: body,
      }),
    }),
    getProjectsByFiltersCount: builder.query({
      query: (body) => ({
        url: `/Inventory/project/filter/new/count`,
        method: "POST",
        body: body,
      }),
    }),
    getProjectsByName: builder.mutation({
      query: (body) => ({
        url: `/Inventory/project/filter/new`,
        method: "POST",
        body: body,
      }),
    }),
    getTowerList: builder.query({
      query: (id) => `inventory/tower/tower-list?project_id=${id}`,
    }),
    getProjectFloorPlan: builder.query({
      query: (id) => `/Inventory/project/floor-plan/${id}`,
    }),
    getUnitPlans: builder.query({
      query: ({ projectId, bhk }) => ({
        url: `/inventory/project/detail-price-range`,
        params: {
          project_id: projectId,
          selected_price_range: bhk,
        },
      }),
    }),
  }),
});

export const {
  useGetProjectQuery,
  useGetLocalitySearchQuery,
  useGetProjectsQuery,
  useGetProjectsAllQuery,
  useGetAllProjectsSearchQuery,
  useGetProjectsByLocalityIdMutation,
  useGetProjectBrochureQuery,
  useGetProjectSimilarMutation,
  useGetListingAvailableMutation,
  useGetProjectsByIDQuery,
  useGetProjectsByFiltersQuery,
  useGetProjectsByFiltersCountQuery,
  useGetProjectsByNameMutation,
  useGetTowerListQuery,
  useGetProjectFloorPlanQuery,
  useGetUnitPlansQuery,
} = projectApiSlice;
