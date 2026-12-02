"use client";
"use strict";
exports.__esModule = true;
exports.FilterForm = exports.makeUrl = exports.capitalizeFirstLetter = void 0;
var react_1 = require("react");
var card_1 = require("@/components/ui/card");
var separator_1 = require("@/components/ui/separator");
var button_1 = require("@/components/ui/button");
var Rent_1 = require("./Rent");
var Sale_1 = require("./Sale");
var Building_1 = require("./Building");
var Locality_1 = require("./Locality");
var hooks_1 = require("@/lib/hooks");
var navigation_1 = require("next/navigation");
var navigation_2 = require("next/navigation");
var Project_1 = require("./Project");
function capitalizeFirstLetter(string) {
    return string[0].toUpperCase() + string.slice(1);
}
exports.capitalizeFirstLetter = capitalizeFirstLetter;
function makeUrl(item, name) {
    var urlModify = "" + name + JSON.stringify(item);
    var availabilityIndex = urlModify.indexOf(name);
    var availabilityString = urlModify.substring(availabilityIndex);
    var availabilityWithoutBrackets = availabilityString.replace(/[\[\]"]/g, "");
    return availabilityWithoutBrackets;
}
exports.makeUrl = makeUrl;
exports.FilterForm = function (_a) {
    var active = _a.active;
    var params = navigation_2.useSearchParams();
    var router = navigation_1.useRouter();
    var push = navigation_1.useRouter().push;
    var filterData = hooks_1.useAppSelector(function (state) { return state.filterData; });
    var _b = react_1["default"].useState({}), filters = _b[0], setFilters = _b[1];
    params.forEach(function (value, key) {
        var _a;
        Object.assign(filters, (_a = {},
            _a[key] = value.includes(",") ? value.split(",") : value,
            _a));
    });
    var FilterDataURL = {
        searchQuery: filterData === null || filterData === void 0 ? void 0 : filterData.searchQuery,
        availability: filterData === null || filterData === void 0 ? void 0 : filterData.availability,
        project_type: filterData === null || filterData === void 0 ? void 0 : filterData.project_type,
        project_age: filterData === null || filterData === void 0 ? void 0 : filterData.project_age,
        project_new: filterData === null || filterData === void 0 ? void 0 : filterData.project_new,
        project_uc: filterData === null || filterData === void 0 ? void 0 : filterData.project_uc,
        project_rtm: filterData === null || filterData === void 0 ? void 0 : filterData.project_rtm,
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
        exit_direction: filterData === null || filterData === void 0 ? void 0 : filterData.exit_direction,
        buttonActive: filterData === null || filterData === void 0 ? void 0 : filterData.buttonActive
    };
    var handleSubmit = function (e) {
        e.preventDefault();
        var searchParams = new URLSearchParams();
        Object.entries(FilterDataURL).forEach(function (_a) {
            var key = _a[0], value = _a[1];
            if (key === "buttonActive" || key === "project_age") {
                return; // Skip appending these key-value pairs
            }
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
    var cardTitle = "";
    var CardContents;
    if (active === "all") {
        cardTitle = "All Project Filters";
        CardContents = react_1["default"].createElement(Project_1["default"], { searchParams: filters, active: "all" });
    }
    else if (active === "Ready to Move") {
        cardTitle = "Ready to Move Project Filters";
        CardContents = react_1["default"].createElement(Project_1["default"], { searchParams: filters, active: "Ready to Move" });
    }
    else if (active === "Under construction") {
        cardTitle = "Under construction Project Filters";
        CardContents = (react_1["default"].createElement(Project_1["default"], { searchParams: filters, active: "Under construction" }));
    }
    else if (active === "New Launch") {
        cardTitle = "New Launch Project Filters";
        CardContents = react_1["default"].createElement(Project_1["default"], { searchParams: filters, active: "New Launch" });
    }
    else {
        cardTitle = "Project Filters";
    }
    return (react_1["default"].createElement(react_1["default"].Fragment, null,
        react_1["default"].createElement("form", { onSubmit: handleSubmit, className: "space-y-4" },
            react_1["default"].createElement(card_1.Card, { className: "border-0 p-0 shadow-none outline-none" },
                react_1["default"].createElement(card_1.CardHeader, { className: "p-4" },
                    react_1["default"].createElement(card_1.CardTitle, { className: "text-center text-xl" }, cardTitle)),
                react_1["default"].createElement(separator_1.Separator, { className: "my-2" }),
                react_1["default"].createElement(card_1.CardContent, { className: "p-0 pt-0" },
                    react_1["default"].createElement("div", { className: "h-[500px] overflow-y-auto overflow-x-hidden" },
                        CardContents && CardContents,
                        active === "sale" && react_1["default"].createElement(Sale_1["default"], { searchParams: filters }),
                        active === "rent" && react_1["default"].createElement(Rent_1["default"], { searchParams: filters }),
                        active === "building" && react_1["default"].createElement(Building_1["default"], { searchParams: filters }),
                        active === "locality" && react_1["default"].createElement(Locality_1["default"], { searchParams: filters }))),
                react_1["default"].createElement(separator_1.Separator, { className: "my-2" }),
                react_1["default"].createElement(card_1.CardFooter, { className: "justify-between gap-2 pt-2" },
                    react_1["default"].createElement(button_1.Button, { variant: "outline", type: "submit", className: "" }, "RESET"),
                    react_1["default"].createElement(button_1.Button, { type: "submit", className: "" },
                        "APPLY (",
                        filterData && (filterData === null || filterData === void 0 ? void 0 : filterData.total_result)
                            ? filterData === null || filterData === void 0 ? void 0 : filterData.total_result : 0,
                        ")"))))));
};
