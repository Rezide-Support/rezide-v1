"use strict";
exports.__esModule = true;
exports.useGetLocalitiesFilterQuery = exports.useGetLocalitiesQuery = exports.useGetLocalityQuery = exports.localityApiSlice = void 0;
var apiSlice_1 = require("./apiSlice");
exports.localityApiSlice = apiSlice_1.apiSlice.injectEndpoints({
    endpoints: function (builder) { return ({
        getLocality: builder.query({
            query: function (id) { return "/Repository/Locality/" + id; }
        }),
        getLocalities: builder.query({
            query: function (body) { return ({
                url: "/Repository/Locality" + ("?page=" + body.page + "&pageSize=" + body.pageSize)
            }); }
        }),
        getLocalitiesFilter: builder.query({
            query: function (_a) {
                var url = _a.url, filterDataSearch = _a.filterDataSearch;
                return ({
                    url: "/Repository/Locality/filter?" + url,
                    method: "POST",
                    body: filterDataSearch
                });
            }
        })
    }); }
});
exports.useGetLocalityQuery = exports.localityApiSlice.useGetLocalityQuery, exports.useGetLocalitiesQuery = exports.localityApiSlice.useGetLocalitiesQuery, exports.useGetLocalitiesFilterQuery = exports.localityApiSlice.useGetLocalitiesFilterQuery;
