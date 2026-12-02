import { apiSlice } from "./apiSlice";

export const inventoryApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getUnitByUnitID: builder.mutation({
      query: (id) => `/inventory/unit/${id}`,
    }),
    getUnitsById: builder.query({
      queryFn: (ids) => {
        const promises = ids.map((id: any) => {
          return fetch(`/inventor/unit/${id}`).then((res) => res.json());
        });

        return Promise.all(promises).then((results) => {
          return { data: results };
        });
      },
    }),
  }),
});

export const { useGetUnitByUnitIDMutation, useLazyGetUnitsByIdQuery } =
  inventoryApiSlice;
