import { apiSlice } from "./apiSlice";

export const BrokerApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getBrokesByName: builder.query({
      query: ({ url, filterBrokerData }) => ({
        url: `/brokers/filter/web?${url}`,
        method: "POST",
        body: filterBrokerData,
      }),
    }),
    getBrokesSearchFilter: builder.query({
      query: (body) => ({
        url: `/brokers/filter/web`,
        method: "POST",
        body: body,
      }),
    }),
    getBrokerByFirmID: builder.query({
      query: (args) => ({
        url: `/user/user/get-agents?${args}`,
      }),
    }),
    getBrokerByName: builder.query({
      query: (filterBrokerData) => ({
        url: `/brokers/filter/web`,
        method: "POST",
        body: filterBrokerData,
        params: filterBrokerData
      }),
    }),
    getSubRegionCounts: builder.query({
      query: (args) => {
        const { id, body } = args;
        return {
          url: `/brokers/sub-region/count/${id}`,
          method: "POST",
          body,
        };
      },
    }),
    getLocalityCounts: builder.query({
      query: (args) => {
        const { id, body } = args;
        return {
          url: `/brokers/locality/count/${id}`,
          method: "POST",
          body,
        };
      },
    }),
    getProjectCounts: builder.query({
      query: (args) => {
        const { id, body } = args;
        return {
          url: `/brokers/project/count/${id}`,
          method: "POST",
          body,
        };
      },
    }),
  }),
});

export const {
  useGetBrokesByNameQuery,
  useGetBrokesSearchFilterQuery,
  useGetBrokerByFirmIDQuery,
  useGetBrokerByNameQuery,
  useGetSubRegionCountsQuery,
  useGetLocalityCountsQuery,
  useGetProjectCountsQuery,
} = BrokerApiSlice;
