"use client";
"use strict";
exports.__esModule = true;
exports.ProjectFilter = void 0;
var react_1 = require("react");
var FilterForm_1 = require("./components/FilterForm");
var hooks_1 = require("@/lib/hooks");
exports.ProjectFilter = function () {
    var filterData = hooks_1.useAppSelector(function (state) { return state.filterData; });
    var active = filterData === null || filterData === void 0 ? void 0 : filterData.buttonActive;
    return react_1["default"].createElement(FilterForm_1.FilterForm, { active: active });
};
