import { apiSlice } from "./apiSlice";

const KIOSK_URL = "https://api.rezide.in/v1/kiosk";

export const kioskApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    showInterest: builder.mutation({
      query: (body) => ({
        url: `${KIOSK_URL}/listing/new/request`,
        method: "POST",
        body,
      }),
    }),
    listApartment: builder.mutation({
      query: (body) => ({
        url: `${KIOSK_URL}/unit/new/request`,
        method: "POST",
        body,
      }),
    }),
    lookingForApartment: builder.mutation({
      query: (body) => ({
        url: `${KIOSK_URL}/lead/new/request`,
        method: "POST",
        body,
      }),
    }),
    getKioskAgents: builder.query({
      query: (id) => ({
        url: `${KIOSK_URL}/project/broker/list`,
        params: {
          id,
        },
      }),
    }),
    getTowerStack: builder.query({
      query: ({ project_id, tower_id }) => ({
        url: `${KIOSK_URL}/tower/stack`,
        params: {
          project_id,
          tower_id,
        },
      }),
    }),
  }),
});

export const {
  useShowInterestMutation,
  useListApartmentMutation,
  useLookingForApartmentMutation,
  useGetKioskAgentsQuery,
  useGetTowerStackQuery,
} = kioskApiSlice;
