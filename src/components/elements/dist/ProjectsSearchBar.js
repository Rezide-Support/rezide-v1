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
exports.FilterBadge = exports.getModalUrl = void 0;
var react_1 = require("react");
var link_1 = require("next/link");
var scroll_area_1 = require("../ui/scroll-area");
var navigation_1 = require("next/navigation");
var SearchFilter_1 = require("../sections/home/SearchFilter");
var popover_1 = require("@/components/ui/popover");
var utils_1 = require("@/lib/utils");
var FormElements_1 = require("./FormElements");
var GetData_1 = require("@/data/GetData");
var button_1 = require("../ui/button");
var Icon_1 = require("./Icon");
var badge_1 = require("../ui/badge");
var input_1 = require("../ui/input");
var projectApiSlice_1 = require("@/lib/slice/api/projectApiSlice");
var select_1 = require("@/components/ui/select");
var useMediaQuery_1 = require("@/hooks/useMediaQuery");
var hooks_1 = require("@/lib/hooks");
var separator_1 = require("../ui/separator");
var command_1 = require("@/components/ui/command");
var regionApiSlice_1 = require("@/lib/slice/api/regionApiSlice");
var ProjectsSearchBar_1 = require("@/constants/ProjectsSearchBar");
var FilterListProjects_1 = require("./FilterListProjects");
var SheetProjectFilter_1 = require("./SheetProjectFilter");
exports.getModalUrl = function (params, buttonActive) {
    if (buttonActive) {
        return "?modal=projectFilter&" + params.toString();
    }
    else {
        return "" + params.toString();
    }
    // switch (buttonActive) {
    //   case "all":
    //     return `?modal=saleFilter&${params.toString()}`;
    //   case "ready-to-move":
    //     return `?modal=rentFilter&${params.toString()}`;
    //   case "under-construction":
    //     return `?modal=buildingFilter&${params.toString()}`;
    //   case "newly-launched":
    //     return `?modal=localityFilter&${params.toString()}`;
    //   default:
    //     return `${params.toString()}`;
    // }
};
var ProjectsSearchBar = function (_a) {
    var _b, _c, _d, _e, _f, _g, _h;
    var buttonActive = _a.buttonActive, searchParams = _a.searchParams;
    var _j = react_1["default"].useState(false), openRegion = _j[0], setOpenRegion = _j[1];
    var _k = react_1["default"].useState((searchParams === null || searchParams === void 0 ? void 0 : searchParams.get("region")) || ""), regiondata = _k[0], setRegionData = _k[1];
    var _l = react_1["default"].useState(false), openSubRegion = _l[0], setOpenSubRegion = _l[1];
    var _m = react_1["default"].useState((searchParams === null || searchParams === void 0 ? void 0 : searchParams.get("sub_region")) || ""), subRegion = _m[0], setSubRegion = _m[1];
    var _o = react_1["default"].useState([]), subRegions = _o[0], setSubRegions = _o[1];
    var _p = react_1["default"].useState(false), openLocality = _p[0], setOpenLocality = _p[1];
    var _q = react_1["default"].useState((searchParams === null || searchParams === void 0 ? void 0 : searchParams.get("locality")) || ""), localition = _q[0], setLocalition = _q[1];
    var _r = react_1["default"].useState([]), localities = _r[0], setLocalities = _r[1];
    var push = navigation_1.useRouter().push;
    var router = navigation_1.useRouter();
    var _s = react_1["default"].useState(""), city = _s[0], setCity = _s[1];
    var refMinBudget = react_1["default"].useRef(null);
    var refMaxBudget = react_1["default"].useRef(null);
    var params = new URLSearchParams(searchParams === null || searchParams === void 0 ? void 0 : searchParams.toString());
    var filters = {};
    Array.from(params.entries()).forEach(function (_a) {
        var key = _a[0], value = _a[1];
        filters[key] = value.split(",");
    });
    var searchQuery = filters.searchQuery, bhk = filters.bhk, project_uc = filters.project_uc, project_rtm = filters.project_rtm, minBudget = filters.minBudget, maxBudget = filters.maxBudget, project_type = filters.project_type, project_age = filters.project_age, building_type = filters.building_type, minArea = filters.minArea, maxArea = filters.maxArea, region = filters.region, sub_region = filters.sub_region, locality = filters.locality, sortBy = filters.sortBy;
    var budgetMin = minBudget === null || minBudget === void 0 ? void 0 : minBudget[0];
    var budgetMax = maxBudget === null || maxBudget === void 0 ? void 0 : maxBudget[0];
    var areaMin = minArea === null || minArea === void 0 ? void 0 : minArea[0];
    var areaMax = maxArea === null || maxArea === void 0 ? void 0 : maxArea[0];
    var replace = navigation_1.useRouter().replace;
    // Search Query
    var _t = react_1["default"].useState(""), inputValue = _t[0], setInputValue = _t[1];
    var _u = projectApiSlice_1.useGetLocalitySearchQuery(inputValue + "/developer"), getProjects = _u.data, fetchingData = _u.isFetching, loadingData = _u.isLoading;
    var projects = getProjects !== undefined ? getProjects.result : "";
    var projectTypes = GetData_1.projectType.map(function (item) {
        return __assign(__assign({}, item), { checked: project_type === null || project_type === void 0 ? void 0 : project_type.includes(item._id) });
    });
    var sorts = GetData_1.AllProjectsOptions.map(function (item) {
        return __assign(__assign({}, item), { checked: sortBy === null || sortBy === void 0 ? void 0 : sortBy.includes(item._id) });
    });
    var unitTypes = GetData_1.unitType.map(function (item) {
        return __assign(__assign({}, item), { checked: building_type === null || building_type === void 0 ? void 0 : building_type.includes(item._id) });
    });
    var bkhs = GetData_1.configurationType.map(function (item) {
        return __assign(__assign({}, item), { checked: bhk === null || bhk === void 0 ? void 0 : bhk.includes(item._id) });
    });
    var rtms = GetData_1.readyToMove.map(function (item) {
        return __assign(__assign({}, item), { checked: project_rtm === null || project_rtm === void 0 ? void 0 : project_rtm.includes(item._id) });
    });
    var ucs = GetData_1.underConstruction.map(function (item) {
        return __assign(__assign({}, item), { checked: project_uc === null || project_uc === void 0 ? void 0 : project_uc.includes(item._id) });
    });
    var area = areaMin && areaMax
        ? areaMin + "-" + areaMax + " sqft."
        : areaMin
            ? "Greater than " + areaMin + " sqft."
            : areaMax
                ? "Upto " + areaMax + " sqft."
                : undefined;
    var budget = budgetMin && budgetMax
        ? SearchFilter_1.formatCurrency(budgetMin) + "-" + SearchFilter_1.formatCurrency(budgetMax)
        : budgetMin
            ? "Greater than " + SearchFilter_1.formatCurrency(budgetMin)
            : budgetMax
                ? "Upto " + SearchFilter_1.formatCurrency(budgetMax)
                : undefined;
    //dropdown region data
    var _v = regionApiSlice_1.useGetRegionsQuery({}), regions = _v.data, isRegionLoading = _v.isLoading;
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
    react_1["default"].useEffect(function () {
        if (params.has("searchQuery")) {
            if (params.has("page")) {
                params["delete"]("page");
            }
        }
    }, []);
    var handleRemoveFilter = function (id, key) {
        var _a;
        var newFilters = (_a = filters[key]) === null || _a === void 0 ? void 0 : _a.filter(function (item) { return item !== id; });
        if (newFilters) {
            if (newFilters.length === 0) {
                params["delete"](key);
            }
            else {
                params.set(key, newFilters.join(","));
            }
            push("?" + params.toString());
        }
    };
    var cityChange = function (value) {
        setCity(value);
    };
    var isDesktop = useMediaQuery_1.useMediaQuery("(min-width: 992px)");
    var handleFilter = function (key, value) {
        if (Array.isArray(value) && !value.length) {
            params["delete"](key);
        }
        else {
            if (Array.isArray(value) && value.length > 0) {
                params.set(key, value.join(","));
            }
            else {
                params.set(key, value.toString());
            }
        }
        push("?" + params.toString());
    };
    var filterData = hooks_1.useAppSelector(function (state) { return state.filterData; });
    var FilterDataURL = {
        locality: filterData === null || filterData === void 0 ? void 0 : filterData.locality,
        region: filterData === null || filterData === void 0 ? void 0 : filterData.region,
        project_new: filterData === null || filterData === void 0 ? void 0 : filterData.project_new,
        project_uc: filterData === null || filterData === void 0 ? void 0 : filterData.project_uc,
        project_rtm: filterData === null || filterData === void 0 ? void 0 : filterData.project_rtm,
        sub_region: filterData === null || filterData === void 0 ? void 0 : filterData.sub_region,
        project_names_localities_subRegions: filterData === null || filterData === void 0 ? void 0 : filterData.project_names_localities_subRegions,
        searchQuery: filterData === null || filterData === void 0 ? void 0 : filterData.searchQuery,
        availability: filterData === null || filterData === void 0 ? void 0 : filterData.availability,
        project_type: filterData === null || filterData === void 0 ? void 0 : filterData.project_type,
        project_age: filterData === null || filterData === void 0 ? void 0 : filterData.project_age,
        bhk: filterData === null || filterData === void 0 ? void 0 : filterData.bhk,
        furnishing: filterData === null || filterData === void 0 ? void 0 : filterData.furnishing,
        building_type: filterData === null || filterData === void 0 ? void 0 : filterData.building_type,
        no_of_bathrooms: filterData === null || filterData === void 0 ? void 0 : filterData.no_of_bathrooms,
        no_of_balconies: filterData === null || filterData === void 0 ? void 0 : filterData.no_of_balconies,
        no_of_parkings: filterData === null || filterData === void 0 ? void 0 : filterData.no_of_parkings,
        listing_with: filterData === null || filterData === void 0 ? void 0 : filterData.listing_with,
        building_age: filterData === null || filterData === void 0 ? void 0 : filterData.building_age,
        floor_range: filterData === null || filterData === void 0 ? void 0 : filterData.floor_range,
        time_on_rezide: filterData === null || filterData === void 0 ? void 0 : filterData.time_on_rezide,
        preffered_apartment: filterData === null || filterData === void 0 ? void 0 : filterData.preffered_apartment,
        minBudget: filterData === null || filterData === void 0 ? void 0 : filterData.minBudget,
        maxBudget: filterData === null || filterData === void 0 ? void 0 : filterData.maxBudget,
        maxArea: filterData === null || filterData === void 0 ? void 0 : filterData.maxArea,
        minArea: filterData === null || filterData === void 0 ? void 0 : filterData.minArea,
        exit_direction: filterData === null || filterData === void 0 ? void 0 : filterData.exit_direction
    };
    var handleButtonClick = function () {
        var searchParams = new URLSearchParams();
        Object.entries(FilterDataURL).forEach(function (_a) {
            var key = _a[0], value = _a[1];
            if (value !== "undefined" &&
                value !== undefined &&
                value !== null &&
                value !== "" &&
                (Array.isArray(value) ? value.length > 0 : true)) {
                if (Array.isArray(value)) {
                    searchParams.append(key, value.join(","));
                }
                else {
                    searchParams.append(key, value);
                }
            }
        });
        push("?" + (searchParams === null || searchParams === void 0 ? void 0 : searchParams.toString()));
    };
    var tabs = ProjectsSearchBar_1.ProjectsSearchTabs &&
        __spreadArrays(Object.values(ProjectsSearchBar_1.ProjectsSearchTabs)).length > 0 && __spreadArrays(Object.values(ProjectsSearchBar_1.ProjectsSearchTabs));
    return (react_1["default"].createElement(react_1["default"].Fragment, null,
        isDesktop && (react_1["default"].createElement("div", { className: "mb-4 block" },
            react_1["default"].createElement("div", { className: "flex flex-wrap items-center justify-between" },
                react_1["default"].createElement("h3", { className: "text-xl font-semibold text-[#6D6D6D]" }, "Select to explore"),
                react_1["default"].createElement("div", { className: "flex flex-wrap rounded-full border p-1 shadow-md" }, tabs &&
                    tabs.map(function (tab, index) { return (react_1["default"].createElement(button_1.Button, { key: index, variant: "ghost", asChild: true, className: (buttonActive === tab.param
                            ? "cursor-no-drop hover:bg-[#000000] hover:text-[#fff] hover:shadow-md"
                            : "hover:bg-[#FAFAF9] hover:text-[#000] hover:shadow-md") + " rounded-full" },
                        react_1["default"].createElement(link_1["default"], { href: tab.link + "?" + (searchParams === null || searchParams === void 0 ? void 0 : searchParams.toString()), className: "" + (buttonActive === tab.param
                                ? "bg-[#000000] text-[#fff] hover:shadow-md"
                                : "text-muted-foreground") }, tab.name))); }))))),
        !isDesktop && (react_1["default"].createElement(react_1["default"].Fragment, null,
            react_1["default"].createElement("div", { className: "mb-4 grid grid-cols-4 rounded-full border p-1 shadow-md" }, tabs &&
                tabs.map(function (tab, index) { return (react_1["default"].createElement(button_1.Button, { key: index, variant: "ghost", asChild: true, className: (buttonActive === tab.param
                        ? "cursor-no-drop hover:bg-[#000000] hover:text-[#fff] hover:shadow-md"
                        : "hover:bg-[#FAFAF9] hover:text-[#000] hover:shadow-md") + " rounded-full" },
                    react_1["default"].createElement(link_1["default"], { href: tab.link, className: "" + (buttonActive === tab.param
                            ? "bg-[#000000] text-[#fff] hover:shadow-md"
                            : "text-muted-foreground") }, tab.mobileName))); })))),
        isDesktop && (react_1["default"].createElement(react_1["default"].Fragment, null,
            react_1["default"].createElement("div", { className: "flex w-full items-center gap-[0.2rem]" },
                react_1["default"].createElement("div", { className: "flex w-[90%] flex-1 items-center gap-[0.2rem] rounded-full border border-[#EAEAEA] p-1 shadow-md" },
                    react_1["default"].createElement(select_1.Select, { defaultValue: "mumbai", onValueChange: function (value) { return cityChange(value); } },
                        react_1["default"].createElement(select_1.SelectTrigger, { className: "flex h-12 w-60 rounded-none border-r border-none border-[#EAEAEA] text-xs shadow-none focus-within:outline-none focus:ring-0 focus-visible:ring-0" },
                            react_1["default"].createElement(select_1.SelectValue, { placeholder: "select" })),
                        react_1["default"].createElement(select_1.SelectContent, null,
                            react_1["default"].createElement(select_1.SelectGroup, null,
                                react_1["default"].createElement(select_1.SelectItem, { value: "mumbai" }, "Mumbai")))),
                    react_1["default"].createElement(separator_1.Separator, { orientation: "vertical", className: "h-12" }),
                    react_1["default"].createElement(FormElements_1.FormSearch, { searchParams: searchParams, keywords: projects, inputValue: inputValue, setInputValue: setInputValue, isLoading: loadingData, developer: true, onValueChange: function (value) {
                            handleFilter("searchQuery", value);
                        }, className: "border-r border-none border-[#EAEAEA] shadow-none outline-none focus-within:outline-none focus-visible:ring-0" }),
                    react_1["default"].createElement(separator_1.Separator, { orientation: "vertical", className: "h-12" }),
                    react_1["default"].createElement(react_1["default"].Fragment, null,
                        react_1["default"].createElement(popover_1.Popover, { open: openRegion, onOpenChange: setOpenRegion },
                            react_1["default"].createElement(popover_1.PopoverTrigger, { asChild: true },
                                react_1["default"].createElement(button_1.Button, { type: "button", variant: "outline", role: "combobox", "aria-expanded": openRegion, className: "flex h-12 w-[40rem] items-center justify-between rounded-none border-none shadow-none hover:rounded-full hover:bg-[#FAFAF9] hover:shadow-md" },
                                    isRegionLoading
                                        ? "Loading.."
                                        : region
                                            ? sortRegions && ((_e = sortRegions === null || sortRegions === void 0 ? void 0 : sortRegions.find(function (reg) { return (reg === null || reg === void 0 ? void 0 : reg._id) === regiondata; })) === null || _e === void 0 ? void 0 : _e.name)
                                            : "Region...",
                                    react_1["default"].createElement("div", { className: "flex items-center" },
                                        regiondata && (react_1["default"].createElement(button_1.Button, { variant: "ghost", size: "icon", className: "hover:bg-transparent", onClick: function () {
                                                setRegionData("");
                                                handleRemoveFilter(region === null || region === void 0 ? void 0 : region[0], "region");
                                            } },
                                            react_1["default"].createElement(Icon_1.Icon, { name: "LuX", className: "ml-2 h-4 w-4 shrink-0 opacity-50 hover:opacity-100" }))),
                                        react_1["default"].createElement(Icon_1.Icon, { name: "LuChevronsUpDown", className: "ml-2 h-4 w-4 shrink-0 opacity-50" })))),
                            react_1["default"].createElement(popover_1.PopoverContent, { className: "w-[245px] p-0" },
                                react_1["default"].createElement(command_1.Command, null,
                                    react_1["default"].createElement(command_1.CommandInput, { placeholder: "Search region..." }),
                                    react_1["default"].createElement(command_1.CommandEmpty, null, "No region found."),
                                    react_1["default"].createElement(command_1.CommandGroup, null,
                                        react_1["default"].createElement(scroll_area_1.ScrollArea, { className: "h-36" }, sortRegions && (sortRegions === null || sortRegions === void 0 ? void 0 : sortRegions.map(function (reg, index) { return (react_1["default"].createElement(command_1.CommandItem, { key: index, value: reg && (reg === null || reg === void 0 ? void 0 : reg.name), onSelect: function () {
                                                setRegionData(reg && (reg === null || reg === void 0 ? void 0 : reg._id));
                                                handleFilter("region", reg === null || reg === void 0 ? void 0 : reg.name);
                                                setOpenRegion(false);
                                            } },
                                            react_1["default"].createElement(Icon_1.Icon, { name: "LuCheck", className: utils_1.cn("mr-2 h-4 w-4", regiondata === (reg === null || reg === void 0 ? void 0 : reg._id)
                                                    ? "opacity-100"
                                                    : "opacity-0") }),
                                            reg && (reg === null || reg === void 0 ? void 0 : reg.name))); }))))))),
                        react_1["default"].createElement(separator_1.Separator, { orientation: "vertical", className: "h-12" }),
                        react_1["default"].createElement(popover_1.Popover, { open: openSubRegion, onOpenChange: setOpenSubRegion },
                            react_1["default"].createElement(popover_1.PopoverTrigger, { asChild: true },
                                react_1["default"].createElement(button_1.Button, { type: "button", variant: "outline", role: "combobox", className: "flex h-12 w-[40rem] items-center justify-between rounded-none border-none shadow-none hover:rounded-full hover:bg-[#FAFAF9] hover:shadow-md" },
                                    subRegion
                                        ? (_f = sortSubRegions === null || sortSubRegions === void 0 ? void 0 : sortSubRegions.find(function (reg) { return (reg === null || reg === void 0 ? void 0 : reg._id) === subRegion; })) === null || _f === void 0 ? void 0 : _f.name : "Sub-region...",
                                    react_1["default"].createElement("div", { className: "flex items-center" },
                                        subRegion && (react_1["default"].createElement(button_1.Button, { variant: "ghost", size: "icon", className: "hover:bg-transparent", onClick: function () {
                                                setSubRegion("");
                                                handleRemoveFilter(sub_region[0], "sub_region");
                                            } },
                                            react_1["default"].createElement(Icon_1.Icon, { name: "LuX", className: "ml-2 h-4 w-4 shrink-0 opacity-50 hover:opacity-100" }))),
                                        react_1["default"].createElement(Icon_1.Icon, { name: "LuChevronsUpDown", className: "ml-2 h-4 w-4 shrink-0 opacity-50" })))),
                            react_1["default"].createElement(popover_1.PopoverContent, { className: "w-[245px] p-0" },
                                react_1["default"].createElement(command_1.Command, null,
                                    react_1["default"].createElement(command_1.CommandInput, { placeholder: "Search sub region..." }),
                                    react_1["default"].createElement(command_1.CommandEmpty, null, "No sub region found."),
                                    react_1["default"].createElement(command_1.CommandGroup, null,
                                        react_1["default"].createElement(scroll_area_1.ScrollArea, { className: "h-36" }, sortSubRegions && (sortSubRegions === null || sortSubRegions === void 0 ? void 0 : sortSubRegions.map(function (reg) { return (react_1["default"].createElement(command_1.CommandItem, { key: reg === null || reg === void 0 ? void 0 : reg._id, value: reg === null || reg === void 0 ? void 0 : reg.name, onSelect: function () {
                                                setSubRegion(reg === null || reg === void 0 ? void 0 : reg._id);
                                                handleFilter("sub_region", reg === null || reg === void 0 ? void 0 : reg.name);
                                                setOpenSubRegion(false);
                                            } },
                                            react_1["default"].createElement(Icon_1.Icon, { name: "LuCheck", className: utils_1.cn("mr-2 h-4 w-4", subRegion === (reg === null || reg === void 0 ? void 0 : reg._id)
                                                    ? "opacity-100"
                                                    : "opacity-0") }), reg === null || reg === void 0 ? void 0 :
                                            reg.name)); }))))))),
                        react_1["default"].createElement(separator_1.Separator, { orientation: "vertical", className: "h-12" }),
                        react_1["default"].createElement(popover_1.Popover, { open: openLocality, onOpenChange: setOpenLocality },
                            react_1["default"].createElement(popover_1.PopoverTrigger, { asChild: true },
                                react_1["default"].createElement(button_1.Button, { type: "button", variant: "outline", role: "combobox", className: "flex h-12 w-[40rem] items-center justify-between rounded-none border-none shadow-none hover:rounded-full hover:bg-[#FAFAF9] hover:shadow-md" },
                                    localition
                                        ? sortLocalities && ((_h = (_g = sortLocalities === null || sortLocalities === void 0 ? void 0 : sortLocalities.find(function (reg) {
                                            var _a;
                                            return ((_a = reg === null || reg === void 0 ? void 0 : reg.general_information) === null || _a === void 0 ? void 0 : _a.locality_name) ===
                                                localition;
                                        })) === null || _g === void 0 ? void 0 : _g.general_information) === null || _h === void 0 ? void 0 : _h.locality_name)
                                        : "Locality...",
                                    react_1["default"].createElement("div", { className: "flex items-center" },
                                        localition && (react_1["default"].createElement(button_1.Button, { variant: "ghost", size: "icon", className: "hover:bg-transparent", onClick: function () {
                                                setLocalition("");
                                                handleRemoveFilter(locality[0], "locality");
                                            } },
                                            react_1["default"].createElement(Icon_1.Icon, { name: "LuX", className: "ml-2 h-4 w-4 shrink-0 opacity-50 hover:opacity-100" }))),
                                        react_1["default"].createElement(Icon_1.Icon, { name: "LuChevronsUpDown", className: "ml-2 h-4 w-4 shrink-0 opacity-50" })))),
                            react_1["default"].createElement(popover_1.PopoverContent, { className: "w-[245px] p-0" },
                                react_1["default"].createElement(command_1.Command, null,
                                    react_1["default"].createElement(command_1.CommandInput, { placeholder: "Search locality..." }),
                                    react_1["default"].createElement(command_1.CommandEmpty, null, "No locality found."),
                                    react_1["default"].createElement(command_1.CommandGroup, null,
                                        react_1["default"].createElement(scroll_area_1.ScrollArea, { className: "h-36" }, sortLocalities && (sortLocalities === null || sortLocalities === void 0 ? void 0 : sortLocalities.map(function (reg) {
                                            var _a, _b, _c;
                                            return (react_1["default"].createElement(command_1.CommandItem, { key: reg === null || reg === void 0 ? void 0 : reg._id, value: (_a = reg === null || reg === void 0 ? void 0 : reg.general_information) === null || _a === void 0 ? void 0 : _a.locality_name, onSelect: function (currentValue) {
                                                    var _a, _b;
                                                    setLocalition((_a = reg === null || reg === void 0 ? void 0 : reg.general_information) === null || _a === void 0 ? void 0 : _a.locality_name);
                                                    handleFilter("locality", (_b = reg === null || reg === void 0 ? void 0 : reg.general_information) === null || _b === void 0 ? void 0 : _b.locality_name);
                                                    setOpenLocality(false);
                                                } },
                                                react_1["default"].createElement(Icon_1.Icon, { name: "LuCheck", className: utils_1.cn("mr-2 h-4 w-4", localition === ((_b = reg === null || reg === void 0 ? void 0 : reg.general_information) === null || _b === void 0 ? void 0 : _b.locality_name)
                                                        ? "opacity-100"
                                                        : "opacity-0") }), (_c = reg === null || reg === void 0 ? void 0 : reg.general_information) === null || _c === void 0 ? void 0 :
                                                _c.locality_name));
                                        })))))))),
                    react_1["default"].createElement("div", null,
                        react_1["default"].createElement(button_1.Button, { type: "submit", variant: "default", className: "flex h-12 w-[59px] rounded-full" },
                            react_1["default"].createElement(Icon_1.Icon, { name: "LuSearch", className: "h-4 w-4 stroke-[#fff]" })))),
                react_1["default"].createElement("div", { className: "flex" },
                    react_1["default"].createElement(button_1.Button, { variant: "outline", className: "flex h-12 w-[59px] rounded-full px-4", asChild: true },
                        react_1["default"].createElement(link_1["default"], { href: "" + exports.getModalUrl(params, buttonActive), className: "flex items-center gap-x-2 text-sm" },
                            react_1["default"].createElement(Icon_1.Icon, { name: "FaSlidersH", className: "h-4 w-4 stroke-[#000000]" }))))))),
        !isDesktop && (react_1["default"].createElement("div", { className: "flex justify-between gap-2" },
            react_1["default"].createElement(SheetProjectFilter_1["default"], { content: function () { return (react_1["default"].createElement(react_1["default"].Fragment, null,
                    react_1["default"].createElement(FilterListProjects_1.FiltertListProjects, { active: buttonActive }))); } },
                react_1["default"].createElement("div", { className: "flex-1" },
                    react_1["default"].createElement("div", { className: "flex items-center rounded-md border border-input focus-within:outline-none focus-within:ring-1 focus-within:ring-ring" },
                        react_1["default"].createElement(button_1.Button, { type: "button", variant: "ghost", className: "hover:bg-transparent hover:text-secondary-foreground focus:outline-none focus:ring-0 focus:ring-ring disabled:pointer-events-none disabled:opacity-50" },
                            react_1["default"].createElement(Icon_1.Icon, { name: "LuSearch" })),
                        react_1["default"].createElement(input_1.Input, { type: "text", placeholder: "Search for location or building", className: "h-10 w-full rounded-none border-none bg-secondary bg-white p-2 px-3 py-2 text-xs font-normal text-[#6D6D6D] outline-none placeholder:text-muted-foreground focus-visible:ring-0 disabled:cursor-not-allowed disabled:opacity-50 lg:text-sm" })))),
            react_1["default"].createElement(SheetProjectFilter_1["default"], { content: function () { return (react_1["default"].createElement(react_1["default"].Fragment, null,
                    react_1["default"].createElement(FilterListProjects_1.FiltertListProjects, { active: buttonActive }))); } },
                react_1["default"].createElement(button_1.Button, { variant: "outline", className: "flex h-10 rounded-md px-3", asChild: true },
                    react_1["default"].createElement(link_1["default"], { href: "#", className: "flex items-center gap-x-2 text-sm" },
                        react_1["default"].createElement(Icon_1.Icon, { name: "FaSlidersH", className: "h-4 w-4 stroke-[#000000]" })))))),
        react_1["default"].createElement("div", { className: "mt-3 flex w-full items-center gap-2 overflow-hidden pb-2" },
            react_1["default"].createElement("span", { className: "w-[26%] text-xs font-medium lg:w-[7%]" }, "Active Search:"),
            react_1["default"].createElement("div", { className: "flex w-[74%] lg:w-[93%]" },
                react_1["default"].createElement(scroll_area_1.ScrollArea, { className: "w-full whitespace-nowrap" },
                    searchQuery &&
                        (searchQuery === null || searchQuery === void 0 ? void 0 : searchQuery.length) > 0 &&
                        searchQuery.map(function (item, index) { return (react_1["default"].createElement(exports.FilterBadge, { key: index, name: item, _id: item, handleRemoveFilter: function () {
                                return handleRemoveFilter(item, "searchQuery");
                            }, filterKey: "searchQuery" })); }),
                    region &&
                        (region === null || region === void 0 ? void 0 : region.length) > 0 &&
                        region.map(function (item, index) { return (react_1["default"].createElement(exports.FilterBadge, { key: index, name: item, _id: item, handleRemoveFilter: function () { return handleRemoveFilter(item, "region"); }, filterKey: "region" })); }),
                    sub_region &&
                        (sub_region === null || sub_region === void 0 ? void 0 : sub_region.length) > 0 &&
                        sub_region.map(function (item, index) { return (react_1["default"].createElement(exports.FilterBadge, { key: index, name: item, _id: item, handleRemoveFilter: function () {
                                return handleRemoveFilter(item, "sub_region");
                            }, filterKey: "sub_region" })); }),
                    regionAvaialble.map(function (item) { return (react_1["default"].createElement(react_1["default"].Fragment, { key: item._id }, item.checked && (react_1["default"].createElement(exports.FilterBadge, __assign({ key: item._id, handleRemoveFilter: function () {
                            return handleRemoveFilter(item._id, "region");
                        } }, item))))); }), subRegionAvaialble === null || subRegionAvaialble === void 0 ? void 0 :
                    subRegionAvaialble.map(function (item) { return (react_1["default"].createElement(react_1["default"].Fragment, { key: item._id }, item.checked && (react_1["default"].createElement(exports.FilterBadge, __assign({ key: item._id, handleRemoveFilter: function () {
                            return handleRemoveFilter(item._id, "sub_region");
                        } }, item))))); }),
                    locality &&
                        (locality === null || locality === void 0 ? void 0 : locality.length) > 0 &&
                        locality.map(function (item, index) { return (react_1["default"].createElement(exports.FilterBadge, { key: index, name: item, _id: item, handleRemoveFilter: function () {
                                return handleRemoveFilter(item, "locality");
                            }, filterKey: "locality" })); }),
                    ucs.map(function (item) { return (react_1["default"].createElement(react_1["default"].Fragment, { key: item._id }, item.checked && (react_1["default"].createElement(exports.FilterBadge, __assign({ key: item._id, handleRemoveFilter: function () {
                            return handleRemoveFilter(item._id, "project_uc");
                        } }, item))))); }),
                    rtms.map(function (item) { return (react_1["default"].createElement(react_1["default"].Fragment, { key: item._id }, item.checked && (react_1["default"].createElement(exports.FilterBadge, __assign({ key: item._id, handleRemoveFilter: function () {
                            return handleRemoveFilter(item._id, "project_rtm");
                        } }, item))))); }),
                    budget && (react_1["default"].createElement(exports.FilterBadge, { key: "budget", handleRemoveFilter: function () {
                            if (budgetMin && budgetMax) {
                                handleRemoveFilter(budgetMin, "minBudget");
                                handleRemoveFilter(budgetMax, "maxBudget");
                            }
                            else if (budgetMin) {
                                handleRemoveFilter(budgetMin, "minBudget");
                            }
                            else if (budgetMax) {
                                handleRemoveFilter(budgetMax, "maxBudget");
                            }
                        }, _id: "budget", name: budget, filterKey: "budget" })),
                    projectTypes.map(function (item) { return (react_1["default"].createElement(react_1["default"].Fragment, { key: item._id }, item.checked && (react_1["default"].createElement(exports.FilterBadge, __assign({ key: item._id, handleRemoveFilter: function () {
                            return handleRemoveFilter(item._id, "project_type");
                        } }, item))))); }),
                    unitTypes.map(function (item) { return (react_1["default"].createElement(react_1["default"].Fragment, { key: item._id }, item.checked && (react_1["default"].createElement(exports.FilterBadge, __assign({ key: item._id, handleRemoveFilter: function () {
                            return handleRemoveFilter(item._id, "building_type");
                        } }, item))))); }),
                    bkhs.map(function (item) { return (react_1["default"].createElement(react_1["default"].Fragment, { key: item._id }, item.checked && (react_1["default"].createElement(exports.FilterBadge, __assign({ key: item._id, handleRemoveFilter: function () {
                            return handleRemoveFilter(item._id, "bhk");
                        } }, item))))); }),
                    area && (react_1["default"].createElement(exports.FilterBadge, { label: "Area", key: "area", handleRemoveFilter: function () {
                            if (areaMin && areaMax) {
                                handleRemoveFilter(areaMin, "minArea");
                                handleRemoveFilter(areaMax, "maxArea");
                            }
                            else if (areaMin) {
                                handleRemoveFilter(areaMin, "minBudget");
                            }
                            else if (areaMax) {
                                handleRemoveFilter(areaMax, "maxArea");
                            }
                        }, _id: "area", name: area, filterKey: "area" })),
                    react_1["default"].createElement(scroll_area_1.ScrollBar, { orientation: "horizontal" }))))));
};
exports["default"] = ProjectsSearchBar;
exports.FilterBadge = function (_a) {
    var label = _a.label, name = _a.name, _id = _a._id, handleRemoveFilter = _a.handleRemoveFilter, filterKey = _a.filterKey;
    return (react_1["default"].createElement(badge_1.Badge, { variant: "outline", className: "cursor-pointer rounded-full" }, (label ? label : "") + " " + name,
        react_1["default"].createElement("span", { role: "button", onClick: function () { return handleRemoveFilter(_id, filterKey); }, className: "ml-2" },
            react_1["default"].createElement(Icon_1.Icon, { name: "LuX" }))));
};
