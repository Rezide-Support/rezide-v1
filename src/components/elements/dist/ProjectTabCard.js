"use strict";
exports.__esModule = true;
var react_1 = require("react");
var card_1 = require("../ui/card");
var scroll_area_1 = require("../ui/scroll-area");
var image_1 = require("next/image");
var utils_1 = require("@/lib/utils");
var projectApiSlice_1 = require("@/lib/slice/api/projectApiSlice");
var Icon_1 = require("./Icon");
var ProjectTabCard = function (_a) {
  var _b,
    _c,
    _d,
    _e,
    _f,
    _g,
    _h,
    _j,
    _k,
    _l,
    _m,
    _o,
    _p,
    _q,
    _r,
    _s,
    _t,
    _u,
    _v,
    _w,
    _x,
    _y,
    _z,
    _0,
    _1,
    _2,
    _3,
    _4,
    _5,
    _6,
    _7,
    _8,
    _9,
    _10,
    _11,
    _12,
    _13,
    _14,
    _15,
    _16,
    _17,
    _18,
    _19,
    _20,
    _21,
    _22;
  var className = _a.className,
    data = _a.data;
  var projectID = (
    (_c =
      (_b =
        data === null || data === void 0 ? void 0 : data.listing_details) ===
        null || _b === void 0
        ? void 0
        : _b.project) === null || _c === void 0
      ? void 0
      : _c._id
  )
    ? (_e =
        (_d =
          data === null || data === void 0 ? void 0 : data.listing_details) ===
          null || _d === void 0
          ? void 0
          : _d.project) === null || _e === void 0
      ? void 0
      : _e._id
    : null;
  var dataFilter = {
    projectIds: [projectID],
  };
  var projectData = projectApiSlice_1.useGetProjectsByIDQuery(dataFilter).data;
  var dataProject =
    projectData &&
    (projectData === null || projectData === void 0
      ? void 0
      : projectData.data.length) > 0
      ? projectData === null || projectData === void 0
        ? void 0
        : projectData.data
      : "";
  return react_1["default"].createElement(
    react_1["default"].Fragment,
    null,
    react_1["default"].createElement(
      card_1.Card,
      {
        className: utils_1.cn(
          "mt-3 rounded-xl bg-[#FAFAF9] shadow-md before:blur-3xl lg:h-[666px] lg:rounded-md lg:border lg:border-[#BDBDBD] lg:shadow-none",
          className
        ),
      },
      react_1["default"].createElement(
        scroll_area_1.ScrollArea,
        { className: "h-full" },
        react_1["default"].createElement(
          "div",
          { className: "grid gap-8 p-5" },
          react_1["default"].createElement(
            "div",
            {
              className:
                "grid h-full grid-cols-1 items-center gap-4 bg-[#fff] lg:grid-cols-2",
            },
            react_1["default"].createElement(
              "div",
              { className: "grid h-full" },
              (
                (_j =
                  (_h =
                    (_g =
                      (_f =
                        data === null || data === void 0
                          ? void 0
                          : data.listing_details) === null || _f === void 0
                        ? void 0
                        : _f.project) === null || _g === void 0
                      ? void 0
                      : _g.media) === null || _h === void 0
                    ? void 0
                    : _h.images[0]) === null || _j === void 0
                  ? void 0
                  : _j.url
              )
                ? react_1["default"].createElement(image_1["default"], {
                    src:
                      "https://api.rezide.in/v1/admin/file/upload/" +
                      ((_o =
                        (_m =
                          (_l =
                            (_k =
                              data === null || data === void 0
                                ? void 0
                                : data.listing_details) === null ||
                            _k === void 0
                              ? void 0
                              : _k.project) === null || _l === void 0
                            ? void 0
                            : _l.media) === null || _m === void 0
                          ? void 0
                          : _m.images[0]) === null || _o === void 0
                        ? void 0
                        : _o.url),
                    width: 352,
                    height: 352,
                    alt: "",
                    priority: true,
                    className: "h-[200px] w-full object-cover lg:h-[350px]",
                  })
                : react_1["default"].createElement(image_1["default"], {
                    src: "/assets/image/empty.gif",
                    width: 352,
                    height: 352,
                    alt: "",
                    priority: true,
                    className: "h-[200px] w-full object-cover lg:h-[350px]",
                  })
            ),
            react_1["default"].createElement(
              "div",
              { className: "p-3 lg:p-0" },
              react_1["default"].createElement(
                "h3",
                {
                  className:
                    "mb-5 text-sm font-semibold uppercase text-[#242424]",
                },
                data &&
                  ((_r =
                    (_q =
                      (_p = data.listing_details) === null || _p === void 0
                        ? void 0
                        : _p.project) === null || _q === void 0
                      ? void 0
                      : _q.general_information) === null || _r === void 0
                    ? void 0
                    : _r.project_name),
                " ",
                "- Key Features"
              ),
              react_1["default"].createElement(
                scroll_area_1.ScrollArea,
                { className: "h-full lg:h-[280px]" },
                react_1["default"].createElement(
                  "ul",
                  { className: "list-none space-y-2.5 pr-5" },
                  ((_u =
                    (_t =
                      (_s =
                        data === null || data === void 0
                          ? void 0
                          : data.listing_details) === null || _s === void 0
                        ? void 0
                        : _s.project) === null || _t === void 0
                      ? void 0
                      : _t.project_description) === null || _u === void 0
                    ? void 0
                    : _u.highlights) &&
                    ((_x =
                      (_w =
                        (_v =
                          data === null || data === void 0
                            ? void 0
                            : data.listing_details) === null || _v === void 0
                          ? void 0
                          : _v.project) === null || _w === void 0
                        ? void 0
                        : _w.project_description) === null || _x === void 0
                      ? void 0
                      : _x.highlights) &&
                    ((_1 =
                      (_0 =
                        (_z =
                          (_y =
                            data === null || data === void 0
                              ? void 0
                              : data.listing_details) === null || _y === void 0
                            ? void 0
                            : _y.project) === null || _z === void 0
                          ? void 0
                          : _z.project_description) === null || _0 === void 0
                        ? void 0
                        : _0.highlights) === null || _1 === void 0
                      ? void 0
                      : _1.length) > 0 &&
                    ((_5 =
                      (_4 =
                        (_3 =
                          (_2 =
                            data === null || data === void 0
                              ? void 0
                              : data.listing_details) === null || _2 === void 0
                            ? void 0
                            : _2.project) === null || _3 === void 0
                          ? void 0
                          : _3.project_description) === null || _4 === void 0
                        ? void 0
                        : _4.highlights) === null || _5 === void 0
                      ? void 0
                      : _5.map(function (item, index) {
                          return react_1["default"].createElement(
                            "li",
                            {
                              key: index,
                              className:
                                "flex items-start gap-2 text-sm font-normal text-[#242424]",
                            },
                            react_1["default"].createElement(Icon_1.Icon, {
                              name: "LuMinus",
                              className: "h-4 w-4",
                            }),
                            react_1["default"].createElement("span", null, item)
                          );
                        }))
                )
              )
            )
          ),
          react_1["default"].createElement(
            "p",
            { className: "text-xs font-normal text-[#6D6D6D] md:text-sm" },
            ((_8 =
              (_7 =
                (_6 =
                  data === null || data === void 0
                    ? void 0
                    : data.listing_details) === null || _6 === void 0
                  ? void 0
                  : _6.project) === null || _7 === void 0
                ? void 0
                : _7.project_description) === null || _8 === void 0
              ? void 0
              : _8.description) &&
              ((_11 =
                (_10 =
                  (_9 =
                    data === null || data === void 0
                      ? void 0
                      : data.listing_details) === null || _9 === void 0
                    ? void 0
                    : _9.project) === null || _10 === void 0
                  ? void 0
                  : _10.project_description) === null || _11 === void 0
                ? void 0
                : _11.description)
          ),
          react_1["default"].createElement(
            "div",
            { className: "grid grid-cols-2 gap-5 lg:grid-cols-3 lg:gap-10" },
            react_1["default"].createElement(
              "div",
              { className: "border-b border-[#BDBDBD]" },
              react_1["default"].createElement(
                "h3",
                {
                  className:
                    "mb-2 text-xs font-semibold uppercase text-[#6D6D6D] lg:text-sm",
                },
                "No. of towers"
              ),
              react_1["default"].createElement(
                "p",
                { className: "text-sm font-normal text-[#242424]" },
                dataProject &&
                  dataProject[0] &&
                  ((_12 = dataProject[0]) === null || _12 === void 0
                    ? void 0
                    : _12.towerCount)
                  ? (_13 = dataProject[0]) === null || _13 === void 0
                    ? void 0
                    : _13.towerCount
                  : "NA"
              )
            ),
            react_1["default"].createElement(
              "div",
              { className: "border-b border-[#BDBDBD]" },
              react_1["default"].createElement(
                "h3",
                {
                  className:
                    "mb-2 text-xs font-semibold uppercase text-[#6D6D6D] lg:text-sm",
                },
                "Total units"
              ),
              react_1["default"].createElement(
                "p",
                { className: "text-sm font-normal text-[#242424]" },
                dataProject &&
                  dataProject[0] &&
                  ((_14 = dataProject[0]) === null || _14 === void 0
                    ? void 0
                    : _14.no_units)
                  ? (_15 = dataProject[0]) === null || _15 === void 0
                    ? void 0
                    : _15.no_units
                  : "NA"
              )
            ),
            react_1["default"].createElement(
              "div",
              { className: "border-b border-[#BDBDBD]" },
              react_1["default"].createElement(
                "h3",
                {
                  className:
                    "mb-2 text-xs font-semibold uppercase text-[#6D6D6D] lg:text-sm",
                },
                "Total area"
              ),
              react_1["default"].createElement(
                "p",
                { className: "text-sm font-normal text-[#242424]" },
                dataProject &&
                  dataProject[0] &&
                  ((_17 =
                    (_16 = dataProject[0]) === null || _16 === void 0
                      ? void 0
                      : _16.general_information) === null || _17 === void 0
                    ? void 0
                    : _17.acres)
                  ? ((_19 =
                      (_18 = dataProject[0]) === null || _18 === void 0
                        ? void 0
                        : _18.general_information) === null || _19 === void 0
                      ? void 0
                      : _19.acres) +
                      " " +
                      (((_22 =
                        (_21 =
                          (_20 = dataProject[0]) === null || _20 === void 0
                            ? void 0
                            : _20.general_information) === null ||
                        _21 === void 0
                          ? void 0
                          : _21.plot_area) === null || _22 === void 0
                        ? void 0
                        : _22.name) || "")
                  : "NA"
              )
            )
          )
        )
      )
    )
  );
};
exports["default"] = ProjectTabCard;
