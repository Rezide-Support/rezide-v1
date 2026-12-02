"use client";
"use strict";
exports.__esModule = true;
var react_1 = require("react");
var button_1 = require("@/components/ui/button");
var SheetMenu_1 = require("@/components/elements/SheetMenu");
var scroll_area_1 = require("@/components/ui/scroll-area");
var hooks_1 = require("@/lib/hooks");
var navigation_1 = require("next/navigation");
var SheetProjectFilter = function (_a) {
    var active = _a.active, children = _a.children, content = _a.content;
    var _b = react_1["default"].useState(false), isSheetOpen = _b[0], setIsSheetOpen = _b[1];
    var filterData = hooks_1.useAppSelector(function (state) { return state.filterData; });
    var filterTab = hooks_1.useAppSelector(function (state) { return state.filterTab; });
    //router
    var replace = navigation_1.useRouter().replace;
    var push = navigation_1.useRouter().push;
    var FilterDataURL = {
        region: filterData === null || filterData === void 0 ? void 0 : filterData.region,
        sub_region: filterData === null || filterData === void 0 ? void 0 : filterData.sub_region,
        locality: filterData === null || filterData === void 0 ? void 0 : filterData.locality,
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
    var activeTab = (filterTab === null || filterTab === void 0 ? void 0 : filterTab.activeTab) ? filterTab === null || filterTab === void 0 ? void 0 : filterTab.activeTab : active;
    var normalizeString = function (str) {
        return str.toLowerCase().replace(/\s+/g, "-");
    };
    var tabURL = activeTab ? normalizeString(activeTab) : null;
    var URL = tabURL === 'new-launch' ? 'newly-launched' : tabURL;
    var handleButtonClick = function () {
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
        push("/projects/" + URL + "?" + (searchParams === null || searchParams === void 0 ? void 0 : searchParams.toString()));
        setIsSheetOpen(!isSheetOpen);
    };
    return (react_1["default"].createElement(SheetMenu_1.SheetMenu, { isSheetOpen: isSheetOpen, setIsSheetOpen: setIsSheetOpen, title: "Filter", mainClassName: "p-0 w-full", HeaderClassName: "fixed top-0 z-10 w-full border-b border-[#D4D4D4] bg-[#fff] p-4", contentClassName: "w-full h-full p-2", FooterClassName: "fixed bottom-0 z-10 w-full border-t border-[#D4D4D4] bg-[#fff] p-4", content: function () { return (react_1["default"].createElement(react_1["default"].Fragment, null,
            react_1["default"].createElement(scroll_area_1.ScrollArea, { className: "h-full" }, content()))); }, footer: function () { return (react_1["default"].createElement("div", { className: "flex items-center justify-between gap-4" },
            react_1["default"].createElement(button_1.Button, { type: "reset", variant: "outline", className: "w-full text-xs uppercase" }, "RESET"),
            react_1["default"].createElement(button_1.Button, { onClick: function () { return handleButtonClick(); }, className: "w-full text-xs uppercase" },
                "APPLY (",
                filterData && (filterData === null || filterData === void 0 ? void 0 : filterData.total_result)
                    ? filterData === null || filterData === void 0 ? void 0 : filterData.total_result : 0,
                ")"))); } }, children));
};
exports["default"] = SheetProjectFilter;
