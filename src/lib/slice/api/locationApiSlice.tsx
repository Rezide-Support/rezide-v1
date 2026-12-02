import { apiSlice } from "./apiSlice";
import { LOCATION_URL } from "@/lib/constants";

export const locationApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    addLocation: builder.mutation({
      query: (body) => ({
        url: LOCATION_URL,
        method: "POST",
        body,
      }),
      invalidatesTags: ["Location"],
    }),
    editLocation: builder.mutation({
      query: ({ id, ...body }) => ({
        url: `${LOCATION_URL}/${id}`,
        method: "PUT",
        body,
      }),
      invalidatesTags: ["Location"],
    }),
    deleteLocation: builder.mutation({
      query: (id) => ({
        url: `${LOCATION_URL}/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Location"],
    }),
    getLocation: builder.query({
      query: (id) => `${LOCATION_URL}/${id}`,
      keepUnusedDataFor: 24 * 60 * 60,
    }),
    getLocations: builder.query({
      query: (params) => ({ url: LOCATION_URL, params }),
      keepUnusedDataFor: 24 * 60 * 60,
    }),
  }),
});

export const {
  useAddLocationMutation,
  useEditLocationMutation,
  useDeleteLocationMutation,
  useGetLocationQuery,
  useGetLocationsQuery,
} = locationApiSlice;
