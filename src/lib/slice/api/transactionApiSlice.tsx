import { ReadonlyURLSearchParams } from "next/navigation";
import { apiSlice } from "./apiSlice";

export const transactionApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getTransactions: builder.query({
      query: ({ url, filterData }) => ({
        url: `/transaction/filter?${url}`,
        method: "POST",
        body: filterData,
      }),
    }),
  }),
});

export const { useGetTransactionsQuery } = transactionApiSlice;
