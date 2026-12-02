"use strict";
exports.__esModule = true;
exports.useGetSharedQuery = exports.useGetViewedQuery = exports.useAddViewedMutation = exports.useGetListingsByIDQuery = exports.useGetOffersQuery = exports.useGetShortlistedQuery = exports.useAddShortlistMutation = exports.useGetListingFilterCounterQuery = exports.useGetSimilarListingMutation = exports.useGetBrokerQuery = exports.useGetBrokerByLisitngIdMutation = exports.useGetProjectBycombineWithMutation = exports.useGetListingsByListingIDMutation = exports.useGetListingsByProjectIdMutation = exports.useGetListingWithParamsQuery = exports.useGetListingsQuery = exports.useGetListingQuery = exports.listingApiSlice = void 0;
var apiSlice_1 = require("./apiSlice");
exports.listingApiSlice = apiSlice_1.apiSlice.injectEndpoints({
    endpoints: function (builder) { return ({
        getListing: builder.query({
            query: function (id) { return "/inventory/Listing/" + id; }
        }),
        getListings: builder.query({
            query: function (body) { return ({
                url: "/inventory/Listing/mobile/all",
                method: "POST",
                body: body
            }); }
        }),
        getListingWithParams: builder.query({
            query: function (_a) {
                var args = _a.args, body = _a.body;
                return ({
                    url: "/inventory/Listing/mobile/all",
                    params: args,
                    method: "POST",
                    body: body
                });
            }
        }),
        getListingsByProjectId: builder.mutation({
            query: function (body) { return ({
                url: "/inventory/Listing/mobile/all",
                method: "POST",
                body: body
            }); }
        }),
        getListingsByListingID: builder.mutation({
            query: function (id) { return ({
                url: "/inventory/Listing/" + id
            }); }
        }),
        getProjectBycombineWith: builder.mutation({
            query: function (body) { return ({
                url: "/Inventory/unit/specific",
                method: "POST",
                body: body
            }); }
        }),
        getBroker: builder.query({
            query: function (id) { return "/brokers/get-broker/" + id; }
        }),
        getBrokerByLisitngId: builder.mutation({
            query: function (id) { return "/brokers/get-broker/" + id; }
        }),
        getSimilarListing: builder.mutation({
            query: function (id) { return "/inventory/Listing/" + id; }
        }),
        getListingFilterCounter: builder.query({
            query: function (body) { return ({
                url: "/inventory/Listing/mobile/filter/count",
                method: "POST",
                body: body
            }); }
        }),
        addShortlist: builder.mutation({
            query: function (args) { return ({
                url: "/shortlist/user/statistic/" + args,
                method: "POST"
            }); }
        }),
        getShortlisted: builder.query({
            query: function (args) { return ({
                url: "/shortlist/user/statistic/" + args
            }); }
        }),
        getOffers: builder.query({
            query: function (id) { return ({
                url: "/offer/" + id,
                method: "POST"
            }); }
        }),
        getListingsByID: builder.query({
            query: function (body) { return ({
                url: "/Inventory/listing/ids",
                method: "POST",
                body: body
            }); }
        }),
        addViewed: builder.mutation({
            query: function (args) { return ({
                url: "/user/statistic/last/visit/" + args,
                method: "POST"
            }); }
        }),
        getViewed: builder.query({
            query: function (args) { return ({
                url: "/user/statistic/last/visi/" + args
            }); }
        }),
        getShared: builder.query({
            query: function (args) { return ({
                url: "/share/listing/user/shared",
                params: args
            }); }
        })
    }); }
});
exports.useGetListingQuery = exports.listingApiSlice.useGetListingQuery, exports.useGetListingsQuery = exports.listingApiSlice.useGetListingsQuery, exports.useGetListingWithParamsQuery = exports.listingApiSlice.useGetListingWithParamsQuery, exports.useGetListingsByProjectIdMutation = exports.listingApiSlice.useGetListingsByProjectIdMutation, exports.useGetListingsByListingIDMutation = exports.listingApiSlice.useGetListingsByListingIDMutation, exports.useGetProjectBycombineWithMutation = exports.listingApiSlice.useGetProjectBycombineWithMutation, exports.useGetBrokerByLisitngIdMutation = exports.listingApiSlice.useGetBrokerByLisitngIdMutation, exports.useGetBrokerQuery = exports.listingApiSlice.useGetBrokerQuery, exports.useGetSimilarListingMutation = exports.listingApiSlice.useGetSimilarListingMutation, exports.useGetListingFilterCounterQuery = exports.listingApiSlice.useGetListingFilterCounterQuery, exports.useAddShortlistMutation = exports.listingApiSlice.useAddShortlistMutation, exports.useGetShortlistedQuery = exports.listingApiSlice.useGetShortlistedQuery, exports.useGetOffersQuery = exports.listingApiSlice.useGetOffersQuery, exports.useGetListingsByIDQuery = exports.listingApiSlice.useGetListingsByIDQuery, exports.useAddViewedMutation = exports.listingApiSlice.useAddViewedMutation, exports.useGetViewedQuery = exports.listingApiSlice.useGetViewedQuery, exports.useGetSharedQuery = exports.listingApiSlice.useGetSharedQuery;
