"use client";
"use strict";
var __spreadArrays = (this && this.__spreadArrays) || function () {
    for (var s = 0, i = 0, il = arguments.length; i < il; i++) s += arguments[i].length;
    for (var r = Array(s), k = 0, i = 0; i < il; i++)
        for (var a = arguments[i], j = 0, jl = a.length; j < jl; j++, k++)
            r[k] = a[j];
    return r;
};
exports.__esModule = true;
var react_1 = require("react");
var navigation_1 = require("next/navigation");
var SearchResult_1 = require("@/components/elements/SearchResult");
var Section_1 = require("@/components/elements/Section");
var Pagination_1 = require("@/components/elements/Pagination");
var Loader_1 = require("@/components/elements/Loader");
var projectApiSlice_1 = require("@/lib/slice/api/projectApiSlice");
var ProjectFullWidthCard_1 = require("@/components/elements/ProjectFullWidthCard");
var ProjectsSearchBar_1 = require("@/components/elements/ProjectsSearchBar");
var ProjectsSearchBar_2 = require("@/constants/ProjectsSearchBar");
var hooks_1 = require("@/lib/hooks");
var filterFormSlice_1 = require("@/lib/slice/filterFormSlice");
var Projects = function (_a) {
    var activeTab = _a.activeTab, searchParams = _a.searchParams;
    var params = navigation_1.useSearchParams();
    var dispatch = hooks_1.useAppDispatch();
    var filters = {}; // Add index signature to allow indexing with a string
    Array.from(params.entries()).forEach(function (_a) {
        var key = _a[0], value = _a[1];
        filters[key] = value.split(",");
    });
    var param = filters;
    var pageNo = param.searchQuery ? 1 : Number(param.page ? param.page : 1); //default 1
    var pageSize = Number(param.pageSize ? param.pageSize : 9); //default 9
    var city = param.city ? param.city : undefined;
    var sortBy = param.sortBy ? param.sortBy : undefined;
    var projectAge = activeTab !== ProjectsSearchBar_2.ProjectsSearchTabs.all.param ? [activeTab] : [];
    // Initialize the arrays
    var searchQueryArray = [];
    if (param.searchQuery) {
        if (param.page) {
            var pageParam = new URLSearchParams();
            pageParam["delete"]("page");
        }
        // Check if searchQuery is an object and convert it to an array of its values if it is
        if (typeof param.searchQuery === "object") {
            searchQueryArray = Object.values(param.searchQuery);
        }
        else {
            // Handle other cases accordingly
            // For example, if searchQuery is not an object, you might want to handle it differently
        }
    }
    var region = param.region ? param.region : [];
    var sub_region = param.sub_region ? param.sub_region : [];
    var locality = param.locality ? param.locality : [];
    var project_uc = param.project_uc ? param.project_uc : [];
    var project_rtm = param.project_rtm
        ? param.project_rtm
        : [];
    var building_type = param.building_type
        ? param.building_type
        : [];
    var project_type = param.project_type
        ? param.project_type
        : [];
    var bhk = param.bhk ? param.bhk : [];
    var budget_min = param.minBudget ? param.minBudget : null;
    var budget_max = param.maxBudget ? param.maxBudget : null;
    var area_min = param.minArea ? param.minArea : null;
    var area_max = param.maxArea ? param.maxArea : null;
    // Filter region if sub_region is absent and filter sub_region if locality is absent
    var singleFilter = locality.length > 0
        ? locality
        : sub_region.length > 0
            ? sub_region
            : region;
    // Merge the arrays into one
    var mergedArray = __spreadArrays(searchQueryArray, singleFilter);
    var filterProjectData = {
        page: pageNo,
        pageSize: pageSize,
        regions: region,
        project_names_localities_subRegions: mergedArray,
        project_age: projectAge,
        under_construction: project_uc,
        ready_to_move: project_rtm,
        building_type: building_type,
        project_type: project_type,
        bhks: bhk,
        budget_min: budget_min,
        budget_max: budget_max,
        area_min: area_min,
        area_max: area_max,
        sortBy: sortBy === null || sortBy === void 0 ? void 0 : sortBy.toString(),
        ids: []
    };
    var _b = projectApiSlice_1.useGetProjectsByFiltersQuery(filterProjectData, { refetchOnMountOrArgChange: true }), getProjects = _b.data, isLoading = _b.isLoading;
    var projects = getProjects ? getProjects.data : [];
    var total = getProjects ? getProjects.result_count : "";
    var filterData = {
        total: total,
        pageSize: pageSize,
        pageNo: pageNo,
        searchParams: searchParams
    };
    react_1["default"].useEffect(function () {
        var filterDataStore = {
            buttonActive: activeTab,
            total_result: total,
            project_age: projectAge,
            sortBy: sortBy
        };
        dispatch(filterFormSlice_1.updateFilterData(filterDataStore));
    }, [dispatch, activeTab, total, projectAge, sortBy]);
    return (react_1["default"].createElement(react_1["default"].Fragment, null, isLoading ? (react_1["default"].createElement(Loader_1["default"], null)) : (react_1["default"].createElement(react_1["default"].Fragment, null,
        react_1["default"].createElement(Section_1["default"], { className: "pt-4" },
            react_1["default"].createElement(ProjectsSearchBar_1["default"], { buttonActive: activeTab || ProjectsSearchBar_2.ProjectsSearchTabs.all.key, searchParams: params })),
        react_1["default"].createElement(Section_1["default"], { className: "" },
            react_1["default"].createElement(SearchResult_1["default"], { data: filterData })),
        react_1["default"].createElement(Section_1["default"], { className: "py-4" },
            react_1["default"].createElement("div", { className: "flex flex-col gap-4" }, projects &&
                projects.map(function (item, index) { return (react_1["default"].createElement(ProjectFullWidthCard_1.ProjectFullWidthCard, { key: index, projectData: item, show: true })); }))),
        react_1["default"].createElement(Section_1["default"], { className: "py-4" },
            react_1["default"].createElement(Pagination_1["default"], { data: filterData }))))));
};
exports["default"] = Projects;
