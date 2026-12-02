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
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g;
    return g = { next: verb(0), "throw": verb(1), "return": verb(2) }, typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (_) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
var __spreadArrays = (this && this.__spreadArrays) || function () {
    for (var s = 0, i = 0, il = arguments.length; i < il; i++) s += arguments[i].length;
    for (var r = Array(s), k = 0, i = 0; i < il; i++)
        for (var a = arguments[i], j = 0, jl = a.length; j < jl; j++, k++)
            r[k] = a[j];
    return r;
};
exports.__esModule = true;
var react_1 = require("react");
var card_1 = require("@/components/ui/card");
var input_1 = require("@/components/ui/input");
var Icon_1 = require("@/components/elements/Icon");
var utils_1 = require("@/lib/utils");
var popover_1 = require("@/components/ui/popover");
var button_1 = require("@/components/ui/button");
var command_1 = require("@/components/ui/command");
var scroll_area_1 = require("@/components/ui/scroll-area");
var regionApiSlice_1 = require("@/lib/slice/api/regionApiSlice");
var navigation_1 = require("next/navigation");
var FormElements_1 = require("@/components/elements/FormElements");
var projectApiSlice_1 = require("@/lib/slice/api/projectApiSlice");
var hooks_1 = require("@/lib/hooks");
var filterFormSlice_1 = require("@/lib/slice/filterFormSlice");
var SearchBar_1 = require("@/components/elements/SearchBar");
var useMediaQuery_1 = require("@/hooks/useMediaQuery");
var drawer_1 = require("@/components/ui/drawer");
var GetData_1 = require("@/data/GetData");
var ProjectFilters = function (_a) {
    var _b, _c, _d, _e, _f, _g, _h, _j, _k, _l, _m;
    var className = _a.className, searchParams = _a.searchParams, buttonActive = _a.buttonActive;
    var _o = react_1["default"].useState([]), searchQueries = _o[0], setSearchQueries = _o[1];
    var _p = react_1["default"].useState([]), regiondata = _p[0], setRegionData = _p[1];
    var _q = react_1["default"].useState([]), regionName = _q[0], setRegionName = _q[1];
    var _r = react_1["default"].useState([]), subRegion = _r[0], setSubRegion = _r[1];
    var _s = react_1["default"].useState([]), subRegionName = _s[0], setSubRegionName = _s[1];
    var _t = react_1["default"].useState([]), localition = _t[0], setLocalition = _t[1];
    var _u = react_1["default"].useState(false), openRegion = _u[0], setOpenRegion = _u[1];
    var _v = react_1["default"].useState(false), openSubRegion = _v[0], setOpenSubRegion = _v[1];
    var _w = react_1["default"].useState(false), openLocality = _w[0], setOpenLocality = _w[1];
    var _x = react_1["default"].useState([]), subRegions = _x[0], setSubRegions = _x[1];
    var _y = react_1["default"].useState([]), localities = _y[0], setLocalities = _y[1];
    var _z = react_1["default"].useState(), projectAge = _z[0], setProjectAge = _z[1];
    var _0 = react_1["default"].useState([]), newP = _0[0], setNewP = _0[1];
    var _1 = react_1["default"].useState([]), uc = _1[0], setUC = _1[1];
    var _2 = react_1["default"].useState([]), rtm = _2[0], setRTM = _2[1];
    var _3 = react_1["default"].useState([]), projectTypess = _3[0], setProjectTypess = _3[1];
    var _4 = react_1["default"].useState([]), unitTypes = _4[0], setUnitTypes = _4[1];
    var _5 = react_1["default"].useState([]), bhks = _5[0], setBhks = _5[1];
    var _6 = react_1["default"].useState(null), minBudgets = _6[0], setMinBudget = _6[1];
    var _7 = react_1["default"].useState(null), maxBudgets = _7[0], setMaxBudget = _7[1];
    var _8 = react_1["default"].useState(null), minAreas = _8[0], setMinArea = _8[1];
    var _9 = react_1["default"].useState(null), maxAreas = _9[0], setMaxArea = _9[1];
    var push = navigation_1.useRouter().push;
    var router = navigation_1.useRouter();
    var dispatch = hooks_1.useAppDispatch();
    var params = navigation_1.useSearchParams();
    var filters = {}; // Add index signature to allow indexing with a string
    Array.from(params.entries()).forEach(function (_a) {
        var key = _a[0], value = _a[1];
        filters[key] = value.split(",");
    });
    var filterData = hooks_1.useAppSelector(function (state) { return state.filterData; });
    var project_age = (filterData === null || filterData === void 0 ? void 0 : filterData.project_age) ? filterData === null || filterData === void 0 ? void 0 : filterData.project_age : [];
    var sort_by = (filterData === null || filterData === void 0 ? void 0 : filterData.sortBy) ? filterData === null || filterData === void 0 ? void 0 : filterData.sortBy : undefined;
    var searchQuery = filters.searchQuery, region = filters.region, sub_region = filters.sub_region, locality = filters.locality, page = filters.page, pageSize = filters.pageSize, bhk = filters.bhk, project_new = filters.project_new, project_uc = filters.project_uc, project_rtm = filters.project_rtm, project_type = filters.project_type, unit_type = filters.unit_type, minBudget = filters.minBudget, maxBudget = filters.maxBudget, minArea = filters.minArea, maxArea = filters.maxArea;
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
    react_1["default"].useEffect(function () {
        setSearchQueries(function (prevState) {
            return Array.isArray(searchQuery) ? searchQuery : prevState;
        });
        setRegionName(function (prevState) { return (Array.isArray(region) ? region : prevState); });
        setSubRegionName(function (prevState) {
            return Array.isArray(sub_region) ? sub_region : prevState;
        });
        setLocalition(function (prevState) {
            return Array.isArray(locality) ? locality : prevState;
        });
        setNewP(function (prevState) {
            return Array.isArray(project_new) ? project_new : prevState;
        });
        setUC(function (prevState) {
            return Array.isArray(project_uc) ? project_uc : prevState;
        });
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
    //dropdown region data
    var _10 = regionApiSlice_1.useGetRegionsQuery({}), regions = _10.data, isRegionLoading = _10.isLoading;
    var res = regions;
    var regionsData = isRegionLoading
        ? []
        : regions && (res === null || res === void 0 ? void 0 : res.data) && ((_b = res === null || res === void 0 ? void 0 : res.data) === null || _b === void 0 ? void 0 : _b.length) > 0
            ? res === null || res === void 0 ? void 0 : res.data : [];
    var sortRegions = regionsData === null || regionsData === void 0 ? void 0 : regionsData.toSorted(function (a, b) {
        return a.name.localeCompare(b.name);
    });
    var getSubRegions = regionApiSlice_1.useGetSubRegionsByRegionMutation()[0];
    // Function to fetch listing data based on project ID
    var fetchSubRegionData = react_1["default"].useCallback(function (regionId) { return __awaiter(void 0, void 0, void 0, function () {
        var dataFilter, data;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    dataFilter = {
                        regions: [regionId]
                    };
                    return [4 /*yield*/, getSubRegions(dataFilter)];
                case 1:
                    data = _a.sent();
                    setSubRegions(data);
                    return [2 /*return*/];
            }
        });
    }); }, [getSubRegions]);
    react_1["default"].useEffect(function () {
        fetchSubRegionData(regiondata);
    }, [regiondata, fetchSubRegionData]);
    var subRes = subRegions;
    var subRegionsData = subRegions && (subRes === null || subRes === void 0 ? void 0 : subRes.data) && ((_c = subRes === null || subRes === void 0 ? void 0 : subRes.data) === null || _c === void 0 ? void 0 : _c.length) > 0 ? subRes === null || subRes === void 0 ? void 0 : subRes.data : [];
    var sortSubRegions = subRegionsData === null || subRegionsData === void 0 ? void 0 : subRegionsData.toSorted(function (a, b) {
        return a.name.localeCompare(b.name);
    });
    var getLocalities = regionApiSlice_1.useGetLocalityBySubRegionMutation()[0];
    // Function to fetch listing data based on project ID
    var fetchLocalityData = react_1["default"].useCallback(function (subRegionId) { return __awaiter(void 0, void 0, void 0, function () {
        var dataFilter, data;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    dataFilter = {
                        subRegions: [subRegionId]
                    };
                    return [4 /*yield*/, getLocalities(dataFilter)];
                case 1:
                    data = _a.sent();
                    setLocalities(data);
                    return [2 /*return*/];
            }
        });
    }); }, [getLocalities]);
    react_1["default"].useEffect(function () {
        fetchLocalityData(subRegion);
    }, [subRegion, fetchLocalityData]);
    var localityRes = localities;
    var localitiesData = localities && (localityRes === null || localityRes === void 0 ? void 0 : localityRes.data) && ((_d = localityRes === null || localityRes === void 0 ? void 0 : localityRes.data) === null || _d === void 0 ? void 0 : _d.length) > 0
        ? localityRes === null || localityRes === void 0 ? void 0 : localityRes.data : [];
    var sortLocalities = localitiesData === null || localitiesData === void 0 ? void 0 : localitiesData.toSorted(function (a, b) {
        var _a, _b;
        return (_a = a === null || a === void 0 ? void 0 : a.general_information) === null || _a === void 0 ? void 0 : _a.locality_name.localeCompare((_b = b === null || b === void 0 ? void 0 : b.general_information) === null || _b === void 0 ? void 0 : _b.locality_name);
    });
    var regionAvaialble = regionsData.map(function (item) {
        return __assign(__assign({}, item), { checked: region === null || region === void 0 ? void 0 : region.includes(item._id) });
    });
    var getSubregions = regionApiSlice_1.useGetSubRegionsQuery({}).data;
    var subRegionAvaialble = getSubregions && (getSubregions === null || getSubregions === void 0 ? void 0 : getSubregions.map(function (item) {
        return __assign(__assign({}, item), { checked: sub_region === null || sub_region === void 0 ? void 0 : sub_region.includes(item._id) });
    }));
    var paramsNew = new URLSearchParams(params === null || params === void 0 ? void 0 : params.toString());
    var handleRemoveFilter = function (id, key) {
        var _a;
        if (key === "searchQuery") {
            setSearchQueries([]);
        }
        if (key === "region") {
            setRegionName([]);
        }
        if (key === "sub_region") {
            setSubRegionName([]);
        }
        if (key === "locality") {
            setLocalition([]);
        }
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
    var singleFilter = localition.length > 0
        ? localition
        : subRegionName.length > 0
            ? subRegionName
            : regionName;
    // Merge the arrays into one
    var mergedArray = __spreadArrays(searchQueries, singleFilter);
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
    var filterDataForCount = {
        page: 1,
        pageSize: 9,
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
    var _11 = projectApiSlice_1.useGetProjectsByFiltersQuery(filterDataForCount, { refetchOnMountOrArgChange: true }), Projects = _11.data, isLoading = _11.isLoading;
    var totalResultCount = Projects !== undefined ? Projects.result_count : "";
    // Search Query
    var _12 = react_1["default"].useState(""), inputValue = _12[0], setInputValue = _12[1];
    var _13 = projectApiSlice_1.useGetLocalitySearchQuery(inputValue), getProjects = _13.data, fetchingData = _13.isFetching, loadingData = _13.isLoading;
    var projects = getProjects !== undefined ? getProjects.result : "";
    react_1["default"].useEffect(function () {
        var filterDataStore = {
            page: 1,
            pageSize: 9,
            searchQuery: searchQueries ? searchQueries : undefined,
            locality: localition ? localition : undefined,
            region: regionName ? regionName : undefined,
            sub_region: subRegionName ? subRegionName : undefined,
            project_names_localities_subRegions: mergedArray
                ? mergedArray
                : undefined,
            total_result: totalResultCount,
            project_age: project_age,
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
            buttonActive: buttonActive
        };
        dispatch(filterFormSlice_1.updateFilterData(filterDataStore));
    }, [dispatch, totalResultCount]);
    var isDesktop = useMediaQuery_1.useMediaQuery("(min-width: 768px)");
    return (react_1["default"].createElement(react_1["default"].Fragment, null,
        react_1["default"].createElement("div", { className: "mb-4 flex items-center" },
            react_1["default"].createElement(FormElements_1.FormSearch, { searchParams: searchParams, keywords: projects, inputValue: inputValue, setInputValue: setInputValue, isLoading: loadingData, prefixIcon: true, onValueChange: function (value) { return setSearchQueries(value); } })),
        react_1["default"].createElement("div", { className: "mt-3 flex w-full items-center gap-2 overflow-hidden pb-2" },
            react_1["default"].createElement("div", { className: "flex w-full" },
                react_1["default"].createElement(scroll_area_1.ScrollArea, { className: "max-w-xs whitespace-nowrap" },
                    searchQueries &&
                        (searchQueries === null || searchQueries === void 0 ? void 0 : searchQueries.length) > 0 &&
                        searchQueries.map(function (item, index) { return (react_1["default"].createElement(SearchBar_1.FilterBadge, { key: index, name: item, _id: item, handleRemoveFilter: function () {
                                return handleRemoveFilter(item, "searchQuery");
                            }, filterKey: "searchQuery" })); }),
                    region &&
                        (region === null || region === void 0 ? void 0 : region.length) > 0 &&
                        region.map(function (item, index) { return (react_1["default"].createElement(SearchBar_1.FilterBadge, { key: index, name: item, _id: item, handleRemoveFilter: function () { return handleRemoveFilter(item, "region"); }, filterKey: "region" })); }),
                    sub_region &&
                        (sub_region === null || sub_region === void 0 ? void 0 : sub_region.length) > 0 &&
                        sub_region.map(function (item, index) { return (react_1["default"].createElement(SearchBar_1.FilterBadge, { key: index, name: item, _id: item, handleRemoveFilter: function () {
                                return handleRemoveFilter(item, "sub_region");
                            }, filterKey: "sub_region" })); }),
                    locality &&
                        (locality === null || locality === void 0 ? void 0 : locality.length) > 0 &&
                        locality.map(function (item, index) { return (react_1["default"].createElement(SearchBar_1.FilterBadge, { key: index, name: item, _id: item, handleRemoveFilter: function () {
                                return handleRemoveFilter(item, "locality");
                            }, filterKey: "locality" })); }),
                    react_1["default"].createElement(scroll_area_1.ScrollBar, { orientation: "horizontal" })))),
        react_1["default"].createElement("div", { className: utils_1.cn("px-6 pt-2", className) },
            react_1["default"].createElement(card_1.Card, { className: "p-5" },
                react_1["default"].createElement("h3", { className: "mb-4 text-sm font-semibold uppercase" }, "Region"),
                react_1["default"].createElement("div", { className: "flex flex-wrap gap-4" }, isDesktop ? (react_1["default"].createElement(popover_1.Popover, { open: openRegion, onOpenChange: setOpenRegion, modal: true },
                    react_1["default"].createElement(popover_1.PopoverTrigger, { asChild: true },
                        react_1["default"].createElement(button_1.Button, { type: "button", variant: "outline", role: "combobox", "aria-expanded": openRegion, className: "flex h-12 w-full items-center justify-between rounded-full shadow-none hover:rounded-full hover:bg-[#FAFAF9] hover:shadow-md" },
                            isRegionLoading
                                ? "Loading.."
                                : region
                                    ? sortRegions && ((_e = sortRegions === null || sortRegions === void 0 ? void 0 : sortRegions.find(function (reg) { return (reg === null || reg === void 0 ? void 0 : reg._id) === regiondata; })) === null || _e === void 0 ? void 0 : _e.name)
                                    : "Region...",
                            react_1["default"].createElement("div", { className: "flex items-center" },
                                regiondata && (react_1["default"].createElement(button_1.Button, { variant: "ghost", size: "icon", className: "hover:bg-transparent", onClick: function () {
                                        setRegionData([]);
                                        setRegionName([]);
                                    } },
                                    react_1["default"].createElement(Icon_1.Icon, { name: "LuX", className: "ml-2 h-4 w-4 shrink-0 opacity-50 hover:opacity-100" }))),
                                react_1["default"].createElement(Icon_1.Icon, { name: "LuChevronsUpDown", className: "ml-2 h-4 w-4 shrink-0 opacity-50" })))),
                    react_1["default"].createElement(popover_1.PopoverContent, { className: "w-full p-0" },
                        react_1["default"].createElement(command_1.Command, null,
                            react_1["default"].createElement(command_1.CommandInput, { placeholder: "Search region..." }),
                            react_1["default"].createElement(command_1.CommandEmpty, null, "No region found."),
                            react_1["default"].createElement(command_1.CommandGroup, null,
                                react_1["default"].createElement(scroll_area_1.ScrollArea, { className: "h-36" }, sortRegions && (sortRegions === null || sortRegions === void 0 ? void 0 : sortRegions.map(function (reg, index) { return (react_1["default"].createElement(command_1.CommandItem, { key: index, value: reg && (reg === null || reg === void 0 ? void 0 : reg.name), onSelect: function () {
                                        setRegionData(reg && (reg === null || reg === void 0 ? void 0 : reg._id));
                                        setRegionName([reg && (reg === null || reg === void 0 ? void 0 : reg.name)]);
                                        setOpenRegion(false);
                                    } },
                                    react_1["default"].createElement(Icon_1.Icon, { name: "LuCheck", className: utils_1.cn("mr-2 h-4 w-4", regiondata === (reg === null || reg === void 0 ? void 0 : reg._id)
                                            ? "opacity-100"
                                            : "opacity-0") }),
                                    reg && (reg === null || reg === void 0 ? void 0 : reg.name))); })))))))) : (react_1["default"].createElement(drawer_1.Drawer, { open: openRegion, onOpenChange: setOpenRegion },
                    react_1["default"].createElement(drawer_1.DrawerTrigger, { asChild: true },
                        react_1["default"].createElement(button_1.Button, { type: "button", variant: "outline", role: "combobox", "aria-expanded": openRegion, className: "flex h-12 w-full items-center justify-between rounded-full shadow-none hover:rounded-full hover:bg-[#FAFAF9] hover:shadow-md" },
                            isRegionLoading
                                ? "Loading.."
                                : region
                                    ? sortRegions && ((_f = sortRegions === null || sortRegions === void 0 ? void 0 : sortRegions.find(function (reg) { return (reg === null || reg === void 0 ? void 0 : reg._id) === regiondata; })) === null || _f === void 0 ? void 0 : _f.name)
                                    : "Region...",
                            react_1["default"].createElement("div", { className: "flex items-center" },
                                regiondata && (react_1["default"].createElement(button_1.Button, { variant: "ghost", size: "icon", className: "hover:bg-transparent", onClick: function () {
                                        setRegionData([]);
                                        setRegionName([]);
                                    } },
                                    react_1["default"].createElement(Icon_1.Icon, { name: "LuX", className: "ml-2 h-4 w-4 shrink-0 opacity-50 hover:opacity-100" }))),
                                react_1["default"].createElement(Icon_1.Icon, { name: "LuChevronsUpDown", className: "ml-2 h-4 w-4 shrink-0 opacity-50" })))),
                    react_1["default"].createElement(drawer_1.DrawerContent, { className: "w-full p-0" },
                        react_1["default"].createElement(command_1.Command, null,
                            react_1["default"].createElement(command_1.CommandInput, { placeholder: "Search region..." }),
                            react_1["default"].createElement(command_1.CommandEmpty, null, "No region found."),
                            react_1["default"].createElement(command_1.CommandGroup, null,
                                react_1["default"].createElement(scroll_area_1.ScrollArea, { className: "h-96" }, sortRegions && (sortRegions === null || sortRegions === void 0 ? void 0 : sortRegions.map(function (reg, index) { return (react_1["default"].createElement(command_1.CommandItem, { key: index, value: reg && (reg === null || reg === void 0 ? void 0 : reg.name), onSelect: function () {
                                        setRegionData(reg && (reg === null || reg === void 0 ? void 0 : reg._id));
                                        setRegionName([reg && (reg === null || reg === void 0 ? void 0 : reg.name)]);
                                        setOpenRegion(false);
                                    } },
                                    react_1["default"].createElement(Icon_1.Icon, { name: "LuCheck", className: utils_1.cn("mr-2 h-4 w-4", regiondata === (reg === null || reg === void 0 ? void 0 : reg._id)
                                            ? "opacity-100"
                                            : "opacity-0") }),
                                    reg && (reg === null || reg === void 0 ? void 0 : reg.name))); })))))))))),
            react_1["default"].createElement(card_1.Card, { className: "mt-3 p-5" },
                react_1["default"].createElement("h3", { className: "mb-4 text-sm font-semibold uppercase" }, "Sub region"),
                react_1["default"].createElement("div", { className: "flex flex-wrap gap-4" }, isDesktop ? (react_1["default"].createElement(popover_1.Popover, { open: openSubRegion, onOpenChange: setOpenSubRegion, modal: true },
                    react_1["default"].createElement(popover_1.PopoverTrigger, { asChild: true },
                        react_1["default"].createElement(button_1.Button, { type: "button", variant: "outline", role: "combobox", className: "flex h-12 w-full items-center justify-between rounded-full shadow-none hover:rounded-full hover:bg-[#FAFAF9] hover:shadow-md" },
                            subRegion
                                ? (_g = sortSubRegions === null || sortSubRegions === void 0 ? void 0 : sortSubRegions.find(function (reg) { return (reg === null || reg === void 0 ? void 0 : reg._id) === subRegion; })) === null || _g === void 0 ? void 0 : _g.name : "Sub-region...",
                            react_1["default"].createElement("div", { className: "flex items-center" },
                                subRegion && (react_1["default"].createElement(button_1.Button, { variant: "ghost", size: "icon", className: "hover:bg-transparent", onClick: function () {
                                        setSubRegion([]);
                                        setSubRegionName([]);
                                    } },
                                    react_1["default"].createElement(Icon_1.Icon, { name: "LuX", className: "ml-2 h-4 w-4 shrink-0 opacity-50 hover:opacity-100" }))),
                                react_1["default"].createElement(Icon_1.Icon, { name: "LuChevronsUpDown", className: "ml-2 h-4 w-4 shrink-0 opacity-50" })))),
                    react_1["default"].createElement(popover_1.PopoverContent, { className: "w-full p-0" },
                        react_1["default"].createElement(command_1.Command, null,
                            react_1["default"].createElement(command_1.CommandInput, { placeholder: "Search sub region..." }),
                            react_1["default"].createElement(command_1.CommandEmpty, null, "No sub region found."),
                            react_1["default"].createElement(command_1.CommandGroup, null,
                                react_1["default"].createElement(scroll_area_1.ScrollArea, { className: "h-36" }, sortSubRegions && (sortSubRegions === null || sortSubRegions === void 0 ? void 0 : sortSubRegions.map(function (reg) { return (react_1["default"].createElement(command_1.CommandItem, { key: reg === null || reg === void 0 ? void 0 : reg._id, value: reg === null || reg === void 0 ? void 0 : reg.name, onSelect: function () {
                                        setSubRegion(reg === null || reg === void 0 ? void 0 : reg._id);
                                        setSubRegionName([reg === null || reg === void 0 ? void 0 : reg.name]);
                                        setOpenSubRegion(false);
                                    } },
                                    react_1["default"].createElement(Icon_1.Icon, { name: "LuCheck", className: utils_1.cn("mr-2 h-4 w-4", subRegion === (reg === null || reg === void 0 ? void 0 : reg._id)
                                            ? "opacity-100"
                                            : "opacity-0") }), reg === null || reg === void 0 ? void 0 :
                                    reg.name)); })))))))) : (react_1["default"].createElement(drawer_1.Drawer, { open: openSubRegion, onOpenChange: setOpenSubRegion },
                    react_1["default"].createElement(drawer_1.DrawerTrigger, { asChild: true },
                        react_1["default"].createElement(button_1.Button, { type: "button", variant: "outline", role: "combobox", className: "flex h-12 w-full items-center justify-between rounded-full shadow-none hover:rounded-full hover:bg-[#FAFAF9] hover:shadow-md" },
                            subRegion
                                ? (_h = sortSubRegions === null || sortSubRegions === void 0 ? void 0 : sortSubRegions.find(function (reg) { return (reg === null || reg === void 0 ? void 0 : reg._id) === subRegion; })) === null || _h === void 0 ? void 0 : _h.name : "Sub-region...",
                            react_1["default"].createElement("div", { className: "flex items-center" },
                                subRegion && (react_1["default"].createElement(button_1.Button, { variant: "ghost", size: "icon", className: "hover:bg-transparent", onClick: function () {
                                        setSubRegion([]);
                                        setSubRegionName([]);
                                    } },
                                    react_1["default"].createElement(Icon_1.Icon, { name: "LuX", className: "ml-2 h-4 w-4 shrink-0 opacity-50 hover:opacity-100" }))),
                                react_1["default"].createElement(Icon_1.Icon, { name: "LuChevronsUpDown", className: "ml-2 h-4 w-4 shrink-0 opacity-50" })))),
                    react_1["default"].createElement(drawer_1.DrawerContent, { className: "w-full p-0" },
                        react_1["default"].createElement(command_1.Command, null,
                            react_1["default"].createElement(command_1.CommandInput, { placeholder: "Search sub region..." }),
                            react_1["default"].createElement(command_1.CommandEmpty, null, "No sub region found."),
                            react_1["default"].createElement(command_1.CommandGroup, null,
                                react_1["default"].createElement(scroll_area_1.ScrollArea, { className: "h-96" }, sortSubRegions && (sortSubRegions === null || sortSubRegions === void 0 ? void 0 : sortSubRegions.map(function (reg) { return (react_1["default"].createElement(command_1.CommandItem, { key: reg === null || reg === void 0 ? void 0 : reg._id, value: reg === null || reg === void 0 ? void 0 : reg.name, onSelect: function () {
                                        setSubRegion(reg === null || reg === void 0 ? void 0 : reg._id);
                                        setSubRegionName([reg === null || reg === void 0 ? void 0 : reg.name]);
                                        setOpenSubRegion(false);
                                    } },
                                    react_1["default"].createElement(Icon_1.Icon, { name: "LuCheck", className: utils_1.cn("mr-2 h-4 w-4", subRegion === (reg === null || reg === void 0 ? void 0 : reg._id)
                                            ? "opacity-100"
                                            : "opacity-0") }), reg === null || reg === void 0 ? void 0 :
                                    reg.name)); })))))))))),
            react_1["default"].createElement(card_1.Card, { className: "mt-3 p-5" },
                react_1["default"].createElement("h3", { className: "mb-4 text-sm font-semibold uppercase" }, "Locality"),
                react_1["default"].createElement("div", { className: "flex flex-wrap gap-4" }, isDesktop ? (react_1["default"].createElement(popover_1.Popover, { open: openLocality, onOpenChange: setOpenLocality, modal: true },
                    react_1["default"].createElement(popover_1.PopoverTrigger, { asChild: true },
                        react_1["default"].createElement(button_1.Button, { type: "button", variant: "outline", role: "combobox", className: "flex h-12 w-full items-center justify-between rounded-full shadow-none hover:rounded-full hover:bg-[#FAFAF9] hover:shadow-md" },
                            localition
                                ? sortLocalities && ((_k = (_j = sortLocalities === null || sortLocalities === void 0 ? void 0 : sortLocalities.find(function (reg) {
                                    var _a;
                                    return ((_a = reg === null || reg === void 0 ? void 0 : reg.general_information) === null || _a === void 0 ? void 0 : _a.locality_name) ===
                                        localition;
                                })) === null || _j === void 0 ? void 0 : _j.general_information) === null || _k === void 0 ? void 0 : _k.locality_name)
                                : "Locality...",
                            react_1["default"].createElement("div", { className: "flex items-center" },
                                localition && (react_1["default"].createElement(button_1.Button, { variant: "ghost", size: "icon", className: "hover:bg-transparent", onClick: function () {
                                        setLocalition([]);
                                    } },
                                    react_1["default"].createElement(Icon_1.Icon, { name: "LuX", className: "ml-2 h-4 w-4 shrink-0 opacity-50 hover:opacity-100" }))),
                                react_1["default"].createElement(Icon_1.Icon, { name: "LuChevronsUpDown", className: "ml-2 h-4 w-4 shrink-0 opacity-50" })))),
                    react_1["default"].createElement(popover_1.PopoverContent, { className: "w-full p-0" },
                        react_1["default"].createElement(command_1.Command, null,
                            react_1["default"].createElement(command_1.CommandInput, { placeholder: "Search locality..." }),
                            react_1["default"].createElement(command_1.CommandEmpty, null, "No locality found."),
                            react_1["default"].createElement(command_1.CommandGroup, null,
                                react_1["default"].createElement(scroll_area_1.ScrollArea, { className: "h-36" }, sortLocalities && (sortLocalities === null || sortLocalities === void 0 ? void 0 : sortLocalities.map(function (reg) {
                                    var _a, _b, _c;
                                    return (react_1["default"].createElement(command_1.CommandItem, { key: reg === null || reg === void 0 ? void 0 : reg._id, value: (_a = reg === null || reg === void 0 ? void 0 : reg.general_information) === null || _a === void 0 ? void 0 : _a.locality_name, onSelect: function (currentValue) {
                                            var _a;
                                            setLocalition([
                                                (_a = reg === null || reg === void 0 ? void 0 : reg.general_information) === null || _a === void 0 ? void 0 : _a.locality_name,
                                            ]);
                                            setOpenLocality(false);
                                        } },
                                        react_1["default"].createElement(Icon_1.Icon, { name: "LuCheck", className: utils_1.cn("mr-2 h-4 w-4", localition === ((_b = reg === null || reg === void 0 ? void 0 : reg.general_information) === null || _b === void 0 ? void 0 : _b.locality_name)
                                                ? "opacity-100"
                                                : "opacity-0") }), (_c = reg === null || reg === void 0 ? void 0 : reg.general_information) === null || _c === void 0 ? void 0 :
                                        _c.locality_name));
                                })))))))) : (react_1["default"].createElement(drawer_1.Drawer, { open: openLocality, onOpenChange: setOpenLocality },
                    react_1["default"].createElement(drawer_1.DrawerTrigger, { asChild: true },
                        react_1["default"].createElement(button_1.Button, { type: "button", variant: "outline", role: "combobox", className: "flex h-12 w-full items-center justify-between rounded-full shadow-none hover:rounded-full hover:bg-[#FAFAF9] hover:shadow-md" },
                            localition
                                ? sortLocalities && ((_m = (_l = sortLocalities === null || sortLocalities === void 0 ? void 0 : sortLocalities.find(function (reg) {
                                    var _a;
                                    return ((_a = reg === null || reg === void 0 ? void 0 : reg.general_information) === null || _a === void 0 ? void 0 : _a.locality_name) ===
                                        localition;
                                })) === null || _l === void 0 ? void 0 : _l.general_information) === null || _m === void 0 ? void 0 : _m.locality_name)
                                : "Locality...",
                            react_1["default"].createElement("div", { className: "flex items-center" },
                                localition && (react_1["default"].createElement(button_1.Button, { variant: "ghost", size: "icon", className: "hover:bg-transparent", onClick: function () {
                                        setLocalition([]);
                                    } },
                                    react_1["default"].createElement(Icon_1.Icon, { name: "LuX", className: "ml-2 h-4 w-4 shrink-0 opacity-50 hover:opacity-100" }))),
                                react_1["default"].createElement(Icon_1.Icon, { name: "LuChevronsUpDown", className: "ml-2 h-4 w-4 shrink-0 opacity-50" })))),
                    react_1["default"].createElement(drawer_1.DrawerContent, { className: "w-full p-0" },
                        react_1["default"].createElement(command_1.Command, null,
                            react_1["default"].createElement(command_1.CommandInput, { placeholder: "Search locality..." }),
                            react_1["default"].createElement(command_1.CommandEmpty, null, "No locality found."),
                            react_1["default"].createElement(command_1.CommandGroup, null,
                                react_1["default"].createElement(scroll_area_1.ScrollArea, { className: "h-96" }, sortLocalities && (sortLocalities === null || sortLocalities === void 0 ? void 0 : sortLocalities.map(function (reg) {
                                    var _a, _b, _c;
                                    return (react_1["default"].createElement(command_1.CommandItem, { key: reg === null || reg === void 0 ? void 0 : reg._id, value: (_a = reg === null || reg === void 0 ? void 0 : reg.general_information) === null || _a === void 0 ? void 0 : _a.locality_name, onSelect: function (currentValue) {
                                            var _a;
                                            setLocalition([
                                                (_a = reg === null || reg === void 0 ? void 0 : reg.general_information) === null || _a === void 0 ? void 0 : _a.locality_name,
                                            ]);
                                            setOpenLocality(false);
                                        } },
                                        react_1["default"].createElement(Icon_1.Icon, { name: "LuCheck", className: utils_1.cn("mr-2 h-4 w-4", localition === ((_b = reg === null || reg === void 0 ? void 0 : reg.general_information) === null || _b === void 0 ? void 0 : _b.locality_name)
                                                ? "opacity-100"
                                                : "opacity-0") }), (_c = reg === null || reg === void 0 ? void 0 : reg.general_information) === null || _c === void 0 ? void 0 :
                                        _c.locality_name));
                                })))))))))),
            (buttonActive === "Under construction" ||
                buttonActive === "New Launch") && (react_1["default"].createElement(card_1.Card, { className: "mt-4 p-5" },
                react_1["default"].createElement("h3", { className: "mb-4 text-sm font-semibold uppercase" }, "Possession Timeline"),
                react_1["default"].createElement(FormElements_1.FormCheckbox, { options: ucs, name: "uc", checkboxType: "checkbox", checkboxStyle: "button", onValueChange: function (value) {
                        setUC(value);
                    } }))),
            buttonActive === "Ready to Move" && (react_1["default"].createElement(card_1.Card, { className: "mt-4 p-5" },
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
exports["default"] = ProjectFilters;
