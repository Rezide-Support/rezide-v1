"use strict";
exports.__esModule = true;
var react_1 = require("react");
var card_1 = require("../ui/card");
var image_1 = require("next/image");
var AmenityCard = function (_a) {
    var image = _a.image, title = _a.title;
    return (react_1["default"].createElement(card_1.Card, { className: "rounded-xl  border border-none bg-card shadow" },
        react_1["default"].createElement(card_1.CardContent, { className: "grid items-center justify-center gap-4 p-5 text-center" },
            react_1["default"].createElement(image_1["default"], { src: "" + (image ? image : "/assets/icons/1.svg"), width: 32, height: 32, alt: "", priority: true, className: "m-auto", crossOrigin: "anonymous" }),
            react_1["default"].createElement("p", { className: "text-xs lg:text-sm" }, "" + (title ? title : "CCTV")))));
};
exports["default"] = AmenityCard;
