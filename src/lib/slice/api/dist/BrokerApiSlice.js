"use strict";
exports.__esModule = true;
exports.useGetBrokerByNameQuery = exports.useGetBrokerByFirmIDQuery = exports.useGetBrokesSearchFilterQuery = exports.useGetBrokesByNameQuery = exports.BrokerApiSlice = void 0;
var apiSlice_1 = require("./apiSlice");
exports.BrokerApiSlice = apiSlice_1.apiSlice.injectEndpoints({
    endpoints: function (builder) { return ({
        getBrokesByName: builder.query({
            query: function (_a) {
                var url = _a.url, filterBrokerData = _a.filterBrokerData;
                return ({
                    url: "/brokers/filter/web?" + url,
                    method: "POST",
                    body: filterBrokerData
                });
            }
        }),
        getBrokesSearchFilter: builder.query({
            query: function (body) { return ({
                url: "/brokers/filter/web",
                method: "POST",
                body: body
            }); }
        }),
        getBrokerByFirmID: builder.query({
            query: function (args) { return ({
                url: "/user/user/get-agents?" + args
            }); }
        }),
        getBrokerByName: builder.query({
            query: function (filterBrokerData) { return ({
                url: "/brokers/filter/web",
                method: "POST",
                body: filterBrokerData
            }); }
        })
    }); }
});
exports.useGetBrokesByNameQuery = exports.BrokerApiSlice.useGetBrokesByNameQuery, exports.useGetBrokesSearchFilterQuery = exports.BrokerApiSlice.useGetBrokesSearchFilterQuery, exports.useGetBrokerByFirmIDQuery = exports.BrokerApiSlice.useGetBrokerByFirmIDQuery, exports.useGetBrokerByNameQuery = exports.BrokerApiSlice.useGetBrokerByNameQuery;
