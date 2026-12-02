"use strict";
exports.__esModule = true;
var react_1 = require("react");
var card_1 = require("../ui/card");
var scroll_area_1 = require("../ui/scroll-area");
var utils_1 = require("@/lib/utils");
var PropertyCard = function (_a) {
    var _b, _c, _d, _e, _f, _g, _h, _j, _k, _l, _m, _o, _p, _q, _r, _s, _t, _u, _v, _w, _x, _y, _z, _0, _1, _2, _3, _4, _5, _6, _7, _8, _9, _10, _11, _12, _13, _14, _15, _16, _17, _18, _19, _20, _21, _22, _23, _24;
    var data = _a.data, className = _a.className, configuration = _a.configuration;
    var config_id = ((_c = (_b = data === null || data === void 0 ? void 0 : data.listing_details) === null || _b === void 0 ? void 0 : _b.unit_no) === null || _c === void 0 ? void 0 : _c.config_id) ? (_e = (_d = data === null || data === void 0 ? void 0 : data.listing_details) === null || _d === void 0 ? void 0 : _d.unit_no) === null || _e === void 0 ? void 0 : _e.config_id : "";
    return (react_1["default"].createElement(react_1["default"].Fragment, null,
        react_1["default"].createElement(card_1.Card, { className: utils_1.cn("mt-3 rounded-xl px-3 shadow-md before:blur-3xl lg:h-[666px] lg:rounded-md lg:border lg:border-[#BDBDBD] lg:bg-[#FAFAF9] lg:shadow-none", className) },
            react_1["default"].createElement(scroll_area_1.ScrollArea, { className: "h-full w-full" },
                react_1["default"].createElement("div", { className: "grid grid-cols-2 gap-4 p-2 lg:grid-cols-3 lg:gap-11 lg:p-10" },
                    react_1["default"].createElement("div", { className: "border-b border-[#BDBDBD]" },
                        react_1["default"].createElement("h3", { className: "mb-2 text-xs font-semibold uppercase text-[#6D6D6D]" }, "City"),
                        react_1["default"].createElement("p", { className: "text-xs font-semibold text-[#242424] lg:text-sm " }, ((_j = (_h = (_g = (_f = data === null || data === void 0 ? void 0 : data.listing_details) === null || _f === void 0 ? void 0 : _f.project) === null || _g === void 0 ? void 0 : _g.locality_and_address) === null || _h === void 0 ? void 0 : _h.address) === null || _j === void 0 ? void 0 : _j.city) && ((_o = (_m = (_l = (_k = data === null || data === void 0 ? void 0 : data.listing_details) === null || _k === void 0 ? void 0 : _k.project) === null || _l === void 0 ? void 0 : _l.locality_and_address) === null || _m === void 0 ? void 0 : _m.address) === null || _o === void 0 ? void 0 : _o.city))),
                    react_1["default"].createElement("div", { className: "border-b border-[#BDBDBD]" },
                        react_1["default"].createElement("h3", { className: "mb-2 text-xs font-semibold uppercase text-[#6D6D6D]" }, "Region"),
                        react_1["default"].createElement("p", { className: "text-xs font-semibold text-[#242424] lg:text-sm" }, ((_s = (_r = (_q = (_p = data === null || data === void 0 ? void 0 : data.listing_details) === null || _p === void 0 ? void 0 : _p.project) === null || _q === void 0 ? void 0 : _q.locality_and_address) === null || _r === void 0 ? void 0 : _r.address) === null || _s === void 0 ? void 0 : _s.region) && ((_w = (_v = (_u = (_t = data === null || data === void 0 ? void 0 : data.listing_details) === null || _t === void 0 ? void 0 : _t.project) === null || _u === void 0 ? void 0 : _u.locality_and_address) === null || _v === void 0 ? void 0 : _v.address) === null || _w === void 0 ? void 0 : _w.region))),
                    react_1["default"].createElement("div", { className: "border-b border-[#BDBDBD]" },
                        react_1["default"].createElement("h3", { className: "mb-2 text-xs font-semibold uppercase text-[#6D6D6D]" }, "Sub Region"),
                        react_1["default"].createElement("p", { className: "text-xs font-semibold text-[#242424] lg:text-sm" }, ((_0 = (_z = (_y = (_x = data === null || data === void 0 ? void 0 : data.listing_details) === null || _x === void 0 ? void 0 : _x.project) === null || _y === void 0 ? void 0 : _y.locality_and_address) === null || _z === void 0 ? void 0 : _z.address) === null || _0 === void 0 ? void 0 : _0.sub_region) && ((_4 = (_3 = (_2 = (_1 = data === null || data === void 0 ? void 0 : data.listing_details) === null || _1 === void 0 ? void 0 : _1.project) === null || _2 === void 0 ? void 0 : _2.locality_and_address) === null || _3 === void 0 ? void 0 : _3.address) === null || _4 === void 0 ? void 0 : _4.sub_region))),
                    react_1["default"].createElement("div", { className: "border-b border-[#BDBDBD]" },
                        react_1["default"].createElement("h3", { className: "mb-2 text-xs font-semibold uppercase text-[#6D6D6D]" }, "Locality"),
                        react_1["default"].createElement("p", { className: "text-xs font-semibold text-[#242424] lg:text-sm" }, ((_8 = (_7 = (_6 = (_5 = data === null || data === void 0 ? void 0 : data.listing_details) === null || _5 === void 0 ? void 0 : _5.project) === null || _6 === void 0 ? void 0 : _6.locality_and_address) === null || _7 === void 0 ? void 0 : _7.address) === null || _8 === void 0 ? void 0 : _8.locality) && ((_12 = (_11 = (_10 = (_9 = data === null || data === void 0 ? void 0 : data.listing_details) === null || _9 === void 0 ? void 0 : _9.project) === null || _10 === void 0 ? void 0 : _10.locality_and_address) === null || _11 === void 0 ? void 0 : _11.address) === null || _12 === void 0 ? void 0 : _12.locality))),
                    react_1["default"].createElement("div", { className: "border-b border-[#BDBDBD]" },
                        react_1["default"].createElement("h3", { className: "mb-2 text-xs font-semibold uppercase text-[#6D6D6D]" }, "project Type"),
                        react_1["default"].createElement("p", { className: "text-xs font-semibold text-[#242424] lg:text-sm" }, ((_13 = data === null || data === void 0 ? void 0 : data.listing_details) === null || _13 === void 0 ? void 0 : _13.project_type) && ((_14 = data === null || data === void 0 ? void 0 : data.listing_details) === null || _14 === void 0 ? void 0 : _14.project_type))),
                    react_1["default"].createElement("div", { className: "border-b border-[#BDBDBD]" },
                        react_1["default"].createElement("h3", { className: "mb-2 text-xs font-semibold uppercase text-[#6D6D6D]" }, "Unit type"),
                        react_1["default"].createElement("p", { className: "text-xs font-semibold text-[#242424] lg:text-sm" }, configuration === null || configuration === void 0 ? void 0 : configuration.config_type)),
                    react_1["default"].createElement("div", { className: "border-b border-[#BDBDBD]" },
                        react_1["default"].createElement("h3", { className: "mb-2 text-xs font-semibold uppercase text-[#6D6D6D]" }, "Vastu: Entry"),
                        react_1["default"].createElement("p", { className: "text-xs font-semibold text-[#242424] lg:text-sm" }, ((_15 = data === null || data === void 0 ? void 0 : data.listing_details) === null || _15 === void 0 ? void 0 : _15.entry_direction) && ((_16 = data === null || data === void 0 ? void 0 : data.listing_details) === null || _16 === void 0 ? void 0 : _16.entry_direction))),
                    react_1["default"].createElement("div", { className: "border-b border-[#BDBDBD]" },
                        react_1["default"].createElement("h3", { className: "mb-2 text-xs font-semibold uppercase text-[#6D6D6D]" }, "Vastu: Exit"),
                        react_1["default"].createElement("p", { className: "text-xs font-semibold text-[#242424] lg:text-sm" }, ((_17 = data === null || data === void 0 ? void 0 : data.listing_details) === null || _17 === void 0 ? void 0 : _17.exit_direction) && ((_18 = data === null || data === void 0 ? void 0 : data.listing_details) === null || _18 === void 0 ? void 0 : _18.exit_direction))),
                    react_1["default"].createElement("div", { className: "border-b border-[#BDBDBD]" },
                        react_1["default"].createElement("h3", { className: "mb-2 text-xs font-semibold uppercase text-[#6D6D6D]" }, "View"),
                        react_1["default"].createElement("p", { className: "text-xs font-semibold text-[#242424] lg:text-sm" }, ((_19 = data === null || data === void 0 ? void 0 : data.listing_details) === null || _19 === void 0 ? void 0 : _19.view) && ((_20 = data === null || data === void 0 ? void 0 : data.listing_details) === null || _20 === void 0 ? void 0 : _20.view))),
                    react_1["default"].createElement("div", { className: "border-b border-[#BDBDBD]" },
                        react_1["default"].createElement("h3", { className: "mb-2 text-xs font-semibold uppercase text-[#6D6D6D]" }, "Flooring"),
                        react_1["default"].createElement("p", { className: "text-xs font-semibold text-[#242424] lg:text-sm" }, (configuration === null || configuration === void 0 ? void 0 : configuration.flooring) ? configuration === null || configuration === void 0 ? void 0 : configuration.flooring : (_22 = (_21 = data === null || data === void 0 ? void 0 : data.listing_details) === null || _21 === void 0 ? void 0 : _21.flooring) === null || _22 === void 0 ? void 0 : _22.name)),
                    react_1["default"].createElement("div", { className: "border-b border-[#BDBDBD]" },
                        react_1["default"].createElement("h3", { className: "mb-2 text-xs font-semibold uppercase text-[#6D6D6D]" }, "BHK"),
                        react_1["default"].createElement("p", { className: "text-xs font-semibold text-[#242424] lg:text-sm" }, configuration === null || configuration === void 0 ? void 0 : configuration.bhk)),
                    react_1["default"].createElement("div", { className: "border-b border-[#BDBDBD]" },
                        react_1["default"].createElement("h3", { className: "mb-2 text-xs font-semibold uppercase text-[#6D6D6D]" }, "No. of Balconies"),
                        react_1["default"].createElement("p", { className: "text-xs font-semibold text-[#242424] lg:text-sm" }, configuration === null || configuration === void 0 ? void 0 : configuration.no_of_balconies)),
                    react_1["default"].createElement("div", { className: "border-b border-[#BDBDBD]" },
                        react_1["default"].createElement("h3", { className: "mb-2 text-xs font-semibold uppercase text-[#6D6D6D]" }, "No. of Bathrooms"),
                        react_1["default"].createElement("p", { className: "text-xs font-semibold text-[#242424] lg:text-sm" }, configuration === null || configuration === void 0 ? void 0 : configuration.no_of_bathrooms)),
                    react_1["default"].createElement("div", { className: "border-b border-[#BDBDBD]" },
                        react_1["default"].createElement("h3", { className: "mb-2 text-xs font-semibold uppercase text-[#6D6D6D]" }, "NO. of parkings"),
                        react_1["default"].createElement("p", { className: "text-xs font-semibold text-[#242424] lg:text-sm" }, (configuration === null || configuration === void 0 ? void 0 : configuration.no_of_parkings) && (configuration === null || configuration === void 0 ? void 0 : configuration.no_of_parkings))),
                    react_1["default"].createElement("div", { className: "border-b border-[#BDBDBD]" },
                        react_1["default"].createElement("h3", { className: "mb-2 text-xs font-semibold uppercase text-[#6D6D6D]" }, "No. of Lifts"),
                        react_1["default"].createElement("p", { className: "text-xs font-semibold text-[#242424] lg:text-sm" }, ((_23 = data === null || data === void 0 ? void 0 : data.listing_details) === null || _23 === void 0 ? void 0 : _23.no_of_lifts) && ((_24 = data === null || data === void 0 ? void 0 : data.listing_details) === null || _24 === void 0 ? void 0 : _24.no_of_lifts))),
                    react_1["default"].createElement("div", { className: "border-b border-[#BDBDBD]" },
                        react_1["default"].createElement("h3", { className: "mb-2 text-xs font-semibold uppercase text-[#6D6D6D]" }, "Carpet Area"),
                        react_1["default"].createElement("p", { className: "text-xs font-semibold text-[#242424] lg:text-sm" }, (configuration === null || configuration === void 0 ? void 0 : configuration.carpet_area) &&
                            (configuration === null || configuration === void 0 ? void 0 : configuration.carpet_area) !== "-"
                            ? (configuration === null || configuration === void 0 ? void 0 : configuration.carpet_area) + "  sq. ft."
                            : "-")),
                    react_1["default"].createElement("div", { className: "border-b border-[#BDBDBD]" },
                        react_1["default"].createElement("h3", { className: "mb-2 text-xs font-semibold uppercase text-[#6D6D6D]" }, "Built-up area"),
                        react_1["default"].createElement("p", { className: "text-xs font-semibold text-[#242424] lg:text-sm" }, (configuration === null || configuration === void 0 ? void 0 : configuration.built_up_area) &&
                            (configuration === null || configuration === void 0 ? void 0 : configuration.built_up_area) !== "-"
                            ? configuration.built_up_area + "  sq. ft."
                            : "-")),
                    react_1["default"].createElement("div", { className: "border-b border-[#BDBDBD]" },
                        react_1["default"].createElement("h3", { className: "mb-2 text-xs font-semibold uppercase text-[#6D6D6D]" }, "Rera area"),
                        react_1["default"].createElement("p", { className: "text-xs font-semibold text-[#242424] lg:text-sm" }, (configuration === null || configuration === void 0 ? void 0 : configuration.rera_area) && (configuration === null || configuration === void 0 ? void 0 : configuration.rera_area) !== "-"
                            ? (configuration === null || configuration === void 0 ? void 0 : configuration.rera_area) + "  sq. ft."
                            : "-")),
                    react_1["default"].createElement("div", { className: "border-b border-[#BDBDBD]" },
                        react_1["default"].createElement("h3", { className: "mb-2 text-xs font-semibold uppercase text-[#6D6D6D]" }, "Usable area"),
                        react_1["default"].createElement("p", { className: "text-xs font-semibold text-[#242424] lg:text-sm" }, (configuration === null || configuration === void 0 ? void 0 : configuration.total_usable_area) &&
                            (configuration === null || configuration === void 0 ? void 0 : configuration.total_usable_area) !== "-"
                            ? (configuration === null || configuration === void 0 ? void 0 : configuration.total_usable_area) + "  sq. ft."
                            : "-")),
                    react_1["default"].createElement("div", { className: "border-b border-[#BDBDBD]" },
                        react_1["default"].createElement("h3", { className: "mb-2 text-xs font-semibold uppercase text-[#6D6D6D]" }, "Sellable area"),
                        react_1["default"].createElement("p", { className: "text-xs font-semibold text-[#242424] lg:text-sm" }, (configuration === null || configuration === void 0 ? void 0 : configuration.total_sellable_area) &&
                            (configuration === null || configuration === void 0 ? void 0 : configuration.total_sellable_area) !== "-"
                            ? (configuration === null || configuration === void 0 ? void 0 : configuration.total_sellable_area) + "  sq. ft."
                            : "-")),
                    react_1["default"].createElement("div", { className: "border-b border-[#BDBDBD]" },
                        react_1["default"].createElement("h3", { className: "mb-2 text-xs font-semibold uppercase text-[#6D6D6D]" }, "Balcony area"),
                        react_1["default"].createElement("p", { className: "text-xs font-semibold text-[#242424] lg:text-sm" }, (configuration === null || configuration === void 0 ? void 0 : configuration.balcony_area) &&
                            (configuration === null || configuration === void 0 ? void 0 : configuration.balcony_area) !== "-"
                            ? (configuration === null || configuration === void 0 ? void 0 : configuration.balcony_area) + "  sq. ft."
                            : "-")))))));
};
exports["default"] = PropertyCard;
