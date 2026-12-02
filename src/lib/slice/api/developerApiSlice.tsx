import { apiSlice } from "./apiSlice";

export const DeveloperApiSlice = apiSlice.injectEndpoints({
    endpoints: (builder) => ({
        getDeveloperByID: builder.query({
            query: ({ id }) => ({
                url: `/repository/developer/${id}`,
                method: "GET",
            }),
        }),
        submitDeveloperContactLead: builder.mutation({
            query: (body) => ({
                url: `/lead/developer-contact`,
                method: "POST",
                body,
            }),
        }),
    }),
});

export const {
    useGetDeveloperByIDQuery,
    useLazyGetDeveloperByIDQuery,
    useSubmitDeveloperContactLeadMutation,
} = DeveloperApiSlice;
