"use strict";
var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
var __spreadArrays = (this && this.__spreadArrays) || function () {
    for (var s = 0, i = 0, il = arguments.length; i < il; i++) s += arguments[i].length;
    for (var r = Array(s), k = 0, i = 0; i < il; i++)
        for (var a = arguments[i], j = 0, jl = a.length; j < jl; j++, k++)
            r[k] = a[j];
    return r;
};
exports.__esModule = true;
exports.formatPrice = void 0;
var react_1 = require("react");
var card_1 = require("@/components/ui/card");
var input_1 = require("@/components/ui/input");
var utils_1 = require("@/lib/utils");
var filterFormSlice_1 = require("@/lib/slice/filterFormSlice");
var hooks_1 = require("@/lib/hooks");
var GetData_1 = require("@/data/GetData");
var useMediaQuery_1 = require("@/hooks/useMediaQuery");
var FormElements_1 = require("@/components/elements/FormElements");
var projectApiSlice_1 = require("@/lib/slice/api/projectApiSlice");
var navigation_1 = require("next/navigation");
exports.formatPrice = function (num) {
    var formattedValue = num.replace(/,/g, "");
    return formattedValue.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
};
var Project = function (_a) {
    var className = _a.className, queryParams = _a.searchParams, active = _a.active;
    var _b = react_1["default"].useState(), projectAge = _b[0], setProjectAge = _b[1];
    var _c = react_1["default"].useState([]), newP = _c[0], setNewP = _c[1];
    var _d = react_1["default"].useState([]), uc = _d[0], setUC = _d[1];
    var _e = react_1["default"].useState([]), rtm = _e[0], setRTM = _e[1];
    var _f = react_1["default"].useState([]), projectTypess = _f[0], setProjectTypess = _f[1];
    var _g = react_1["default"].useState([]), searchQueries = _g[0], setSearchQueries = _g[1];
    var _h = react_1["default"].useState([]), unitTypes = _h[0], setUnitTypes = _h[1];
    var _j = react_1["default"].useState([]), bhks = _j[0], setBhks = _j[1];
    var _k = react_1["default"].useState(null), minBudgets = _k[0], setMinBudget = _k[1];
    ;
    var _l = react_1["default"].useState(null), maxBudgets = _l[0], setMaxBudget = _l[1];
    ;
    var _m = react_1["default"].useState(null), minAreas = _m[0], setMinArea = _m[1];
    ;
    var _o = react_1["default"].useState(null), maxAreas = _o[0], setMaxArea = _o[1];
    ;
    var dispatch = hooks_1.useAppDispatch();
    var push = navigation_1.useRouter().push;
    var isDesktop = useMediaQuery_1.useMediaQuery("(min-width: 992px)");
    var params = navigation_1.useSearchParams();
    var filters = {}; // Add index signature to allow indexing with a string
    Array.from(params.entries()).forEach(function (_a) {
        var key = _a[0], value = _a[1];
        filters[key] = value.split(",");
    });
    var filterData = hooks_1.useAppSelector(function (state) { return state.filterData; });
    var project_age = (filterData === null || filterData === void 0 ? void 0 : filterData.project_age) ? filterData === null || filterData === void 0 ? void 0 : filterData.project_age : [];
    var sort_by = (filterData === null || filterData === void 0 ? void 0 : filterData.sortBy) ? filterData === null || filterData === void 0 ? void 0 : filterData.sortBy : undefined;
    var page = filters.page, pageSize = filters.pageSize, searchQuery = filters.searchQuery, bhk = filters.bhk, project_new = filters.project_new, project_uc = filters.project_uc, project_rtm = filters.project_rtm, project_type = filters.project_type, unit_type = filters.unit_type, minBudget = filters.minBudget, maxBudget = filters.maxBudget, minArea = filters.minArea, maxArea = filters.maxArea, region = filters.region, sub_region = filters.sub_region, locality = filters.locality;
    var pageNo = searchQuery ? 1 : Number(page ? page : 1); //default 1
    var pageSizes = Number(pageSize ? pageSize : 9); //default 9
    // Initialize the arrays
    var searchQueryArray = [];
    if (searchQuery) {
        if (page) {
            var pageParam = new URLSearchParams();
            pageParam["delete"]("page");
        }
        // Check if searchQuery is an object and convert it to an array of its values if it is
        if (typeof searchQuery === "object") {
            searchQueryArray = Object.values(searchQuery);
        }
        else {
            // Handle other cases accordingly
            // For example, if searchQuery is not an object, you might want to handle it differently
        }
    }
    var regions = region ? region : [];
    var sub_regions = sub_region ? sub_region : [];
    var localitys = locality ? locality : [];
    var singleFilter = localitys.length > 0
        ? localitys
        : sub_regions.length > 0
            ? sub_regions
            : regions;
    // Merge the arrays into one
    var mergedArray = __spreadArrays(searchQueryArray, singleFilter);
    var budgetMin = minBudget === null || minBudget === void 0 ? void 0 : minBudget[0];
    var budgetMax = maxBudget === null || maxBudget === void 0 ? void 0 : maxBudget[0];
    var areaMin = minArea === null || minArea === void 0 ? void 0 : minArea[0];
    var areaMax = maxArea === null || maxArea === void 0 ? void 0 : maxArea[0];
    // Filters
    var projectTypes = GetData_1.projectType.map(function (item) {
        return __assign(__assign({}, item), { checked: project_type === null || project_type === void 0 ? void 0 : project_type.includes(item._id) });
    });
    var ucs = GetData_1.underConstruction.map(function (item) {
        return __assign(__assign({}, item), { checked: project_uc === null || project_uc === void 0 ? void 0 : project_uc.includes(item._id) });
    });
    var rtms = GetData_1.readyToMove.map(function (item) {
        return __assign(__assign({}, item), { checked: project_rtm === null || project_rtm === void 0 ? void 0 : project_rtm.includes(item._id) });
    });
    var unit_types = GetData_1.unitType.map(function (item) {
        return __assign(__assign({}, item), { checked: unit_type === null || unit_type === void 0 ? void 0 : unit_type.includes(item._id) });
    });
    var bedrooms = GetData_1.configurationType.map(function (item) {
        return __assign(__assign({}, item), { checked: bhk === null || bhk === void 0 ? void 0 : bhk.includes(item._id) });
    });
    // const searchQuery = param.searchQuery ? param.searchQuery : undefined;
    var paramsNew = new URLSearchParams(queryParams === null || queryParams === void 0 ? void 0 : queryParams.toString());
    var handleRemoveFilter = function (id, key) {
        var _a;
        var newFilters = (_a = filters[key]) === null || _a === void 0 ? void 0 : _a.filter(function (item) { return item !== id; });
        if (newFilters) {
            if (newFilters.length === 0) {
                paramsNew["delete"](key);
            }
            else {
                paramsNew.set(key, newFilters.join(","));
            }
            push("?" + paramsNew.toString());
        }
    };
    react_1["default"].useEffect(function () {
        setSearchQueries(function (prevState) {
            return Array.isArray(searchQuery) ? searchQuery : prevState;
        });
        setNewP(function (prevState) {
            return Array.isArray(project_new) ? project_new : prevState;
        });
        setUC(function (prevState) { return (Array.isArray(project_uc) ? project_uc : prevState); });
        setRTM(function (prevState) {
            return Array.isArray(project_rtm) ? project_rtm : prevState;
        });
        setBhks(function (prevState) { return (Array.isArray(bhk) ? bhk : prevState); });
        setMinBudget(function (prevState) { return (budgetMin ? budgetMin : prevState); });
        setMaxBudget(function (prevState) { return (budgetMax ? budgetMax : prevState); });
        setProjectTypess(function (prevState) {
            return Array.isArray(project_type) ? project_type : prevState;
        });
        setMinArea(areaMin);
        setMaxArea(areaMax);
    }, []);
    //Budget
    var minBudgetChange = function (event) {
        setMinBudget(event.target.value);
    };
    var maxBudgetChange = function (event) {
        setMaxBudget(event.target.value);
    };
    //Area
    var minAreaChange = function (event) {
        setMinArea(event.target.value);
    };
    var maxAreaChange = function (event) {
        setMaxArea(event.target.value);
    };
    var filterProjectData = {
        page: pageNo,
        pageSize: pageSizes,
        regions: regions,
        project_names_localities_subRegions: mergedArray,
        project_age: project_age,
        under_construction: uc,
        ready_to_move: rtm,
        project_type: projectTypess,
        bhks: bhks,
        building_type: unitTypes,
        area_min: minAreas ? minAreas : null,
        area_max: maxAreas ? maxAreas : null,
        budget_min: minBudgets,
        budget_max: maxBudgets,
        sortBy: sort_by === null || sort_by === void 0 ? void 0 : sort_by.toString(),
        ids: []
    };
    var _p = projectApiSlice_1.useGetProjectsByFiltersQuery(filterProjectData, { refetchOnMountOrArgChange: true }), getProjects = _p.data, isLoading = _p.isLoading;
    var projects = getProjects ? getProjects.data : [];
    var total = getProjects ? getProjects.result_count : "";
    // Search Query
    // const [inputValue, setInputValue] = React.useState("");
    // const {
    //   data: getProjects,
    //   isFetching: fetchingData,
    //   isLoading: loadingData,
    // } = useGetLocalitySearchQuery(inputValue);
    // const projects = getProjects !== undefined ? getProjects.result : "";
    react_1["default"].useEffect(function () {
        var filterDataStore = {
            page: 1,
            pageSize: 9,
            project_age: project_age,
            searchQuery: searchQueries ? searchQueries : undefined,
            project_names_localities: searchQueries ? searchQueries : undefined,
            project_new: newP.length > 0 ? newP : undefined,
            project_uc: uc.length > 0 ? uc : undefined,
            project_rtm: rtm.length > 0 ? rtm : undefined,
            project_type: projectTypess.length > 0 ? projectTypess : undefined,
            bhk: bhks.length > 0 ? bhks : undefined,
            building_type: unitTypes.length > 0 ? unitTypes : undefined,
            minBudget: minBudgets ? minBudgets.replace(/,/g, "") : undefined,
            maxBudget: maxBudgets ? maxBudgets.replace(/,/g, "") : undefined,
            minArea: minAreas ? minAreas : null,
            maxArea: maxAreas ? maxAreas : null,
            buttonActive: active,
            total_result: total
        };
        dispatch(filterFormSlice_1.updateFilterData(filterDataStore));
    }, [
        dispatch,
        newP,
        uc,
        rtm,
        bhks,
        projectTypess,
        minBudgets,
        maxBudgets,
        minAreas,
        maxAreas,
        searchQueries,
        unitTypes,
        active,
        total,
    ]);
    return (react_1["default"].createElement(react_1["default"].Fragment, null,
        react_1["default"].createElement("div", { className: utils_1.cn("px-6 pt-2", className) },
            (active === "Under construction" || active === "New Launch") && (react_1["default"].createElement(card_1.Card, { className: "mt-4 p-5" },
                react_1["default"].createElement("h3", { className: "mb-4 text-sm font-semibold uppercase" }, "Possession Timeline"),
                react_1["default"].createElement(FormElements_1.FormCheckbox, { options: ucs, name: "uc", checkboxType: "checkbox", checkboxStyle: "button", onValueChange: function (value) {
                        setUC(value);
                    } }))),
            active === "Ready to Move" && (react_1["default"].createElement(card_1.Card, { className: "mt-4 p-5" },
                react_1["default"].createElement("h3", { className: "mb-4 text-sm font-semibold uppercase" }, "Project Age"),
                react_1["default"].createElement(FormElements_1.FormCheckbox, { options: rtms, name: "rtm", checkboxType: "checkbox", checkboxStyle: "button", onValueChange: function (value) {
                        setRTM(value);
                    } }))),
            react_1["default"].createElement(card_1.Card, { className: "mt-4 p-5" },
                react_1["default"].createElement("h3", { className: "mb-4 text-sm font-semibold uppercase" }, "Project type"),
                react_1["default"].createElement(FormElements_1.FormCheckbox, { options: projectTypes, name: "project_type", checkboxType: "checkbox", checkboxStyle: "button", onValueChange: function (value) {
                        setProjectTypess(value);
                    } })),
            react_1["default"].createElement(card_1.Card, { className: "mt-4 p-5" },
                react_1["default"].createElement("h3", { className: "mb-4 text-sm font-semibold uppercase" }, "Unit Type"),
                react_1["default"].createElement(FormElements_1.FormCheckbox, { options: unit_types, name: "unit_type", checkboxType: "checkbox", checkboxStyle: "button", onValueChange: function (value) {
                        setUnitTypes(value);
                    } })),
            react_1["default"].createElement(card_1.Card, { className: "mt-4 p-5" },
                react_1["default"].createElement("h3", { className: "mb-4 text-sm font-semibold uppercase" }, "BHK"),
                react_1["default"].createElement(FormElements_1.FormCheckbox, { options: bedrooms, name: "bhk", checkboxType: "checkbox", checkboxStyle: "button", onValueChange: function (value) {
                        setBhks(value);
                    } })),
            react_1["default"].createElement(card_1.Card, { className: "mt-4 p-5" },
                react_1["default"].createElement("h3", { className: "mb-4 text-sm font-semibold uppercase" }, "Price Range"),
                react_1["default"].createElement("div", { className: "flex justify-between gap-4" },
                    react_1["default"].createElement(input_1.Input, { value: minBudgets !== null && minBudgets !== void 0 ? minBudgets : "", onChange: minBudgetChange, type: "text", className: "bg-transaprent flex h-10 w-full flex-1 rounded-xl border border-input px-3 py-2 text-sm shadow-none outline-none placeholder:text-muted-foreground focus-within:outline-none focus-within:ring-1 focus-within:ring-ring", placeholder: "Min." }),
                    react_1["default"].createElement(input_1.Input, { value: maxBudgets !== null && maxBudgets !== void 0 ? maxBudgets : "", onChange: maxBudgetChange, type: "text", className: "bg-transaprent flex h-10 w-full flex-1 rounded-xl border border-input px-3 py-2 text-sm shadow-none outline-none placeholder:text-muted-foreground focus-within:outline-none focus-within:ring-1 focus-within:ring-ring", placeholder: "Max." }))),
            react_1["default"].createElement(card_1.Card, { className: "mt-4 p-5" },
                react_1["default"].createElement("h3", { className: "mb-4 text-sm font-semibold uppercase" }, "Area Range (250 - 10000 sqft)"),
                react_1["default"].createElement("div", { className: "flex justify-between gap-4" },
                    react_1["default"].createElement(input_1.Input, { value: minAreas !== null && minAreas !== void 0 ? minAreas : "", onChange: minAreaChange, type: "text", className: "bg-transaprent flex h-10 w-full flex-1 rounded-xl border border-input px-3 py-2 text-sm shadow-none outline-none placeholder:text-muted-foreground focus-within:outline-none focus-within:ring-1 focus-within:ring-ring", placeholder: "Min." }),
                    react_1["default"].createElement(input_1.Input, { value: maxAreas !== null && maxAreas !== void 0 ? maxAreas : "", onChange: maxAreaChange, type: "text", className: "bg-transaprent flex h-10 w-full flex-1 rounded-xl border border-input px-3 py-2 text-sm shadow-none outline-none placeholder:text-muted-foreground focus-within:outline-none focus-within:ring-1 focus-within:ring-ring", placeholder: "Max." }))))));
};
exports["default"] = Project;
