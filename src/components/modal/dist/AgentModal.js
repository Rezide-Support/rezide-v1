"use client";
"use strict";
exports.__esModule = true;
exports.AgentModal = exports.truncateString = void 0;
var react_1 = require("react");
var button_1 = require("@/components/ui/button");
var dialog_1 = require("@/components/ui/dialog");
var separator_1 = require("../ui/separator");
var scroll_area_1 = require("../ui/scroll-area");
var link_1 = require("next/link");
var card_1 = require("../ui/card");
var avatar_1 = require("../ui/avatar");
var Data_1 = require("@/data/Data");
var Icon_1 = require("../elements/Icon");
var SectionTitle_1 = require("../elements/SectionTitle");
var CarouselListingAgent_1 = require("../carousels/CarouselListingAgent");
var listingApiSlice_1 = require("@/lib/slice/api/listingApiSlice");
var image_1 = require("next/image");
function truncateString(str, maxLength) {
    if (str.length <= maxLength) {
        return str;
    }
    else {
        return str.slice(0, maxLength) + "...";
    }
}
exports.truncateString = truncateString;
function AgentModal(_a) {
    var _b, _c, _d, _e, _f, _g, _h, _j, _k, _l, _m, _o, _p, _q, _r, _s, _t, _u, _v, _w, _x, _y, _z, _0, _1, _2, _3, _4, _5, _6, _7;
    var brokers = _a.brokers, children = _a.children;
    var data = listingApiSlice_1.useGetBrokerQuery(brokers).data;
    var broker_id = data && (data === null || data === void 0 ? void 0 : data.manager) ? (_b = data === null || data === void 0 ? void 0 : data.manager) === null || _b === void 0 ? void 0 : _b._id : (_c = data === null || data === void 0 ? void 0 : data.agent) === null || _c === void 0 ? void 0 : _c._id;
    var salutation = data && (data === null || data === void 0 ? void 0 : data.manager)
        ? (_e = (_d = data === null || data === void 0 ? void 0 : data.manager) === null || _d === void 0 ? void 0 : _d.salutation) === null || _e === void 0 ? void 0 : _e.label : (_g = (_f = data === null || data === void 0 ? void 0 : data.agent) === null || _f === void 0 ? void 0 : _f.salutation) === null || _g === void 0 ? void 0 : _g.label;
    var fname = data && (data === null || data === void 0 ? void 0 : data.manager) ? (_h = data === null || data === void 0 ? void 0 : data.manager) === null || _h === void 0 ? void 0 : _h.fname : (_j = data === null || data === void 0 ? void 0 : data.agent) === null || _j === void 0 ? void 0 : _j.fname;
    var lname = data && (data === null || data === void 0 ? void 0 : data.manager) ? (_k = data === null || data === void 0 ? void 0 : data.manager) === null || _k === void 0 ? void 0 : _k.lname : (_l = data === null || data === void 0 ? void 0 : data.agent) === null || _l === void 0 ? void 0 : _l.lname;
    var logo = data && (data === null || data === void 0 ? void 0 : data.manager) ? (_m = data === null || data === void 0 ? void 0 : data.manager) === null || _m === void 0 ? void 0 : _m.logo : (_o = data === null || data === void 0 ? void 0 : data.agent) === null || _o === void 0 ? void 0 : _o.logo;
    var mobile_no = data && (data === null || data === void 0 ? void 0 : data.manager) ? (_p = data === null || data === void 0 ? void 0 : data.manager) === null || _p === void 0 ? void 0 : _p.mobile_no : (_q = data === null || data === void 0 ? void 0 : data.agent) === null || _q === void 0 ? void 0 : _q.mobile_no;
    var email = data && (data === null || data === void 0 ? void 0 : data.manager) ? (_r = data === null || data === void 0 ? void 0 : data.manager) === null || _r === void 0 ? void 0 : _r.email : (_s = data === null || data === void 0 ? void 0 : data.agent) === null || _s === void 0 ? void 0 : _s.email;
    var alt_mobile_no = data && (data === null || data === void 0 ? void 0 : data.manager)
        ? (_t = data === null || data === void 0 ? void 0 : data.manager) === null || _t === void 0 ? void 0 : _t.alt_mobile_no : (_u = data === null || data === void 0 ? void 0 : data.agent) === null || _u === void 0 ? void 0 : _u.alt_mobile_no;
    var specialization = data && (data === null || data === void 0 ? void 0 : data.manager)
        ? (_v = data === null || data === void 0 ? void 0 : data.manager) === null || _v === void 0 ? void 0 : _v.specialization : (_w = data === null || data === void 0 ? void 0 : data.agent) === null || _w === void 0 ? void 0 : _w.specialization;
    var projects = data && (data === null || data === void 0 ? void 0 : data.manager) ? (_x = data === null || data === void 0 ? void 0 : data.manager) === null || _x === void 0 ? void 0 : _x.projects : (_y = data === null || data === void 0 ? void 0 : data.agent) === null || _y === void 0 ? void 0 : _y.projects;
    var localities = data && (data === null || data === void 0 ? void 0 : data.manager) ? (_z = data === null || data === void 0 ? void 0 : data.manager) === null || _z === void 0 ? void 0 : _z.localities : (_0 = data === null || data === void 0 ? void 0 : data.agent) === null || _0 === void 0 ? void 0 : _0.localities;
    var firmName = data && (data === null || data === void 0 ? void 0 : data.general_information)
        ? (_1 = data === null || data === void 0 ? void 0 : data.general_information) === null || _1 === void 0 ? void 0 : _1.firm_name : "";
    var operating_since = data && ((_3 = (_2 = data === null || data === void 0 ? void 0 : data.general_information) === null || _2 === void 0 ? void 0 : _2.operating_since) === null || _3 === void 0 ? void 0 : _3.value)
        ? (_5 = (_4 = data === null || data === void 0 ? void 0 : data.general_information) === null || _4 === void 0 ? void 0 : _4.operating_since) === null || _5 === void 0 ? void 0 : _5.value : "NA";
    var language = data && (data === null || data === void 0 ? void 0 : data.manager) ? (_6 = data === null || data === void 0 ? void 0 : data.manager) === null || _6 === void 0 ? void 0 : _6.language : (_7 = data === null || data === void 0 ? void 0 : data.agent) === null || _7 === void 0 ? void 0 : _7.language;
    return (react_1["default"].createElement(dialog_1.Dialog, null,
        react_1["default"].createElement(dialog_1.DialogTrigger, { asChild: true }, children),
        react_1["default"].createElement(dialog_1.DialogContent, { className: "h-[600px] bg-[#F3F0F0] sm:max-w-[400px] md:h-auto" },
            react_1["default"].createElement(scroll_area_1.ScrollArea, { className: "h-[600px] " },
                react_1["default"].createElement("div", { className: "mt-4 grid" },
                    react_1["default"].createElement(card_1.Card, { className: "w-[350px] bg-white p-3 shadow-md" },
                        react_1["default"].createElement("div", { className: "flex items-center justify-between gap-x-4" },
                            react_1["default"].createElement("div", { className: "grid items-center justify-center" },
                                react_1["default"].createElement("div", { className: "text-center" },
                                    react_1["default"].createElement(avatar_1.Avatar, { className: "m-auto h-24 w-24" }, logo ? (react_1["default"].createElement(image_1["default"], { src: "https://api.rezide.in/v1/admin/file/upload/" + (data && logo), alt: fname + " " + lname, fill: true, priority: true, crossOrigin: "anonymous", className: "aspect-square h-full w-full object-cover" })) : (react_1["default"].createElement(avatar_1.AvatarFallback, null, data && (fname === null || fname === void 0 ? void 0 : fname.charAt(0)) + (lname === null || lname === void 0 ? void 0 : lname.charAt(0))))))),
                            react_1["default"].createElement("div", { className: "flex-1" },
                                react_1["default"].createElement("div", { className: "w-full" },
                                    react_1["default"].createElement("span", { className: "m-auto w-full cursor-pointer text-center font-semibold text-primary" },
                                        react_1["default"].createElement(link_1["default"], { href: "/brokers/" + firmName + "/" + broker_id, target: "_blank", className: "text-blue-400" }, truncateString(fname + " " + lname, 15))),
                                    react_1["default"].createElement("br", null),
                                    react_1["default"].createElement("span", { className: "m-auto w-full cursor-pointer text-center text-sm capitalize" }, data && (data === null || data === void 0 ? void 0 : data.role)),
                                    react_1["default"].createElement(separator_1.Separator, { className: "my-2" }),
                                    react_1["default"].createElement("div", { className: "flex items-center space-x-2" },
                                        react_1["default"].createElement(button_1.Button, { size: "icon" },
                                            react_1["default"].createElement(Icon_1.Icon, { name: "LuLinkedin", className: "stroke-[#fff]" })),
                                        react_1["default"].createElement(button_1.Button, { size: "icon" },
                                            react_1["default"].createElement(Icon_1.Icon, { name: "LuFacebook", className: "stroke-[#fff]" })),
                                        react_1["default"].createElement(button_1.Button, { size: "icon" },
                                            react_1["default"].createElement(Icon_1.Icon, { name: "LuInstagram", className: "stroke-[#fff]" }))))))),
                    react_1["default"].createElement("div", null,
                        react_1["default"].createElement("div", { className: "mt-5" },
                            react_1["default"].createElement("h3", { className: "truncate font-semibold" }, "Working since"),
                            react_1["default"].createElement("p", { className: "mt-2 text-sm font-medium text-muted-foreground " }, operating_since)),
                        react_1["default"].createElement("div", { className: "mt-5" },
                            react_1["default"].createElement("h3", { className: "truncate font-semibold" }, "Spoken Languages"),
                            react_1["default"].createElement("p", { className: "mt-2 text-sm font-medium text-muted-foreground" }, language && language.length > 0
                                ? language === null || language === void 0 ? void 0 : language.map(function (item) {
                                    return react_1["default"].createElement("span", { key: item === null || item === void 0 ? void 0 : item.value }, item === null || item === void 0 ? void 0 :
                                        item.label,
                                        ", ");
                                }) : "NA"))),
                    react_1["default"].createElement(separator_1.Separator, { className: "my-4" }),
                    react_1["default"].createElement(SectionTitle_1["default"], { title: (data && fname) + " Listings", className: "mb-2 lg:text-base xl:text-xl" }),
                    react_1["default"].createElement(CarouselListingAgent_1.CarouselListingAgent, { data: Data_1.rents, brokers: data }))))));
}
exports.AgentModal = AgentModal;
