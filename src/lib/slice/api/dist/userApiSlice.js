"use strict";
var __rest = (this && this.__rest) || function (s, e) {
    var t = {};
    for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p) && e.indexOf(p) < 0)
        t[p] = s[p];
    if (s != null && typeof Object.getOwnPropertySymbols === "function")
        for (var i = 0, p = Object.getOwnPropertySymbols(s); i < p.length; i++) {
            if (e.indexOf(p[i]) < 0 && Object.prototype.propertyIsEnumerable.call(s, p[i]))
                t[p[i]] = s[p[i]];
        }
    return t;
};
exports.__esModule = true;
exports.useGetUserByUserIdQuery = exports.useDeleteUsersMutation = exports.useGetUsersQuery = exports.useGetUserQuery = exports.useChangePasswordMutation = exports.useDeleteUserMutation = exports.useEditUserMutation = exports.useAddUserMutation = exports.useSendMobileOTPMutation = exports.useSendOTPMutation = exports.useVerifyOTPMutation = exports.useLogoutMutation = exports.useLoginOTPMutation = exports.useLoginMutation = exports.userApiSlice = void 0;
var apiSlice_1 = require("./apiSlice");
var constants_1 = require("@/lib/constants");
exports.userApiSlice = apiSlice_1.apiSlice.injectEndpoints({
    endpoints: function (builder) { return ({
        login: builder.mutation({
            query: function (body) { return ({
                url: constants_1.USER_URL + "/login",
                method: "POST",
                body: body
            }); },
            invalidatesTags: ["User"]
        }),
        loginOTP: builder.mutation({
            query: function (otp) { return ({
                url: constants_1.USER_URL + "/login/user/" + otp
            }); }
        }),
        logout: builder.mutation({
            query: function () { return ({
                url: constants_1.USER_URL + "/logout",
                method: "POST"
            }); }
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
            query: function (phone) { return ({
                url: constants_1.USER_URL + "/send/sms/otp/" + phone
            }); }
        }),
        sendMobileOTP: builder.mutation({
            query: function (phone) { return ({
                url: constants_1.USER_URL + "/login/otp/mobile/" + phone
            }); }
        }),
        verifyOTP: builder.mutation({
            query: function (code) { return ({
                url: constants_1.USER_URL + "/verify/sms/" + code
            }); }
        }),
        addUser: builder.mutation({
            query: function (body) { return ({
                url: constants_1.USER_URL,
                method: "POST",
                body: body
            }); },
            invalidatesTags: ["User"]
        }),
        editUser: builder.mutation({
            query: function (_a) {
                var id = _a.id, body = __rest(_a, ["id"]);
                return ({
                    url: constants_1.USER_URL + "/" + id,
                    method: "PUT",
                    body: body
                });
            },
            invalidatesTags: ["User"]
        }),
        deleteUser: builder.mutation({
            query: function (id) { return ({
                url: constants_1.USER_URL + "/" + id,
                method: "DELETE"
            }); },
            invalidatesTags: ["User"]
        }),
        changePassword: builder.mutation({
            query: function (body) { return ({
                url: constants_1.USER_URL + "/change-password",
                method: "POST",
                body: body
            }); }
        }),
        getUser: builder.query({
            query: function () { return constants_1.USER_URL + "/me"; },
            keepUnusedDataFor: 24 * 60 * 60
        }),
        getUsers: builder.query({
            query: function (params) { return ({ url: constants_1.USER_URL, params: params }); },
            keepUnusedDataFor: 24 * 60 * 60
        }),
        deleteUsers: builder.mutation({
            query: function (body) { return ({
                url: constants_1.USER_URL + "/request/user/delete",
                method: "POST",
                body: body
            }); }
        }),
        getUserByUserId: builder.query({
            query: function (id) { return ({
                url: constants_1.USER_URL + "/" + id
            }); }
        })
    }); }
});
exports.useLoginMutation = exports.userApiSlice.useLoginMutation, exports.useLoginOTPMutation = exports.userApiSlice.useLoginOTPMutation, exports.useLogoutMutation = exports.userApiSlice.useLogoutMutation, 
// useForgotPasswordMutation,
// useResetPasswordMutation,
exports.useVerifyOTPMutation = exports.userApiSlice.useVerifyOTPMutation, exports.useSendOTPMutation = exports.userApiSlice.useSendOTPMutation, exports.useSendMobileOTPMutation = exports.userApiSlice.useSendMobileOTPMutation, exports.useAddUserMutation = exports.userApiSlice.useAddUserMutation, exports.useEditUserMutation = exports.userApiSlice.useEditUserMutation, exports.useDeleteUserMutation = exports.userApiSlice.useDeleteUserMutation, exports.useChangePasswordMutation = exports.userApiSlice.useChangePasswordMutation, exports.useGetUserQuery = exports.userApiSlice.useGetUserQuery, exports.useGetUsersQuery = exports.userApiSlice.useGetUsersQuery, exports.useDeleteUsersMutation = exports.userApiSlice.useDeleteUsersMutation, exports.useGetUserByUserIdQuery = exports.userApiSlice.useGetUserByUserIdQuery;
