"use strict";
exports.__esModule = true;
var react_1 = require("react");
var link_1 = require("next/link");
var scroll_area_1 = require("@/components/ui/scroll-area");
var card_1 = require("@/components/ui/card");
var accordion_1 = require("@/components/ui/accordion");
var SectionTitle_1 = require("@/components/elements/SectionTitle");
var TabElement_1 = require("@/components/elements/TabElement");
var utils_1 = require("@/lib/utils");
var LocalityCard = function (_a) {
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
    _w;
  var data = _a.data,
    className = _a.className;
  var latitude = "";
  var longitude = "";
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
                "grid grid-cols-1 items-center bg-[#fff] lg:grid-cols-2",
            },
            react_1["default"].createElement("iframe", {
              src:
                "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3772.593215979618!2d" +
                ((_e =
                  (_d =
                    (_c =
                      (_b =
                        data === null || data === void 0
                          ? void 0
                          : data.listing_details) === null || _b === void 0
                        ? void 0
                        : _b.project) === null || _c === void 0
                      ? void 0
                      : _c.locality_and_address) === null || _d === void 0
                    ? void 0
                    : _d.coordinates) === null || _e === void 0
                  ? void 0
                  : _e.latitude) +
                "!3d" +
                ((_j =
                  (_h =
                    (_g =
                      (_f =
                        data === null || data === void 0
                          ? void 0
                          : data.listing_details) === null || _f === void 0
                        ? void 0
                        : _f.project) === null || _g === void 0
                      ? void 0
                      : _g.locality_and_address) === null || _h === void 0
                    ? void 0
                    : _h.coordinates) === null || _j === void 0
                  ? void 0
                  : _j.longitude) +
                "!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0xf99676ebe1a8e230!2zMTjCsDU5JzM2LjgiTiA3MsKwNTAnNTUuNiJF!5e0!3m2!1sen!2sin!4v1662449296947!5m2!1sen!2sin",
              width: "100%",
              height: "215px",
              style: { border: "0" },
              loading: "lazy",
              allowFullScreen: true,
              className: " rounded-xl",
            }),
            react_1["default"].createElement(
              "div",
              { className: "py-10 md:py-0" },
              react_1["default"].createElement(
                "h3",
                {
                  className:
                    "px-10 text-center text-sm font-semibold text-[#242424] md:px-14 md:text-xl",
                },
                "Click here to know more about",
                react_1["default"].createElement(
                  link_1["default"],
                  {
                    href:
                      "/find-property/locality?searchQuery=" +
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
                            : _l.locality_and_address) === null || _m === void 0
                          ? void 0
                          : _m.address) === null || _o === void 0
                        ? void 0
                        : _o.locality),
                    className: "ml-1 text-[#0803FF]",
                    target: "_blank",
                  },
                  (
                    (_s =
                      (_r =
                        (_q =
                          (_p =
                            data === null || data === void 0
                              ? void 0
                              : data.listing_details) === null || _p === void 0
                            ? void 0
                            : _p.project) === null || _q === void 0
                          ? void 0
                          : _q.locality_and_address) === null || _r === void 0
                        ? void 0
                        : _r.address) === null || _s === void 0
                      ? void 0
                      : _s.locality
                  )
                    ? (_w =
                        (_v =
                          (_u =
                            (_t =
                              data === null || data === void 0
                                ? void 0
                                : data.listing_details) === null ||
                            _t === void 0
                              ? void 0
                              : _t.project) === null || _u === void 0
                            ? void 0
                            : _u.locality_and_address) === null || _v === void 0
                          ? void 0
                          : _v.address) === null || _w === void 0
                      ? void 0
                      : _w.locality
                    : ""
                )
              )
            )
          ),
          react_1["default"].createElement(
            "div",
            { className: "" },
            react_1["default"].createElement(SectionTitle_1["default"], {
              title: "Connectivity & Landmarks",
              className:
                "mb-10 text-sm uppercase text-[#242424] lg:text-center",
            }),
            react_1["default"].createElement(
              "div",
              { className: "hidden lg:block" },
              react_1["default"].createElement(TabElement_1.TabElement, {
                tabList: "",
                className: "bg-transparent",
                defaultValue: "tab-schools",
                tabs: [
                  {
                    id: "Schools",
                    label: "Schools",
                    tabTrigger: {
                      className:
                        "w-1/4 border-y border-[#EAEAEA] inline-flex items-center justify-center bg-[#FAFAF9] p-2 text-sm font-semibold text-[#6D6D6D] ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 data-[state=active]:bg-[#FAFAF9] data-[state=active]:text-[#000] data-[state=active]:shadow-none md:p-4 md:text-base",
                    },
                    content: function () {
                      return react_1["default"].createElement(
                        react_1["default"].Fragment,
                        null,
                        react_1["default"].createElement(
                          "div",
                          { className: "my-10 grid grid-cols-3 gap-10" },
                          react_1["default"].createElement(
                            "div",
                            { className: "border-b border-[#EAEAEA]" },
                            react_1["default"].createElement(
                              "h3",
                              {
                                className:
                                  "mb-2 text-sm font-semibold text-[#6D6D6D]",
                              },
                              "The Modern English School"
                            ),
                            react_1["default"].createElement(
                              "p",
                              {
                                className: "text-sm font-normal text-[#242424]",
                              },
                              "1 kms"
                            )
                          ),
                          react_1["default"].createElement(
                            "div",
                            { className: "border-b border-[#EAEAEA]" },
                            react_1["default"].createElement(
                              "h3",
                              {
                                className:
                                  "mb-2 text-sm font-semibold text-[#6D6D6D]",
                              },
                              "The Modern English School"
                            ),
                            react_1["default"].createElement(
                              "p",
                              {
                                className: "text-sm font-normal text-[#242424]",
                              },
                              "1 kms"
                            )
                          ),
                          react_1["default"].createElement(
                            "div",
                            { className: "border-b border-[#EAEAEA]" },
                            react_1["default"].createElement(
                              "h3",
                              {
                                className:
                                  "mb-2 text-xs font-semibold text-[#6D6D6D]",
                              },
                              "The Modern English School"
                            ),
                            react_1["default"].createElement(
                              "p",
                              {
                                className: "text-sm font-normal text-[#242424]",
                              },
                              "1 kms"
                            )
                          ),
                          react_1["default"].createElement(
                            "div",
                            { className: "border-b border-[#EAEAEA]" },
                            react_1["default"].createElement(
                              "h3",
                              {
                                className:
                                  "mb-2 text-sm font-semibold text-[#6D6D6D]",
                              },
                              "The Modern English School"
                            ),
                            react_1["default"].createElement(
                              "p",
                              {
                                className: "text-sm font-normal text-[#242424]",
                              },
                              "1 kms"
                            )
                          )
                        )
                      );
                    },
                  },
                  {
                    id: "Railway Stations",
                    label: "Railway Stations",
                    tabTrigger: {
                      className:
                        "w-1/4 border-y border-[#EAEAEA] inline-flex items-center justify-center bg-[#FAFAF9] p-2 text-sm font-semibold text-[#6D6D6D] ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 data-[state=active]:bg-[#FAFAF9] data-[state=active]:text-[#000] data-[state=active]:shadow-none md:p-4 md:text-base",
                    },
                    content: function () {
                      return react_1["default"].createElement(
                        react_1["default"].Fragment,
                        null,
                        react_1["default"].createElement(
                          "div",
                          { className: "my-10 grid grid-cols-3 gap-10" },
                          react_1["default"].createElement(
                            "div",
                            { className: "border-b border-[#EAEAEA]" },
                            react_1["default"].createElement(
                              "h3",
                              {
                                className:
                                  "mb-2 text-sm font-semibold text-[#6D6D6D]",
                              },
                              "The Modern English School"
                            ),
                            react_1["default"].createElement(
                              "p",
                              {
                                className: "text-sm font-normal text-[#242424]",
                              },
                              "1 kms"
                            )
                          ),
                          react_1["default"].createElement(
                            "div",
                            { className: "border-b border-[#EAEAEA]" },
                            react_1["default"].createElement(
                              "h3",
                              {
                                className:
                                  "mb-2 text-sm font-semibold text-[#6D6D6D]",
                              },
                              "The Modern English School"
                            ),
                            react_1["default"].createElement(
                              "p",
                              {
                                className: "text-sm font-normal text-[#242424]",
                              },
                              "1 kms"
                            )
                          ),
                          react_1["default"].createElement(
                            "div",
                            { className: "border-b border-[#EAEAEA]" },
                            react_1["default"].createElement(
                              "h3",
                              {
                                className:
                                  "mb-2 text-xs font-semibold text-[#6D6D6D]",
                              },
                              "The Modern English School"
                            ),
                            react_1["default"].createElement(
                              "p",
                              {
                                className: "text-sm font-normal text-[#242424]",
                              },
                              "1 kms"
                            )
                          ),
                          react_1["default"].createElement(
                            "div",
                            { className: "border-b border-[#EAEAEA]" },
                            react_1["default"].createElement(
                              "h3",
                              {
                                className:
                                  "mb-2 text-sm font-semibold text-[#6D6D6D]",
                              },
                              "The Modern English School"
                            ),
                            react_1["default"].createElement(
                              "p",
                              {
                                className: "text-sm font-normal text-[#242424]",
                              },
                              "1 kms"
                            )
                          )
                        )
                      );
                    },
                  },
                  {
                    id: "Metro stations",
                    label: "Metro stations",
                    tabTrigger: {
                      className:
                        "border-y border-[#EAEAEA] w-1/4 inline-flex items-center justify-center bg-[#FAFAF9] p-2 text-sm font-semibold text-[#6D6D6D] ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 data-[state=active]:bg-[#FAFAF9] data-[state=active]:text-[#000] data-[state=active]:shadow-none md:p-4 md:text-base",
                    },
                    content: function () {
                      return react_1["default"].createElement(
                        react_1["default"].Fragment,
                        null,
                        react_1["default"].createElement(
                          "div",
                          { className: "my-10 grid grid-cols-3 gap-10" },
                          react_1["default"].createElement(
                            "div",
                            { className: "border-b border-[#EAEAEA]" },
                            react_1["default"].createElement(
                              "h3",
                              {
                                className:
                                  "mb-2 text-sm font-semibold text-[#6D6D6D]",
                              },
                              "The Modern English School"
                            ),
                            react_1["default"].createElement(
                              "p",
                              {
                                className: "text-sm font-normal text-[#242424]",
                              },
                              "1 kms"
                            )
                          ),
                          react_1["default"].createElement(
                            "div",
                            { className: "border-b border-[#EAEAEA]" },
                            react_1["default"].createElement(
                              "h3",
                              {
                                className:
                                  "mb-2 text-sm font-semibold text-[#6D6D6D]",
                              },
                              "The Modern English School"
                            ),
                            react_1["default"].createElement(
                              "p",
                              {
                                className: "text-sm font-normal text-[#242424]",
                              },
                              "1 kms"
                            )
                          ),
                          react_1["default"].createElement(
                            "div",
                            { className: "border-b border-[#EAEAEA]" },
                            react_1["default"].createElement(
                              "h3",
                              {
                                className:
                                  "mb-2 text-xs font-semibold text-[#6D6D6D]",
                              },
                              "The Modern English School"
                            ),
                            react_1["default"].createElement(
                              "p",
                              {
                                className: "text-sm font-normal text-[#242424]",
                              },
                              "1 kms"
                            )
                          ),
                          react_1["default"].createElement(
                            "div",
                            { className: "border-b border-[#EAEAEA]" },
                            react_1["default"].createElement(
                              "h3",
                              {
                                className:
                                  "mb-2 text-sm font-semibold text-[#6D6D6D]",
                              },
                              "The Modern English School"
                            ),
                            react_1["default"].createElement(
                              "p",
                              {
                                className: "text-sm font-normal text-[#242424]",
                              },
                              "1 kms"
                            )
                          )
                        )
                      );
                    },
                  },
                  {
                    id: "Highways",
                    label: "Highways",
                    tabTrigger: {
                      className:
                        "border-y border-[#EAEAEA] w-1/4 inline-flex items-center justify-center bg-[#FAFAF9] p-2 text-sm font-semibold text-[#6D6D6D] ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 data-[state=active]:bg-[#FAFAF9] data-[state=active]:text-[#000] data-[state=active]:shadow-none md:p-4 md:text-base",
                    },
                    content: function () {
                      return react_1["default"].createElement(
                        react_1["default"].Fragment,
                        null,
                        react_1["default"].createElement(
                          "div",
                          { className: "my-10 grid grid-cols-3 gap-10" },
                          react_1["default"].createElement(
                            "div",
                            { className: "border-b border-[#EAEAEA]" },
                            react_1["default"].createElement(
                              "h3",
                              {
                                className:
                                  "mb-2 text-sm font-semibold text-[#6D6D6D]",
                              },
                              "The Modern English School"
                            ),
                            react_1["default"].createElement(
                              "p",
                              {
                                className: "text-sm font-normal text-[#242424]",
                              },
                              "1 kms"
                            )
                          ),
                          react_1["default"].createElement(
                            "div",
                            { className: "border-b border-[#EAEAEA]" },
                            react_1["default"].createElement(
                              "h3",
                              {
                                className:
                                  "mb-2 text-sm font-semibold text-[#6D6D6D]",
                              },
                              "The Modern English School"
                            ),
                            react_1["default"].createElement(
                              "p",
                              {
                                className: "text-sm font-normal text-[#242424]",
                              },
                              "1 kms"
                            )
                          ),
                          react_1["default"].createElement(
                            "div",
                            { className: "border-b border-[#EAEAEA]" },
                            react_1["default"].createElement(
                              "h3",
                              {
                                className:
                                  "mb-2 text-xs font-semibold text-[#6D6D6D]",
                              },
                              "The Modern English School"
                            ),
                            react_1["default"].createElement(
                              "p",
                              {
                                className: "text-sm font-normal text-[#242424]",
                              },
                              "1 kms"
                            )
                          ),
                          react_1["default"].createElement(
                            "div",
                            { className: "border-b border-[#EAEAEA]" },
                            react_1["default"].createElement(
                              "h3",
                              {
                                className:
                                  "mb-2 text-sm font-semibold text-[#6D6D6D]",
                              },
                              "The Modern English School"
                            ),
                            react_1["default"].createElement(
                              "p",
                              {
                                className: "text-sm font-normal text-[#242424]",
                              },
                              "1 kms"
                            )
                          )
                        )
                      );
                    },
                  },
                ],
              })
            ),
            react_1["default"].createElement(
              "div",
              { className: "block md:hidden" },
              react_1["default"].createElement(
                accordion_1.Accordion,
                { type: "single", collapsible: true, className: "w-full" },
                react_1["default"].createElement(
                  accordion_1.AccordionItem,
                  { value: "item-1", className: "mb-3" },
                  react_1["default"].createElement(
                    accordion_1.AccordionTrigger,
                    {
                      className:
                        "bg-[#F2F2F2] px-2 py-2 text-[10px] font-bold uppercase text-[#242424]",
                    },
                    "Schools"
                  ),
                  react_1["default"].createElement(
                    accordion_1.AccordionContent,
                    null,
                    react_1["default"].createElement(
                      "div",
                      { className: "my-10 grid grid-cols-2 gap-6" },
                      react_1["default"].createElement(
                        "div",
                        { className: "border-b border-[#EAEAEA]" },
                        react_1["default"].createElement(
                          "h3",
                          {
                            className:
                              "mb-2 text-xs font-semibold text-[#6D6D6D]",
                          },
                          "The Modern English School"
                        ),
                        react_1["default"].createElement(
                          "p",
                          { className: "text-sm font-normal text-[#242424]" },
                          "1 kms"
                        )
                      ),
                      react_1["default"].createElement(
                        "div",
                        { className: "border-b border-[#EAEAEA]" },
                        react_1["default"].createElement(
                          "h3",
                          {
                            className:
                              "mb-2 text-xs font-semibold text-[#6D6D6D]",
                          },
                          "The Modern English School"
                        ),
                        react_1["default"].createElement(
                          "p",
                          { className: "text-sm font-normal text-[#242424]" },
                          "1 kms"
                        )
                      ),
                      react_1["default"].createElement(
                        "div",
                        { className: "border-b border-[#EAEAEA]" },
                        react_1["default"].createElement(
                          "h3",
                          {
                            className:
                              "mb-2 text-xs font-semibold text-[#6D6D6D]",
                          },
                          "The Modern English School"
                        ),
                        react_1["default"].createElement(
                          "p",
                          { className: "text-sm font-normal text-[#242424]" },
                          "1 kms"
                        )
                      ),
                      react_1["default"].createElement(
                        "div",
                        { className: "border-b border-[#EAEAEA]" },
                        react_1["default"].createElement(
                          "h3",
                          {
                            className:
                              "mb-2 text-xs font-semibold text-[#6D6D6D]",
                          },
                          "The Modern English School"
                        ),
                        react_1["default"].createElement(
                          "p",
                          { className: "text-sm font-normal text-[#242424]" },
                          "1 kms"
                        )
                      )
                    )
                  )
                ),
                react_1["default"].createElement(
                  accordion_1.AccordionItem,
                  { value: "item-2", className: "mb-3" },
                  react_1["default"].createElement(
                    accordion_1.AccordionTrigger,
                    {
                      className:
                        "bg-[#F2F2F2] px-2 py-2 text-[10px] font-bold uppercase text-[#242424]",
                    },
                    "railway stations"
                  ),
                  react_1["default"].createElement(
                    accordion_1.AccordionContent,
                    null,
                    " ",
                    react_1["default"].createElement(
                      "div",
                      { className: "my-10 grid grid-cols-2 gap-6" },
                      react_1["default"].createElement(
                        "div",
                        { className: "border-b border-[#EAEAEA]" },
                        react_1["default"].createElement(
                          "h3",
                          {
                            className:
                              "mb-2 text-xs font-semibold text-[#6D6D6D]",
                          },
                          "The Modern English School"
                        ),
                        react_1["default"].createElement(
                          "p",
                          { className: "text-sm font-normal text-[#242424]" },
                          "1 kms"
                        )
                      ),
                      react_1["default"].createElement(
                        "div",
                        { className: "border-b border-[#EAEAEA]" },
                        react_1["default"].createElement(
                          "h3",
                          {
                            className:
                              "mb-2 text-xs font-semibold text-[#6D6D6D]",
                          },
                          "The Modern English School"
                        ),
                        react_1["default"].createElement(
                          "p",
                          { className: "text-sm font-normal text-[#242424]" },
                          "1 kms"
                        )
                      ),
                      react_1["default"].createElement(
                        "div",
                        { className: "border-b border-[#EAEAEA]" },
                        react_1["default"].createElement(
                          "h3",
                          {
                            className:
                              "mb-2 text-xs font-semibold text-[#6D6D6D]",
                          },
                          "The Modern English School"
                        ),
                        react_1["default"].createElement(
                          "p",
                          { className: "text-sm font-normal text-[#242424]" },
                          "1 kms"
                        )
                      ),
                      react_1["default"].createElement(
                        "div",
                        { className: "border-b border-[#EAEAEA]" },
                        react_1["default"].createElement(
                          "h3",
                          {
                            className:
                              "mb-2 text-xs font-semibold text-[#6D6D6D]",
                          },
                          "The Modern English School"
                        ),
                        react_1["default"].createElement(
                          "p",
                          { className: "text-sm font-normal text-[#242424]" },
                          "1 kms"
                        )
                      )
                    )
                  )
                ),
                react_1["default"].createElement(
                  accordion_1.AccordionItem,
                  { value: "item-3", className: "mb-3" },
                  react_1["default"].createElement(
                    accordion_1.AccordionTrigger,
                    {
                      className:
                        "bg-[#F2F2F2] px-2 py-2 text-[10px] font-bold uppercase text-[#242424]",
                    },
                    "metro stations"
                  ),
                  react_1["default"].createElement(
                    accordion_1.AccordionContent,
                    null,
                    " ",
                    react_1["default"].createElement(
                      "div",
                      { className: "my-10 grid grid-cols-2 gap-6" },
                      react_1["default"].createElement(
                        "div",
                        { className: "border-b border-[#EAEAEA]" },
                        react_1["default"].createElement(
                          "h3",
                          {
                            className:
                              "mb-2 text-xs font-semibold text-[#6D6D6D]",
                          },
                          "The Modern English School"
                        ),
                        react_1["default"].createElement(
                          "p",
                          { className: "text-sm font-normal text-[#242424]" },
                          "1 kms"
                        )
                      ),
                      react_1["default"].createElement(
                        "div",
                        { className: "border-b border-[#EAEAEA]" },
                        react_1["default"].createElement(
                          "h3",
                          {
                            className:
                              "mb-2 text-xs font-semibold text-[#6D6D6D]",
                          },
                          "The Modern English School"
                        ),
                        react_1["default"].createElement(
                          "p",
                          { className: "text-sm font-normal text-[#242424]" },
                          "1 kms"
                        )
                      ),
                      react_1["default"].createElement(
                        "div",
                        { className: "border-b border-[#EAEAEA]" },
                        react_1["default"].createElement(
                          "h3",
                          {
                            className:
                              "mb-2 text-xs font-semibold text-[#6D6D6D]",
                          },
                          "The Modern English School"
                        ),
                        react_1["default"].createElement(
                          "p",
                          { className: "text-sm font-normal text-[#242424]" },
                          "1 kms"
                        )
                      ),
                      react_1["default"].createElement(
                        "div",
                        { className: "border-b border-[#EAEAEA]" },
                        react_1["default"].createElement(
                          "h3",
                          {
                            className:
                              "mb-2 text-xs font-semibold text-[#6D6D6D]",
                          },
                          "The Modern English School"
                        ),
                        react_1["default"].createElement(
                          "p",
                          { className: "text-sm font-normal text-[#242424]" },
                          "1 kms"
                        )
                      )
                    )
                  )
                ),
                react_1["default"].createElement(
                  accordion_1.AccordionItem,
                  { value: "item-4", className: "mb-3" },
                  react_1["default"].createElement(
                    accordion_1.AccordionTrigger,
                    {
                      className:
                        "bg-[#F2F2F2] px-2 py-2 text-[10px] font-bold uppercase text-[#242424]",
                    },
                    "highways"
                  ),
                  react_1["default"].createElement(
                    accordion_1.AccordionContent,
                    null,
                    " ",
                    react_1["default"].createElement(
                      "div",
                      { className: "my-10 grid grid-cols-2 gap-6" },
                      react_1["default"].createElement(
                        "div",
                        { className: "border-b border-[#EAEAEA]" },
                        react_1["default"].createElement(
                          "h3",
                          {
                            className:
                              "mb-2 text-xs font-semibold text-[#6D6D6D]",
                          },
                          "The Modern English School"
                        ),
                        react_1["default"].createElement(
                          "p",
                          { className: "text-sm font-normal text-[#242424]" },
                          "1 kms"
                        )
                      ),
                      react_1["default"].createElement(
                        "div",
                        { className: "border-b border-[#EAEAEA]" },
                        react_1["default"].createElement(
                          "h3",
                          {
                            className:
                              "mb-2 text-xs font-semibold text-[#6D6D6D]",
                          },
                          "The Modern English School"
                        ),
                        react_1["default"].createElement(
                          "p",
                          { className: "text-sm font-normal text-[#242424]" },
                          "1 kms"
                        )
                      ),
                      react_1["default"].createElement(
                        "div",
                        { className: "border-b border-[#EAEAEA]" },
                        react_1["default"].createElement(
                          "h3",
                          {
                            className:
                              "mb-2 text-xs font-semibold text-[#6D6D6D]",
                          },
                          "The Modern English School"
                        ),
                        react_1["default"].createElement(
                          "p",
                          { className: "text-sm font-normal text-[#242424]" },
                          "1 kms"
                        )
                      ),
                      react_1["default"].createElement(
                        "div",
                        { className: "border-b border-[#EAEAEA]" },
                        react_1["default"].createElement(
                          "h3",
                          {
                            className:
                              "mb-2 text-xs font-semibold text-[#6D6D6D]",
                          },
                          "The Modern English School"
                        ),
                        react_1["default"].createElement(
                          "p",
                          { className: "text-sm font-normal text-[#242424]" },
                          "1 kms"
                        )
                      )
                    )
                  )
                )
              )
            )
          )
        )
      )
    )
  );
};
exports["default"] = LocalityCard;
