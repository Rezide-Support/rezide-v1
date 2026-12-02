"use strict";
exports.__esModule = true;
var react_1 = require("react");
var card_1 = require("../ui/card");
var scroll_area_1 = require("../ui/scroll-area");
var table_1 = require("@/components/ui/table");
var utils_1 = require("@/lib/utils");
var DimensionCard = function (_a) {
    var data = _a.data, configuration = _a.configuration, className = _a.className;
    return (react_1["default"].createElement(react_1["default"].Fragment, null,
        react_1["default"].createElement(card_1.Card, { className: utils_1.cn("mt-3 rounded-xl border-none shadow-md before:blur-3xl lg:h-[666px] lg:rounded-none lg:border lg:border-[#BDBDBD] lg:shadow-none", className) },
            react_1["default"].createElement(scroll_area_1.ScrollArea, { className: "w-auto lg:h-full lg:w-auto" },
                react_1["default"].createElement(table_1.Table, { className: "m-auto w-full border-collapse overflow-x-auto border border-[#F3F0F0] md:w-full" },
                    react_1["default"].createElement(table_1.TableHeader, null,
                        react_1["default"].createElement(table_1.TableRow, null,
                            react_1["default"].createElement(table_1.TableHead, { className: "border border-[#F3F0F0] bg-[#FAFAF9] text-xs font-semibold text-[#242424] lg:text-sm" }, "Room"),
                            react_1["default"].createElement(table_1.TableHead, { className: "border border-[#F3F0F0] bg-[#FAFAF9] text-center text-xs font-semibold text-[#242424] lg:text-sm" }, "Length (ft.)"),
                            react_1["default"].createElement(table_1.TableHead, { className: "border border-[#F3F0F0] bg-[#FAFAF9] text-center text-xs font-semibold text-[#242424] lg:text-sm" }, "Breadth (ft.)"),
                            react_1["default"].createElement(table_1.TableHead, { className: "border border-[#F3F0F0] bg-[#FAFAF9] text-center text-xs font-semibold text-[#242424] lg:text-sm" }, "Area (sq. ft.)"))),
                    react_1["default"].createElement(table_1.TableBody, null, configuration &&
                        (configuration === null || configuration === void 0 ? void 0 : configuration.layout) === "Habitable" &&
                        (configuration === null || configuration === void 0 ? void 0 : configuration.partitions.length) > 0 ? (configuration === null || configuration === void 0 ? void 0 : configuration.partitions.map(function (partition) { return (react_1["default"].createElement(table_1.TableRow, { className: "border-b border-[#F3F0F0]", key: partition === null || partition === void 0 ? void 0 : partition._id },
                        react_1["default"].createElement(table_1.TableCell, { className: "py-4 text-xs font-normal text-[#242424]" }, partition === null || partition === void 0 ? void 0 : partition.name),
                        react_1["default"].createElement(table_1.TableCell, { className: "text-center text-xs font-semibold text-[#242424]" }, (partition === null || partition === void 0 ? void 0 : partition.length) ? partition === null || partition === void 0 ? void 0 : partition.length : ""),
                        react_1["default"].createElement(table_1.TableCell, { className: "text-center text-xs font-semibold text-[#242424]" }, (partition === null || partition === void 0 ? void 0 : partition.breadth) ? partition === null || partition === void 0 ? void 0 : partition.breadth : ""),
                        react_1["default"].createElement(table_1.TableCell, { className: "text-center text-xs font-semibold text-[#242424]" }, (partition === null || partition === void 0 ? void 0 : partition.TotalArea) ? (partition === null || partition === void 0 ? void 0 : partition.TotalArea).toFixed(2)
                            : ""))); })) : (react_1["default"].createElement(table_1.TableRow, { className: "border-b border-[#F3F0F0]" },
                        react_1["default"].createElement(table_1.TableCell, { colSpan: 4, className: "py-4 text-center text-xs font-normal text-[#242424] lg:text-sm" }, "No Dimension found"))))),
                react_1["default"].createElement(scroll_area_1.ScrollBar, { orientation: "horizontal" })))));
};
exports["default"] = DimensionCard;
