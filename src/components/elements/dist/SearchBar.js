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
var FilterListAll_1 = require("./FilterListAll");
var hooks_1 = require("@/lib/hooks");
var SheetFilter_1 = require("./SheetFilter");
var separator_1 = require("../ui/separator");
var command_1 = require("@/components/ui/command");
var regionApiSlice_1 = require("@/lib/slice/api/regionApiSlice");
exports.getModalUrl = function (params, buttonActive) {
    switch (buttonActive) {
        case "sale":
            return "?modal=saleFilter&" + params.toString();
        case "rent":
            return "?modal=rentFilter&" + params.toString();
        case "buildings":
            return "?modal=buildingFilter&" + params.toString();
        case "locality":
            return "?modal=localityFilter&" + params.toString();
        default:
            return "" + params.toString();
    }
};
var SearchBar = function (_a) {
    var _b, _c, _d, _e, _f, _g, _h, _j, _k, _l, _m;
    var buttonActive = _a.buttonActive, searchParams = _a.searchParams;
    var _o = react_1["default"].useState(false), openRegion = _o[0], setOpenRegion = _o[1];
    var _p = react_1["default"].useState((searchParams === null || searchParams === void 0 ? void 0 : searchParams.get("region")) || ""), regiondata = _p[0], setRegionData = _p[1];
    var _q = react_1["default"].useState(false), openSubRegion = _q[0], setOpenSubRegion = _q[1];
    var _r = react_1["default"].useState((searchParams === null || searchParams === void 0 ? void 0 : searchParams.get("sub_region")) || ""), subRegion = _r[0], setSubRegion = _r[1];
    var _s = react_1["default"].useState([]), subRegions = _s[0], setSubRegions = _s[1];
    var _t = react_1["default"].useState(false), openLocality = _t[0], setOpenLocality = _t[1];
    var _u = react_1["default"].useState((searchParams === null || searchParams === void 0 ? void 0 : searchParams.get("locality")) || ""), localition = _u[0], setLocalition = _u[1];
    var _v = react_1["default"].useState([]), localities = _v[0], setLocalities = _v[1];
    var push = navigation_1.useRouter().push;
    var router = navigation_1.useRouter();
    var _w = react_1["default"].useState(false), popoverBudget = _w[0], setPopoverBudget = _w[1];
    var _x = react_1["default"].useState(""), city = _x[0], setCity = _x[1];
    var refMinBudget = react_1["default"].useRef(null);
    var refMaxBudget = react_1["default"].useRef(null);
    var params = new URLSearchParams(searchParams === null || searchParams === void 0 ? void 0 : searchParams.toString());
    var filters = {};
    Array.from(params.entries()).forEach(function (_a) {
        var key = _a[0], value = _a[1];
        filters[key] = value.split(",");
    });
    var searchQuery = filters.searchQuery, availability = filters.availability, bhk = filters.bhk, minBudget = filters.minBudget, maxBudget = filters.maxBudget, project_type = filters.project_type, furnishing = filters.furnishing, building_type = filters.building_type, no_of_bathrooms = filters.no_of_bathrooms, no_of_balconies = filters.no_of_balconies, no_of_parkings = filters.no_of_parkings, listing_with = filters.listing_with, building_age = filters.building_age, floor_range = filters.floor_range, time_on_rezide = filters.time_on_rezide, preffered_apartment = filters.preffered_apartment, minArea = filters.minArea, maxArea = filters.maxArea, exit_direction = filters.exit_direction, region = filters.region, sub_region = filters.sub_region, locality = filters.locality;
    var budgetMin = minBudget === null || minBudget === void 0 ? void 0 : minBudget[0];
    var budgetMax = maxBudget === null || maxBudget === void 0 ? void 0 : maxBudget[0];
    var areaMin = minArea === null || minArea === void 0 ? void 0 : minArea[0];
    var areaMax = maxArea === null || maxArea === void 0 ? void 0 : maxArea[0];
    /** Set States */
    var _y = react_1["default"].useState({
        show: false,
        value: budgetMin
    }), minState = _y[0], setMinState = _y[1];
    var _z = react_1["default"].useState({
        show: false,
        value: budgetMax
    }), maxState = _z[0], setMaxState = _z[1];
    var replace = navigation_1.useRouter().replace;
    // Search Query
    var _0 = react_1["default"].useState(""), inputValue = _0[0], setInputValue = _0[1];
    var _1 = projectApiSlice_1.useGetLocalitySearchQuery(inputValue), getProjects = _1.data, fetchingData = _1.isFetching, loadingData = _1.isLoading;
    var projects = getProjects !== undefined ? getProjects.result : "";
    var availabilityData = buttonActive === "rent" ? GetData_1.RentData : GetData_1.SaleData;
    // Filters
    var availabilities = availabilityData.map(function (item) {
        return __assign(__assign({}, item), { checked: availability === null || availability === void 0 ? void 0 : availability.includes(item._id) });
    });
    var projectTypes = GetData_1.PropertyTypeData.map(function (item) {
        return __assign(__assign({}, item), { checked: project_type === null || project_type === void 0 ? void 0 : project_type.includes(item._id) });
    });
    var furnishings = GetData_1.furnishingData.map(function (item) {
        return __assign(__assign({}, item), { checked: furnishing === null || furnishing === void 0 ? void 0 : furnishing.includes(item._id) });
    });
    var buildingTypes = GetData_1.BuildingTypeData.map(function (item) {
        return __assign(__assign({}, item), { checked: building_type === null || building_type === void 0 ? void 0 : building_type.includes(item._id) });
    });
    var bedrooms = GetData_1.bhkData.map(function (item) {
        return __assign(__assign({}, item), { checked: bhk === null || bhk === void 0 ? void 0 : bhk.includes(item._id) });
    });
    var bathrooms = GetData_1.BathroomData.map(function (item) {
        return __assign(__assign({}, item), { checked: no_of_bathrooms === null || no_of_bathrooms === void 0 ? void 0 : no_of_bathrooms.includes(item._id) });
    });
    var balconies = GetData_1.BalconiesData.map(function (item) {
        return __assign(__assign({}, item), { checked: no_of_balconies === null || no_of_balconies === void 0 ? void 0 : no_of_balconies.includes(item._id) });
    });
    var parkings = GetData_1.ParkingData.map(function (item) {
        return __assign(__assign({}, item), { checked: no_of_parkings === null || no_of_parkings === void 0 ? void 0 : no_of_parkings.includes(item._id) });
    });
    var listingWith = GetData_1.ListingWithData.map(function (item) {
        return __assign(__assign({}, item), { checked: listing_with === null || listing_with === void 0 ? void 0 : listing_with.includes(item._id) });
    });
    var buildingAge = GetData_1.AgeOfBuildingData.map(function (item) {
        return __assign(__assign({}, item), { checked: building_age === null || building_age === void 0 ? void 0 : building_age.includes(item._id) });
    });
    var floorRange = GetData_1.floorRangeData.map(function (item) {
        return __assign(__assign({}, item), { checked: floor_range === null || floor_range === void 0 ? void 0 : floor_range.includes(item._id) });
    });
    var timeOnRezide = GetData_1.TimeOnRezideData.map(function (item) {
        return __assign(__assign({}, item), { checked: time_on_rezide === null || time_on_rezide === void 0 ? void 0 : time_on_rezide.includes(item._id) });
    });
    var prefferedApartment = GetData_1.PreferedApartmentData.map(function (item) {
        return __assign(__assign({}, item), { checked: preffered_apartment === null || preffered_apartment === void 0 ? void 0 : preffered_apartment.includes(item._id) });
    });
    var exitDirection = GetData_1.MainDoorExitdirectionData.map(function (item) {
        return __assign(__assign({}, item), { checked: exit_direction === null || exit_direction === void 0 ? void 0 : exit_direction.includes(item._id) });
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
    var MinBudgetData = buttonActive === "rent" ? GetData_1.RentMinBudget : GetData_1.SaleMinBudget;
    var minPrices = MinBudgetData.map(function (item) {
        return __assign(__assign({}, item), { checked: minBudget === null || minBudget === void 0 ? void 0 : minBudget.includes(item._id) });
    });
    var MaxBudgetData = buttonActive === "rent" ? GetData_1.RentMaxBudget : GetData_1.SaleMaxBudget;
    var maxPrices = MaxBudgetData.map(function (item) {
        return __assign(__assign({}, item), { checked: maxBudget === null || maxBudget === void 0 ? void 0 : maxBudget.includes(item._id) });
    });
    //dropdown region data
    var _2 = regionApiSlice_1.useGetRegionsQuery({}), regions = _2.data, isRegionLoading = _2.isLoading;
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
        sub_region: filterData === null || filterData === void 0 ? void 0 : filterData.sub_region,
        project_names_localities_subRegions: filterData === null || filterData === void 0 ? void 0 : filterData.project_names_localities_subRegions,
        searchQuery: filterData === null || filterData === void 0 ? void 0 : filterData.searchQuery,
        availability: filterData === null || filterData === void 0 ? void 0 : filterData.availability,
        project_type: filterData === null || filterData === void 0 ? void 0 : filterData.project_type,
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
    return (react_1["default"].createElement(react_1["default"].Fragment, null,
        isDesktop && (react_1["default"].createElement("div", { className: "mb-4 block" },
            react_1["default"].createElement("div", { className: "flex flex-wrap items-center justify-between" },
                react_1["default"].createElement("h3", { className: "text-xl font-semibold text-[#6D6D6D]" }, "Select to explore"),
                react_1["default"].createElement("div", { className: "flex flex-wrap rounded-full border p-1 shadow-md" },
                    react_1["default"].createElement(button_1.Button, { variant: "ghost", asChild: true, className: (buttonActive === "sale"
                            ? "cursor-no-drop hover:bg-[#000000] hover:text-[#fff] hover:shadow-md"
                            : "hover:bg-[#FAFAF9] hover:text-[#000] hover:shadow-md") + " rounded-full" },
                        react_1["default"].createElement(link_1["default"], { href: "/find-property/sale", className: "" + (buttonActive === "sale"
                                ? "bg-[#000000] text-[#fff] hover:shadow-md"
                                : "text-muted-foreground") }, "Sale Properties")),
                    react_1["default"].createElement(button_1.Button, { variant: "ghost", asChild: true, className: (buttonActive === "rent"
                            ? "cursor-no-drop hover:bg-[#000000] hover:text-[#fff] hover:shadow-md"
                            : "hover:bg-[#FAFAF9] hover:text-[#000] hover:shadow-md") + " rounded-full" },
                        react_1["default"].createElement(link_1["default"], { href: "/find-property/rent", className: "" + (buttonActive === "rent"
                                ? "bg-[#000000] text-[#fff] hover:shadow-md"
                                : "text-muted-foreground") }, "Rental Properties")),
                    react_1["default"].createElement(button_1.Button, { variant: "ghost", asChild: true, className: (buttonActive === "buildings"
                            ? "cursor-no-drop hover:bg-[#000000] hover:text-[#fff] hover:shadow-md"
                            : "hover:bg-[#FAFAF9] hover:text-[#000] hover:shadow-md") + " rounded-full" },
                        react_1["default"].createElement(link_1["default"], { href: "/find-property/buildings", className: "" + (buttonActive === "buildings"
                                ? "bg-[#000000] text-[#fff] hover:shadow-md"
                                : "text-muted-foreground") }, "Projects")),
                    react_1["default"].createElement(button_1.Button, { variant: "ghost", asChild: true, className: (buttonActive === "locality"
                            ? "cursor-no-drop hover:bg-[#000000] hover:text-[#fff] hover:shadow-md"
                            : "hover:bg-[#FAFAF9] hover:text-[#000] hover:shadow-md") + " rounded-full" },
                        react_1["default"].createElement(link_1["default"], { href: "/find-property/locality", className: "" + (buttonActive === "locality"
                                ? "bg-[#000000] text-[#fff] hover:shadow-md"
                                : "text-muted-foreground") }, "Localities")))))),
        !isDesktop && (react_1["default"].createElement(react_1["default"].Fragment, null,
            react_1["default"].createElement("div", { className: "mb-4 grid grid-cols-4 rounded-full border p-1 shadow-md" },
                react_1["default"].createElement(button_1.Button, { variant: "ghost", asChild: true, className: (buttonActive === "sale"
                        ? "cursor-no-drop hover:bg-[#000000] hover:text-[#fff] hover:shadow-md"
                        : "hover:bg-[#FAFAF9] hover:text-[#000] hover:shadow-md") + " rounded-full" },
                    react_1["default"].createElement(link_1["default"], { href: "/find-property/sale", className: "" + (buttonActive === "sale"
                            ? "bg-[#000000] text-[#fff] hover:shadow-md"
                            : "text-muted-foreground") }, "Sale")),
                react_1["default"].createElement(button_1.Button, { variant: "ghost", asChild: true, className: (buttonActive === "rent"
                        ? "cursor-no-drop hover:bg-[#000000] hover:text-[#fff] hover:shadow-md"
                        : "hover:bg-[#FAFAF9] hover:text-[#000] hover:shadow-md") + " rounded-full" },
                    react_1["default"].createElement(link_1["default"], { href: "/find-property/rent", className: "" + (buttonActive === "rent"
                            ? "bg-[#000000] text-[#fff] hover:shadow-md"
                            : "text-muted-foreground") }, "Rental")),
                react_1["default"].createElement(button_1.Button, { variant: "ghost", asChild: true, className: (buttonActive === "buildings"
                        ? "cursor-no-drop hover:bg-[#000000] hover:text-[#fff] hover:shadow-md"
                        : "hover:bg-[#FAFAF9] hover:text-[#000] hover:shadow-md") + " rounded-full" },
                    react_1["default"].createElement(link_1["default"], { href: "/find-property/buildings", className: "" + (buttonActive === "buildings"
                            ? "bg-[#000000] text-[#fff] hover:shadow-md"
                            : "text-muted-foreground") }, "Projects")),
                react_1["default"].createElement(button_1.Button, { variant: "ghost", asChild: true, className: (buttonActive === "locality"
                        ? "cursor-no-drop hover:bg-[#000000] hover:text-[#fff] hover:shadow-md"
                        : "hover:bg-[#FAFAF9] hover:text-[#000] hover:shadow-md") + " rounded-full" },
                    react_1["default"].createElement(link_1["default"], { href: "/find-property/locality", className: "" + (buttonActive === "locality"
                            ? "bg-[#000000] text-[#fff] hover:shadow-md"
                            : "text-muted-foreground") }, "Localities"))))),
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
                    react_1["default"].createElement(FormElements_1.FormSearch, { searchParams: searchParams, keywords: projects, inputValue: inputValue, setInputValue: setInputValue, isLoading: loadingData, onValueChange: function (value) {
                            handleFilter("searchQuery", value);
                        }, className: "border-r border-none border-[#EAEAEA] shadow-none outline-none focus-within:outline-none focus-visible:ring-0" }),
                    react_1["default"].createElement(separator_1.Separator, { orientation: "vertical", className: "h-12" }),
                    (buttonActive === "rent" || buttonActive === "sale") && (react_1["default"].createElement(react_1["default"].Fragment, null,
                        react_1["default"].createElement(popover_1.Popover, null,
                            react_1["default"].createElement(popover_1.PopoverTrigger, { asChild: true },
                                react_1["default"].createElement(button_1.Button, { variant: "outline", className: "flex h-12 w-[40rem] items-center justify-between rounded-none  border-none shadow-none hover:rounded-full hover:bg-[#FAFAF9] hover:shadow-md " + (availabilities && availabilities.length > 0
                                        ? availabilities.filter(function (item) { return item.checked; })
                                            .length > 0
                                            ? "rounded-full bg-[#FAFAF9] shadow-md"
                                            : ""
                                        : "") }, availabilities && availabilities.length > 0 ? (react_1["default"].createElement("span", { className: "truncate" },
                                    ((_e = availabilities.find(function (item) { return item.checked; })) === null || _e === void 0 ? void 0 : _e.name) || "Availability",
                                    " ",
                                    availabilities.filter(function (item) { return item.checked; })
                                        .length > 1
                                        ? "(+" + (availabilities.filter(function (item) { return item.checked; }).length - 1) + ")"
                                        : "")) : ("Availability"))),
                            react_1["default"].createElement(popover_1.PopoverContent, { align: "start", className: "-ml-1 w-[calc(100%+80px)] p-0" },
                                react_1["default"].createElement(scroll_area_1.ScrollArea, { className: "no-scrollbar max-h-48 overflow-y-auto" },
                                    react_1["default"].createElement("div", { className: "grid gap-4" },
                                        react_1["default"].createElement("div", { className: "grid gap-2 pt-4" },
                                            react_1["default"].createElement(FormElements_1.FormCheckbox, { options: availabilities, 
                                                // label="Availability"
                                                name: "availability", checkboxType: "checkbox", checkboxStyle: "stacked", onValueChange: function (value) {
                                                    handleFilter("availability", value);
                                                } })))))),
                        react_1["default"].createElement(separator_1.Separator, { orientation: "vertical", className: "h-12" }),
                        react_1["default"].createElement(popover_1.Popover, null,
                            react_1["default"].createElement(popover_1.PopoverTrigger, { asChild: true },
                                react_1["default"].createElement(button_1.Button, { variant: "outline", className: "flex h-12 w-[40rem] items-center justify-between rounded-none  border-none shadow-none hover:rounded-full hover:bg-[#FAFAF9] hover:shadow-md " + (bedrooms && bedrooms.length > 0
                                        ? bedrooms.filter(function (item) { return item.checked; }).length > 0
                                            ? "rounded-full bg-[#FAFAF9] shadow-md"
                                            : ""
                                        : "") }, bedrooms && bedrooms.length > 0 ? (react_1["default"].createElement("span", { className: "truncate" },
                                    ((_f = bedrooms.find(function (item) { return item.checked; })) === null || _f === void 0 ? void 0 : _f.name) || "BHK",
                                    " ",
                                    bedrooms.filter(function (item) { return item.checked; }).length > 1
                                        ? "(+" + (bedrooms.filter(function (item) { return item.checked; }).length - 1) + ")"
                                        : "")) : ("BHK"))),
                            react_1["default"].createElement(popover_1.PopoverContent, { align: "start", className: "-ml-1 w-[calc(100%+80px)] p-0" },
                                react_1["default"].createElement(scroll_area_1.ScrollArea, { className: "no-scrollbar max-h-48 overflow-y-auto" },
                                    react_1["default"].createElement("div", { className: "grid gap-4" },
                                        react_1["default"].createElement("div", { className: "grid gap-2 pt-4" },
                                            react_1["default"].createElement(FormElements_1.FormCheckbox, { options: bedrooms, 
                                                // label="BHK"
                                                name: "bhk", checkboxType: "checkbox", checkboxStyle: "stacked", onValueChange: function (value) {
                                                    handleFilter("bhk", value);
                                                } })))))),
                        react_1["default"].createElement(separator_1.Separator, { orientation: "vertical", className: "h-12" }),
                        react_1["default"].createElement(popover_1.Popover, { open: popoverBudget, onOpenChange: function () { return setPopoverBudget(!popoverBudget); } },
                            react_1["default"].createElement(popover_1.PopoverTrigger, { asChild: true },
                                react_1["default"].createElement(button_1.Button, { variant: "outline", className: "flex h-12 w-[40rem] items-center justify-between rounded-none  border-none shadow-none hover:rounded-full hover:bg-[#FAFAF9] hover:shadow-md " + (budget ? "rounded-full bg-[#FAFAF9] shadow-md" : "") },
                                    react_1["default"].createElement("span", { className: "truncate" }, budget ? budget : "Budget"))),
                            react_1["default"].createElement(popover_1.PopoverContent, { align: "start", className: "-ml-1 w-[calc(100%+40px)] p-0" },
                                react_1["default"].createElement("div", { className: "grid gap-4" },
                                    react_1["default"].createElement("div", { className: "grid gap-2 px-4" },
                                        react_1["default"].createElement("div", { className: "mt-4 flex justify-between" },
                                            react_1["default"].createElement(input_1.Input, { ref: refMinBudget, placeholder: "Min.", value: minState.value, onChange: function (e) {
                                                    setMinState({
                                                        show: true,
                                                        value: e.target.value
                                                    });
                                                }, onFocus: function () {
                                                    return setMinState({
                                                        show: true,
                                                        value: minState.value
                                                    });
                                                }, onBlur: function () {
                                                    return setTimeout(function () {
                                                        return setMinState({
                                                            show: false,
                                                            value: minState.value
                                                        });
                                                    }, 200);
                                                }, className: "col-span-1 w-32" }),
                                            react_1["default"].createElement(input_1.Input, { ref: refMaxBudget, placeholder: "Max.", value: maxState.value, onChange: function (e) {
                                                    setMaxState({
                                                        show: true,
                                                        value: e.target.value
                                                    });
                                                }, onFocus: function () {
                                                    return setMaxState({
                                                        show: true,
                                                        value: maxState.value
                                                    });
                                                }, onBlur: function () {
                                                    return setTimeout(function () {
                                                        return setMaxState({
                                                            show: false,
                                                            value: maxState.value
                                                        });
                                                    }, 200);
                                                }, className: "col-span-1 w-32" })),
                                        react_1["default"].createElement(scroll_area_1.ScrollArea, { className: "no-scrollbar max-h-48 overflow-y-auto" },
                                            react_1["default"].createElement("div", { className: "grid grid-cols-2 gap-2" },
                                                react_1["default"].createElement("ul", { className: utils_1.cn("visible opacity-100", !minState.show && "invisible opacity-0") },
                                                    react_1["default"].createElement(react_1["default"].Fragment, null,
                                                        react_1["default"].createElement("li", { role: "button", className: "w-full cursor-pointer border-b border-[#EAEAEA] p-2", onClick: function () {
                                                                setMinState({ show: false, value: "" });
                                                                handleFilter("minBudget", []);
                                                            } }, "Min"),
                                                        minPrices.map(function (item, index) { return (react_1["default"].createElement("li", { key: index, role: "button", className: utils_1.cn("flex w-full cursor-pointer items-center justify-between border-b border-[#EAEAEA] p-2"), onClick: function () {
                                                                var _a;
                                                                setMinState({
                                                                    show: false,
                                                                    value: item === null || item === void 0 ? void 0 : item._id
                                                                });
                                                                handleFilter("minBudget", item === null || item === void 0 ? void 0 : item._id);
                                                                (_a = refMaxBudget.current) === null || _a === void 0 ? void 0 : _a.focus();
                                                            } },
                                                            "\u20B9 ", item === null || item === void 0 ? void 0 :
                                                            item.name,
                                                            (item === null || item === void 0 ? void 0 : item.checked) && (react_1["default"].createElement(Icon_1.Icon, { name: "LuCheck", className: "ml-2" })))); }))),
                                                react_1["default"].createElement("ul", { className: utils_1.cn("visible opacity-100", !maxState.show && "invisible opacity-0") },
                                                    react_1["default"].createElement(react_1["default"].Fragment, null,
                                                        react_1["default"].createElement("li", { className: "cursor-pointer border-b border-[#EAEAEA] p-2", onClick: function () {
                                                                var _a;
                                                                setMaxState({ show: false, value: "" });
                                                                handleFilter("maxBudget", []);
                                                                (_a = refMinBudget.current) === null || _a === void 0 ? void 0 : _a.focus();
                                                                setPopoverBudget(false);
                                                            } }, "Max"),
                                                        maxPrices.map(function (item, index) {
                                                            var minValue = budgetMin ? +budgetMin : 0;
                                                            return (react_1["default"].createElement(react_1["default"].Fragment, { key: index }, minValue < +item._id ? (react_1["default"].createElement("li", { key: index, role: "button", className: "flex w-full cursor-pointer items-center justify-between border-b border-[#EAEAEA] p-2", onClick: function () {
                                                                    var _a;
                                                                    setMaxState({
                                                                        show: false,
                                                                        value: item === null || item === void 0 ? void 0 : item._id
                                                                    });
                                                                    handleFilter("maxBudget", item === null || item === void 0 ? void 0 : item._id);
                                                                    (_a = refMinBudget.current) === null || _a === void 0 ? void 0 : _a.focus();
                                                                    setPopoverBudget(false);
                                                                } },
                                                                "\u20B9 ", item === null || item === void 0 ? void 0 :
                                                                item.name,
                                                                (item === null || item === void 0 ? void 0 : item.checked) && (react_1["default"].createElement(Icon_1.Icon, { name: "LuCheck", className: "ml-2" })))) : (react_1["default"].createElement("li", { key: index, role: "button", className: "pointer-events-none w-full cursor-none border-b border-[#EAEAEA] p-2 text-muted-foreground" },
                                                                "\u20B9 ", item === null || item === void 0 ? void 0 :
                                                                item.name))));
                                                        }))))))))))),
                    buttonActive === "buildings" && (react_1["default"].createElement(react_1["default"].Fragment, null,
                        react_1["default"].createElement(popover_1.Popover, { open: openRegion, onOpenChange: setOpenRegion },
                            react_1["default"].createElement(popover_1.PopoverTrigger, { asChild: true },
                                react_1["default"].createElement(button_1.Button, { type: "button", variant: "outline", role: "combobox", "aria-expanded": openRegion, className: "flex h-12 w-[40rem] items-center justify-between rounded-none  border-none shadow-none hover:rounded-full hover:bg-[#FAFAF9] hover:shadow-md" },
                                    isRegionLoading
                                        ? "Loading.."
                                        : region
                                            ? sortRegions && ((_g = sortRegions === null || sortRegions === void 0 ? void 0 : sortRegions.find(function (reg) { return (reg === null || reg === void 0 ? void 0 : reg._id) === regiondata; })) === null || _g === void 0 ? void 0 : _g.name)
                                            : "Region...",
                                    react_1["default"].createElement("div", { className: "flex items-center" },
                                        regiondata && (react_1["default"].createElement(button_1.Button, { variant: "ghost", size: "icon", className: "hover:bg-transparent", onClick: function () {
                                                setRegionData("");
                                                handleRemoveFilter(region[0], "region");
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
                                react_1["default"].createElement(button_1.Button, { type: "button", variant: "outline", role: "combobox", className: "flex h-12 w-[40rem] items-center justify-between rounded-none  border-none shadow-none hover:rounded-full hover:bg-[#FAFAF9] hover:shadow-md" },
                                    subRegion
                                        ? (_h = sortSubRegions === null || sortSubRegions === void 0 ? void 0 : sortSubRegions.find(function (reg) { return (reg === null || reg === void 0 ? void 0 : reg._id) === subRegion; })) === null || _h === void 0 ? void 0 : _h.name : "Sub-region...",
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
                                react_1["default"].createElement(button_1.Button, { type: "button", variant: "outline", role: "combobox", className: "flex h-12 w-[40rem] items-center justify-between rounded-none  border-none shadow-none hover:rounded-full hover:bg-[#FAFAF9] hover:shadow-md" },
                                    localition
                                        ? sortLocalities && ((_k = (_j = sortLocalities === null || sortLocalities === void 0 ? void 0 : sortLocalities.find(function (reg) {
                                            var _a;
                                            return ((_a = reg === null || reg === void 0 ? void 0 : reg.general_information) === null || _a === void 0 ? void 0 : _a.locality_name) ===
                                                localition;
                                        })) === null || _j === void 0 ? void 0 : _j.general_information) === null || _k === void 0 ? void 0 : _k.locality_name)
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
                                        }))))))))),
                    buttonActive === "locality" && (react_1["default"].createElement(react_1["default"].Fragment, null,
                        react_1["default"].createElement(popover_1.Popover, { open: openRegion, onOpenChange: setOpenRegion },
                            react_1["default"].createElement(popover_1.PopoverTrigger, { asChild: true },
                                react_1["default"].createElement("div", null,
                                    react_1["default"].createElement(button_1.Button, { type: "button", variant: "outline", role: "combobox", "aria-expanded": openRegion, className: "flex h-12 w-[40rem] items-center justify-between rounded-none  border-none shadow-none hover:rounded-full hover:bg-[#FAFAF9] hover:shadow-md" },
                                        isRegionLoading
                                            ? "Loading.."
                                            : regiondata
                                                ? sortRegions && ((_l = sortRegions === null || sortRegions === void 0 ? void 0 : sortRegions.find(function (reg) { return (reg === null || reg === void 0 ? void 0 : reg._id) === regiondata; })) === null || _l === void 0 ? void 0 : _l.name)
                                                : "Region...",
                                        react_1["default"].createElement("div", { className: "flex items-center" },
                                            regiondata && (react_1["default"].createElement(button_1.Button, { variant: "ghost", size: "icon", className: "hover:bg-transparent", onClick: function () {
                                                    setRegionData("");
                                                    handleRemoveFilter(regiondata, "region");
                                                } },
                                                react_1["default"].createElement(Icon_1.Icon, { name: "LuX", className: "ml-2 h-4 w-4 shrink-0 opacity-50 hover:opacity-100" }))),
                                            react_1["default"].createElement(Icon_1.Icon, { name: "LuChevronsUpDown", className: "ml-2 h-4 w-4 shrink-0 opacity-50" }))))),
                            react_1["default"].createElement(popover_1.PopoverContent, { className: "w-[245px] p-0" },
                                react_1["default"].createElement(command_1.Command, null,
                                    react_1["default"].createElement(command_1.CommandInput, { placeholder: "Search region..." }),
                                    react_1["default"].createElement(command_1.CommandEmpty, null, "No region found."),
                                    react_1["default"].createElement(command_1.CommandGroup, null,
                                        react_1["default"].createElement(scroll_area_1.ScrollArea, { className: "h-36" }, sortRegions && (sortRegions === null || sortRegions === void 0 ? void 0 : sortRegions.map(function (reg, index) { return (react_1["default"].createElement(command_1.CommandItem, { key: index, value: reg && (reg === null || reg === void 0 ? void 0 : reg.name), onSelect: function () {
                                                setRegionData(reg && (reg === null || reg === void 0 ? void 0 : reg._id));
                                                handleFilter("region", reg === null || reg === void 0 ? void 0 : reg._id);
                                                setOpenRegion(false);
                                            } },
                                            react_1["default"].createElement(Icon_1.Icon, { name: "LuCheck", className: utils_1.cn("mr-2 h-4 w-4", regiondata === (reg === null || reg === void 0 ? void 0 : reg._id)
                                                    ? "opacity-100"
                                                    : "opacity-0") }),
                                            reg && (reg === null || reg === void 0 ? void 0 : reg.name))); }))))))),
                        react_1["default"].createElement(separator_1.Separator, { orientation: "vertical", className: "h-12" }),
                        react_1["default"].createElement(popover_1.Popover, { open: openSubRegion, onOpenChange: setOpenSubRegion },
                            react_1["default"].createElement(popover_1.PopoverTrigger, { asChild: true },
                                react_1["default"].createElement(button_1.Button, { type: "button", variant: "outline", role: "combobox", className: "flex h-12 w-[40rem] items-center justify-between rounded-none  border-none shadow-none hover:rounded-full hover:bg-[#FAFAF9] hover:shadow-md" },
                                    subRegion
                                        ? (_m = sortSubRegions === null || sortSubRegions === void 0 ? void 0 : sortSubRegions.find(function (reg) { return (reg === null || reg === void 0 ? void 0 : reg._id) === subRegion; })) === null || _m === void 0 ? void 0 : _m.name : "Sub-region...",
                                    react_1["default"].createElement("div", { className: "flex items-center" },
                                        subRegion && (react_1["default"].createElement(button_1.Button, { variant: "ghost", size: "icon", className: "hover:bg-transparent", onClick: function () {
                                                setSubRegion("");
                                                handleRemoveFilter(subRegion, "sub_region");
                                            } },
                                            react_1["default"].createElement(Icon_1.Icon, { name: "LuX", className: "ml-2 h-4 w-4 shrink-0 opacity-50 hover:opacity-100" }))),
                                        react_1["default"].createElement(Icon_1.Icon, { name: "LuChevronsUpDown", className: "ml-2 h-4 w-4 shrink-0 opacity-50" })))),
                            react_1["default"].createElement(popover_1.PopoverContent, { className: "w-[245px] p-0" },
                                react_1["default"].createElement(command_1.Command, null,
                                    react_1["default"].createElement(command_1.CommandInput, { placeholder: "Search sub region..." }),
                                    react_1["default"].createElement(command_1.CommandEmpty, null, "No sub region found."),
                                    react_1["default"].createElement(command_1.CommandGroup, null,
                                        react_1["default"].createElement(scroll_area_1.ScrollArea, { className: "h-36" }, sortSubRegions && (sortSubRegions === null || sortSubRegions === void 0 ? void 0 : sortSubRegions.map(function (reg) { return (react_1["default"].createElement(command_1.CommandItem, { key: reg === null || reg === void 0 ? void 0 : reg._id, value: reg === null || reg === void 0 ? void 0 : reg.name, onSelect: function (currentValue) {
                                                setSubRegion(reg === null || reg === void 0 ? void 0 : reg._id);
                                                handleFilter("sub_region", reg === null || reg === void 0 ? void 0 : reg._id);
                                                setOpenSubRegion(false);
                                            } },
                                            react_1["default"].createElement(Icon_1.Icon, { name: "LuCheck", className: utils_1.cn("mr-2 h-4 w-4", subRegion === (reg === null || reg === void 0 ? void 0 : reg._id)
                                                    ? "opacity-100"
                                                    : "opacity-0") }), reg === null || reg === void 0 ? void 0 :
                                            reg.name)); }))))))))),
                    react_1["default"].createElement("div", null,
                        react_1["default"].createElement(button_1.Button, { type: "submit", variant: "default", className: "flex h-12 w-[59px] rounded-full" },
                            react_1["default"].createElement(Icon_1.Icon, { name: "LuSearch", className: "h-4 w-4 stroke-[#fff]" })))),
                (buttonActive === "rent" || buttonActive === "sale") && (react_1["default"].createElement("div", { className: "flex" },
                    react_1["default"].createElement(button_1.Button, { variant: "outline", className: "flex h-12 w-[59px] rounded-full px-4", asChild: true },
                        react_1["default"].createElement(link_1["default"], { href: "" + exports.getModalUrl(params, buttonActive), className: "flex items-center gap-x-2 text-sm" },
                            react_1["default"].createElement(Icon_1.Icon, { name: "FaSlidersH", className: "h-4 w-4 stroke-[#000000]" })))))))),
        !isDesktop && (react_1["default"].createElement("div", { className: "flex justify-between gap-2" },
            react_1["default"].createElement(SheetFilter_1["default"], { content: function () { return (react_1["default"].createElement(react_1["default"].Fragment, null,
                    react_1["default"].createElement(FilterListAll_1.FiltertListAll, { active: buttonActive }))); } },
                react_1["default"].createElement("div", { className: "flex-1" },
                    react_1["default"].createElement("div", { className: "flex items-center rounded-md border border-input focus-within:outline-none focus-within:ring-1 focus-within:ring-ring" },
                        react_1["default"].createElement(button_1.Button, { type: "button", variant: "ghost", className: "hover:bg-transparent hover:text-secondary-foreground focus:outline-none focus:ring-0 focus:ring-ring disabled:pointer-events-none disabled:opacity-50" },
                            react_1["default"].createElement(Icon_1.Icon, { name: "LuSearch" })),
                        react_1["default"].createElement(input_1.Input, { type: "text", placeholder: "Search for location or building", className: "h-10 w-full rounded-none border-none bg-secondary bg-white p-2 px-3 py-2 text-xs  font-normal  text-[#6D6D6D] outline-none placeholder:text-muted-foreground focus-visible:ring-0 disabled:cursor-not-allowed disabled:opacity-50 lg:text-sm" })))),
            react_1["default"].createElement(SheetFilter_1["default"], { content: function () { return (react_1["default"].createElement(react_1["default"].Fragment, null,
                    react_1["default"].createElement(FilterListAll_1.FiltertListAll, { active: buttonActive }))); } },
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
                    buttonActive === "buildings" &&
                        region &&
                        (region === null || region === void 0 ? void 0 : region.length) > 0 &&
                        region.map(function (item, index) { return (react_1["default"].createElement(exports.FilterBadge, { key: index, name: item, _id: item, handleRemoveFilter: function () { return handleRemoveFilter(item, "region"); }, filterKey: "region" })); }),
                    buttonActive === "buildings" &&
                        sub_region &&
                        (sub_region === null || sub_region === void 0 ? void 0 : sub_region.length) > 0 &&
                        sub_region.map(function (item, index) { return (react_1["default"].createElement(exports.FilterBadge, { key: index, name: item, _id: item, handleRemoveFilter: function () {
                                return handleRemoveFilter(item, "sub_region");
                            }, filterKey: "sub_region" })); }),
                    buttonActive === "locality" &&
                        regionAvaialble.map(function (item) { return (react_1["default"].createElement(react_1["default"].Fragment, { key: item._id }, item.checked && (react_1["default"].createElement(exports.FilterBadge, __assign({ key: item._id, handleRemoveFilter: function () {
                                return handleRemoveFilter(item._id, "region");
                            } }, item))))); }),
                    buttonActive === "locality" && (subRegionAvaialble === null || subRegionAvaialble === void 0 ? void 0 : subRegionAvaialble.map(function (item) { return (react_1["default"].createElement(react_1["default"].Fragment, { key: item._id }, item.checked && (react_1["default"].createElement(exports.FilterBadge, __assign({ key: item._id, handleRemoveFilter: function () {
                            return handleRemoveFilter(item._id, "sub_region");
                        } }, item))))); })),
                    locality &&
                        (locality === null || locality === void 0 ? void 0 : locality.length) > 0 &&
                        locality.map(function (item, index) { return (react_1["default"].createElement(exports.FilterBadge, { key: index, name: item, _id: item, handleRemoveFilter: function () {
                                return handleRemoveFilter(item, "locality");
                            }, filterKey: "locality" })); }),
                    availabilities.map(function (item) { return (react_1["default"].createElement(react_1["default"].Fragment, { key: item._id }, item.checked && (react_1["default"].createElement(exports.FilterBadge, __assign({ key: item._id, handleRemoveFilter: function () {
                            return handleRemoveFilter(item._id, "availability");
                        } }, item))))); }),
                    bedrooms.map(function (item) { return (react_1["default"].createElement(react_1["default"].Fragment, { key: item._id }, item.checked && (react_1["default"].createElement(exports.FilterBadge, __assign({ key: item._id, handleRemoveFilter: function () {
                            return handleRemoveFilter(item._id, "bhk");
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
                    furnishings.map(function (item) { return (react_1["default"].createElement(react_1["default"].Fragment, { key: item._id }, item.checked && (react_1["default"].createElement(exports.FilterBadge, __assign({ key: item._id, handleRemoveFilter: function () {
                            return handleRemoveFilter(item._id, "furnishing");
                        } }, item))))); }),
                    buildingTypes.map(function (item) { return (react_1["default"].createElement(react_1["default"].Fragment, { key: item._id }, item.checked && (react_1["default"].createElement(exports.FilterBadge, __assign({ key: item._id, handleRemoveFilter: function () {
                            return handleRemoveFilter(item._id, "building_type");
                        } }, item))))); }),
                    bathrooms.map(function (item) { return (react_1["default"].createElement(react_1["default"].Fragment, { key: item._id }, item.checked && (react_1["default"].createElement(exports.FilterBadge, __assign({ label: "Bathrooms", key: item._id, handleRemoveFilter: function () {
                            return handleRemoveFilter(item._id, "no_of_bathrooms");
                        } }, item))))); }),
                    balconies.map(function (item) { return (react_1["default"].createElement(react_1["default"].Fragment, { key: item._id }, item.checked && (react_1["default"].createElement(exports.FilterBadge, __assign({ label: "Balconies", key: item._id, handleRemoveFilter: function () {
                            return handleRemoveFilter(item._id, "no_of_balconies");
                        } }, item))))); }),
                    parkings.map(function (item) { return (react_1["default"].createElement(react_1["default"].Fragment, { key: item._id }, item.checked && (react_1["default"].createElement(exports.FilterBadge, __assign({ label: "Parkings", key: item._id, handleRemoveFilter: function () {
                            return handleRemoveFilter(item._id, "no_of_parkings");
                        } }, item))))); }),
                    listingWith.map(function (item) { return (react_1["default"].createElement(react_1["default"].Fragment, { key: item._id }, item.checked && (react_1["default"].createElement(exports.FilterBadge, __assign({ key: item._id, handleRemoveFilter: function () {
                            return handleRemoveFilter(item._id, "listing_with");
                        } }, item))))); }),
                    buildingAge.map(function (item) { return (react_1["default"].createElement(react_1["default"].Fragment, { key: item._id }, item.checked && (react_1["default"].createElement(exports.FilterBadge, __assign({ key: item._id, handleRemoveFilter: function () {
                            return handleRemoveFilter(item._id, "building_age");
                        } }, item))))); }),
                    floorRange.map(function (item) { return (react_1["default"].createElement(react_1["default"].Fragment, { key: item._id }, item.checked && (react_1["default"].createElement(exports.FilterBadge, __assign({ key: item._id, handleRemoveFilter: function () {
                            return handleRemoveFilter(item._id, "floor_range");
                        } }, item))))); }),
                    timeOnRezide.map(function (item) { return (react_1["default"].createElement(react_1["default"].Fragment, { key: item._id }, item.checked && (react_1["default"].createElement(exports.FilterBadge, __assign({ key: item._id, handleRemoveFilter: function () {
                            return handleRemoveFilter(item._id, "time_on_rezide");
                        } }, item))))); }),
                    prefferedApartment.map(function (item) { return (react_1["default"].createElement(react_1["default"].Fragment, { key: item._id }, item.checked && (react_1["default"].createElement(exports.FilterBadge, __assign({ label: "Apartment", key: item._id, handleRemoveFilter: function () {
                            return handleRemoveFilter(item._id, "preffered_apartment");
                        } }, item))))); }),
                    exitDirection.map(function (item) { return (react_1["default"].createElement(react_1["default"].Fragment, { key: item._id }, item.checked && (react_1["default"].createElement(exports.FilterBadge, __assign({ key: item._id, handleRemoveFilter: function () {
                            return handleRemoveFilter(item._id, "exit_direction");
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
exports["default"] = SearchBar;
exports.FilterBadge = function (_a) {
    var label = _a.label, name = _a.name, _id = _a._id, handleRemoveFilter = _a.handleRemoveFilter, filterKey = _a.filterKey;
    return (react_1["default"].createElement(badge_1.Badge, { variant: "outline", className: "cursor-pointer rounded-full" }, (label ? label : "") + " " + name,
        react_1["default"].createElement("span", { role: "button", onClick: function () { return handleRemoveFilter(_id, filterKey); }, className: "ml-2" },
            react_1["default"].createElement(Icon_1.Icon, { name: "LuX" }))));
};
