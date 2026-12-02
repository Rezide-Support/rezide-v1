"use client";
"use strict";
exports.__esModule = true;
exports.FiltertListProjects = void 0;
var react_1 = require("react");
var tabs_1 = require("../ui/tabs");
var navigation_1 = require("next/navigation");
var filterTabSlice_1 = require("@/lib/slice/filterTabSlice");
var hooks_1 = require("@/lib/hooks");
var ProjectFilters_1 = require("@/features/filter/components/ProjectFilters");
exports.FiltertListProjects = function (_a) {
    var active = _a.active;
    var activeOption = active ? active : "all";
    var _b = react_1["default"].useState(activeOption), selectedTab = _b[0], setSelectedTab = _b[1];
    var dispatch = hooks_1.useAppDispatch();
    react_1["default"].useEffect(function () {
        var filterTabStore = {
            activeTab: selectedTab
        };
        dispatch(filterTabSlice_1.updateFilterTab(filterTabStore));
    }, [dispatch, selectedTab]);
    var onTabClick = function (tabName) {
        setSelectedTab(tabName);
    };
    var params = navigation_1.useSearchParams();
    var router = navigation_1.useRouter();
    var push = navigation_1.useRouter().push;
    var filterData = hooks_1.useAppSelector(function (state) { return state.filterData; });
    var _c = react_1["default"].useState({}), filters = _c[0], setFilters = _c[1];
    params.forEach(function (value, key) {
        var _a;
        Object.assign(filters, (_a = {},
            _a[key] = value.includes(",") ? value.split(",") : value,
            _a));
    });
    return (react_1["default"].createElement(react_1["default"].Fragment, null,
        react_1["default"].createElement(tabs_1.Tabs, { defaultValue: selectedTab, className: "mt-14 shadow-none" },
            react_1["default"].createElement(tabs_1.TabsList, { className: "grid h-10 grid-cols-4 gap-1 rounded-full border bg-transparent px-1" },
                react_1["default"].createElement(tabs_1.TabsTrigger, { value: "all", className: "text-sm hover:rounded-full hover:bg-[#eee] hover:text-[#000] hover:shadow-md data-[state=active]:rounded-full data-[state=active]:bg-black data-[state=active]:text-white data-[state=active]:shadow-md", onClick: function () { return onTabClick("all"); } }, "All"),
                react_1["default"].createElement(tabs_1.TabsTrigger, { value: "Ready to Move", className: "text-sm hover:rounded-full hover:bg-[#eee] hover:text-[#000] hover:shadow-md data-[state=active]:rounded-full data-[state=active]:bg-black data-[state=active]:text-white data-[state=active]:shadow-md", onClick: function () { return onTabClick("Ready to Move"); } }, "Ready"),
                react_1["default"].createElement(tabs_1.TabsTrigger, { value: "Under construction", className: "text-sm hover:rounded-full hover:bg-[#eee] hover:text-[#000] hover:shadow-md data-[state=active]:rounded-full data-[state=active]:bg-black data-[state=active]:text-white data-[state=active]:shadow-md", onClick: function () { return onTabClick("Under construction"); } }, "Construction"),
                react_1["default"].createElement(tabs_1.TabsTrigger, { value: "New Launch", className: "text-sm hover:rounded-full hover:bg-[#eee] hover:text-[#000] hover:shadow-md data-[state=active]:rounded-full data-[state=active]:bg-black data-[state=active]:text-white data-[state=active]:shadow-md", onClick: function () { return onTabClick("New Launch"); } }, "New")),
            react_1["default"].createElement(tabs_1.TabsContent, { value: "all" },
                react_1["default"].createElement(ProjectFilters_1["default"], { className: "mb-20 px-0", searchParams: params, buttonActive: selectedTab })),
            react_1["default"].createElement(tabs_1.TabsContent, { value: "Ready to Move" },
                react_1["default"].createElement(ProjectFilters_1["default"], { className: "mb-20 px-0", searchParams: params, buttonActive: selectedTab })),
            react_1["default"].createElement(tabs_1.TabsContent, { value: "Under construction" },
                react_1["default"].createElement(ProjectFilters_1["default"], { className: "mb-20 px-0", searchParams: params, buttonActive: selectedTab })),
            react_1["default"].createElement(tabs_1.TabsContent, { value: "New Launch" },
                react_1["default"].createElement(ProjectFilters_1["default"], { className: "mb-20 px-0", searchParams: params, buttonActive: selectedTab })))));
};
