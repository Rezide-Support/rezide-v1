import { apiSlice } from "./apiSlice";
import { USER_URL } from "@/lib/constants";

export const userApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    login: builder.mutation({
      query: (body) => ({
        url: `${USER_URL}/login`,
        method: "POST",
        body: {
          ...body,
          type: "customer",
        },
      }),
      invalidatesTags: ["User"],
    }),
    loginOTP: builder.mutation({
      query: ({ otp, phone }) => ({
        url: `${USER_URL}/login/user/${otp}?phone=${phone}`,
      }),
    }),
    logout: builder.mutation({
      query: () => ({
        url: `${USER_URL}/logout`,
        method: "POST",
      }),
    }),
    // forgotPassword: builder.mutation({
    //     query: (body) => ({
    //         url: `${USER_URL}/forgot-password`,
    //         method: "POST",
    //         body,
    //     }),
    // }),
    // resetPassword: builder.mutation({
    //     query: (body) => ({
    //         url: `${USER_URL}/reset-password`,
    //         method: "POST",
    //         body,
    //     }),
    // }),
    sendOTP: builder.mutation({
      query: (phone) => ({
        url: `${USER_URL}/send/sms/otp/${phone}`,
      }),
    }),
    sendMobileOTP: builder.mutation({
      query: (phone) => ({
        url: `${USER_URL}/login/otp/mobile/${phone}?role=customer`,
      }),
    }),
    verifyOTP: builder.mutation({
      query: ({ code, phone }) => ({
        url: `${USER_URL}/verify/sms/${code}?phone=${phone}`,
      }),
    }),
    addUser: builder.mutation({
      query: (body) => ({
        url: USER_URL,
        method: "POST",
        body: body,
      }),
      invalidatesTags: ["User"],
    }),
    editUser: builder.mutation({
      query: ({ id, ...body }) => ({
        url: `${USER_URL}/${id}`,
        method: "PUT",
        body,
      }),
      invalidatesTags: ["User"],
    }),
    deleteUser: builder.mutation({
      query: (id) => ({
        url: `${USER_URL}/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["User"],
    }),
    changePassword: builder.mutation({
      query: (body) => ({
        url: `${USER_URL}/change-password`,
        method: "POST",
        body,
      }),
    }),
    getUser: builder.query({
      query: () => `${USER_URL}/me`,
      keepUnusedDataFor: 24 * 60 * 60,
    }),
    getUsers: builder.query({
      query: (params) => ({ url: USER_URL, params }),
      keepUnusedDataFor: 24 * 60 * 60,
    }),

    deleteUsers: builder.mutation({
      query: (body) => ({
        url: `${USER_URL}/request/user/delete`,
        method: "POST",
        body: body,
      }),
    }),
    getUserByUserId: builder.query({
      query: (id) => ({
        url: `${USER_URL}/${id}`,
      }),
    }),
    addCustomer: builder.mutation({
      query: (body) => ({
        url: `${USER_URL}/add/customer`,
        method: "POST",
        body: body,
      }),
    }),
  }),
});

export const {
  useLoginMutation,
  useLoginOTPMutation,
  useLogoutMutation,
  // useForgotPasswordMutation,
  // useResetPasswordMutation,
  useVerifyOTPMutation,
  useSendOTPMutation,
  useSendMobileOTPMutation,
  useAddUserMutation,
  useEditUserMutation,
  useDeleteUserMutation,
  useChangePasswordMutation,
  useGetUserQuery,
  useGetUsersQuery,
  useDeleteUsersMutation,
  useGetUserByUserIdQuery,
  useAddCustomerMutation,
} = userApiSlice;
