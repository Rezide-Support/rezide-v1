"use strict";
exports.__esModule = true;
var react_1 = require("react");
var card_1 = require("../ui/card");
var scroll_area_1 = require("../ui/scroll-area");
var image_1 = require("next/image");
var utils_1 = require("@/lib/utils");
var SectionTitle_1 = require("./SectionTitle");
var AmenitiesCard = function (_a) {
    var className = _a.className, data = _a.data;
    return (react_1["default"].createElement(react_1["default"].Fragment, null,
        react_1["default"].createElement(card_1.Card, { className: utils_1.cn("mt-3 h-auto rounded-xl bg-[#FAFAF9] shadow-md before:blur-3xl lg:h-[666px] lg:rounded-md lg:border lg:border-[#BDBDBD] lg:shadow-none", className) },
            react_1["default"].createElement(scroll_area_1.ScrollArea, { className: "lg:h-full" },
                react_1["default"].createElement("div", { className: "p-5" },
                    react_1["default"].createElement(SectionTitle_1["default"], { title: "Property amenities" }),
                    react_1["default"].createElement("div", { className: "mb-10 mt-5 grid grid-cols-2 gap-4 lg:grid-cols-4" }, (data === null || data === void 0 ? void 0 : data.apartmentAmenities) &&
                        (data === null || data === void 0 ? void 0 : data.apartmentAmenities.length) > 0 && (data === null || data === void 0 ? void 0 : data.apartmentAmenities.map(function (item, index) { return (react_1["default"].createElement("div", { className: "grid justify-center gap-4 rounded border border-[#C6C6C6] bg-[#fff] px-[15px] py-[16px]", key: index },
                        react_1["default"].createElement(image_1["default"], { src: "/assets/icons/" + item + ".svg", width: 24, height: 24, alt: "", priority: true, className: "m-auto" }),
                        react_1["default"].createElement("p", { className: "text-center text-sm font-normal text-[#6D6D6D]" }, item))); }))),
                    react_1["default"].createElement(SectionTitle_1["default"], { title: "Furnishing amenities" }),
                    react_1["default"].createElement("div", { className: "mb-10 mt-5 grid grid-cols-2 gap-4 md:grid-cols-4" }, (data === null || data === void 0 ? void 0 : data.furnishingAmenities) &&
                        (data === null || data === void 0 ? void 0 : data.furnishingAmenities.length) > 0 && (data === null || data === void 0 ? void 0 : data.furnishingAmenities.map(function (item, index) { return (react_1["default"].createElement("div", { className: "grid justify-center gap-4 rounded border border-[#C6C6C6] bg-[#fff] px-[15px] py-[16px]", key: index },
                        react_1["default"].createElement(image_1["default"], { src: "/assets/icons/" + item + ".svg", width: 24, height: 24, alt: "", priority: true, className: "m-auto" }),
                        react_1["default"].createElement("p", { className: "text-center text-sm font-normal text-[#6D6D6D]" }, item))); }))))))));
};
exports["default"] = AmenitiesCard;
