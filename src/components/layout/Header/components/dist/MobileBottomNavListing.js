"use client";
"use strict";
exports.__esModule = true;
exports.MobileBottomNavListing = void 0;
var react_1 = require("react");
var Icon_1 = require("@/components/elements/Icon");
var utils_1 = require("@/lib/utils");
var useScrollDirection_1 = require("@/hooks/useScrollDirection");
var link_1 = require("next/link");
var DrawerMenu_1 = require("@/components/elements/DrawerMenu");
var button_1 = require("@/components/ui/button");
var CompareCard_1 = require("@/components/elements/CompareCard");
var AccountList_1 = require("@/components/elements/AccountList");
var hooks_1 = require("@/lib/hooks");
var SheetFilter_1 = require("@/components/elements/SheetFilter");
var SignInMobile_1 = require("@/features/authentication/SignInMobile");
var StickyNav_1 = require("@/components/sections/listing-option/StickyNav");
var FilterListAll_1 = require("@/components/elements/FilterListAll");
exports.MobileBottomNavListing = function () {
  var scrollDirection = useScrollDirection_1.useScrollDirection();
  var store = hooks_1.useAppStore();
  var userInfo = hooks_1.useAppSelector(function (state) {
    return state.auth;
  }).userInfo;
  var listings = hooks_1.useAppSelector(function (state) {
    var _a;
    return (_a = state.compare) === null || _a === void 0
      ? void 0
      : _a.listings;
  });
  var projects = hooks_1.useAppSelector(function (state) {
    var _a;
    return (_a = state.compare) === null || _a === void 0
      ? void 0
      : _a.projects;
  });
  var compareCount =
    (listings === null || listings === void 0 ? void 0 : listings.length) +
    (projects === null || projects === void 0 ? void 0 : projects.length);
  return react_1["default"].createElement(
    "div",
    {
      className: utils_1.cn(
        "fixed bottom-0 grid w-full translate-y-0 bg-secondary shadow-sm transition-all duration-200 ease-in-out lg:hidden"
      ),
    },
    react_1["default"].createElement(StickyNav_1["default"], null),
    react_1["default"].createElement(
      "div",
      { className: "grid w-full grid-cols-4 gap-2 px-1 py-2.5" },
      react_1["default"].createElement(
        link_1["default"],
        {
          href: "/",
          className: "flex flex-col items-center justify-center gap-y-1 px-1",
        },
        react_1["default"].createElement(Icon_1.Icon, {
          name: "LuHouse",
          className: "h-6 w-6 text-secondary-foreground",
        }),
        react_1["default"].createElement(
          "span",
          { className: "text-xs text-secondary-foreground" },
          "Home"
        )
      ),
      react_1["default"].createElement(
        SheetFilter_1["default"],
        {
          active: "rent",
          content: function () {
            return react_1["default"].createElement(
              react_1["default"].Fragment,
              null,
              react_1["default"].createElement(
                react_1.Suspense,
                null,
                react_1["default"].createElement(
                  FilterListAll_1.FiltertListAll,
                  null
                )
              )
            );
          },
        },
        react_1["default"].createElement(
          link_1["default"],
          {
            href: "#",
            className: "flex flex-col items-center justify-center gap-y-1 px-1",
          },
          react_1["default"].createElement(Icon_1.Icon, {
            name: "LuSearch",
            className: "h-6 w-6 text-secondary-foreground",
          }),
          react_1["default"].createElement(
            "span",
            { className: "text-xs text-secondary-foreground" },
            "Search"
          )
        )
      ),
      userInfo
        ? react_1["default"].createElement(
            DrawerMenu_1.DrawerMenu,
            {
              content: function () {
                return react_1["default"].createElement(
                  "div",
                  { className: "p-2" },
                  react_1["default"].createElement(CompareCard_1.CompareCard, {
                    listings: listings,
                    projects: projects,
                  })
                );
              },
              title: "Compare",
              footer: function () {
                return react_1["default"].createElement(
                  button_1.Button,
                  { asChild: true },
                  react_1["default"].createElement(
                    link_1["default"],
                    {
                      href: "/compare",
                      className: utils_1.cn(
                        "flex items-center justify-center",
                        !compareCount &&
                          "pointer-events-none cursor-not-allowed bg-primary/50"
                      ),
                      target: "_blank",
                    },
                    "Compare"
                  )
                );
              },
            },
            react_1["default"].createElement(
              link_1["default"],
              {
                href: "#",
                className:
                  "relative flex flex-col items-center justify-center gap-y-1 px-1",
              },
              react_1["default"].createElement(Icon_1.Icon, {
                name: "LuScale",
                className: "h-6 w-6 text-secondary-foreground",
              }),
              userInfo && compareCount && compareCount > 0
                ? react_1["default"].createElement(
                    "span",
                    {
                      className:
                        "absolute -top-2 right-3 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-xs text-primary-foreground",
                    },
                    compareCount
                  )
                : null,
              react_1["default"].createElement(
                "span",
                { className: "text-xs text-secondary-foreground" },
                "Compare"
              )
            )
          )
        : react_1["default"].createElement(
            DrawerMenu_1.DrawerMenu,
            {
              title: "Sign In",
              contentClassName: "max-h-[90vh]",
              content: function () {
                return react_1["default"].createElement(
                  "div",
                  { className: "mx-auto w-full max-w-md overflow-auto" },
                  react_1["default"].createElement(
                    SignInMobile_1.SignInMobile,
                    null
                  )
                );
              },
            },
            react_1["default"].createElement(
              link_1["default"],
              {
                href: "#",
                className:
                  "flex flex-col items-center justify-center gap-y-1 px-1",
              },
              react_1["default"].createElement(Icon_1.Icon, {
                name: "LuScale",
                className: "h-6 w-6 text-secondary-foreground",
              }),
              react_1["default"].createElement(
                "span",
                { className: "text-xs text-secondary-foreground" },
                "Compare"
              )
            )
          ),
      userInfo
        ? react_1["default"].createElement(
            DrawerMenu_1.DrawerMenu,
            {
              title: "Account",
              contentClassName: "max-h-[90vh]",
              content: function () {
                return react_1["default"].createElement(
                  "div",
                  { className: "mx-auto w-full max-w-md overflow-auto" },
                  react_1["default"].createElement(
                    AccountList_1.AccountList,
                    null
                  )
                );
              },
            },
            react_1["default"].createElement(
              link_1["default"],
              {
                href: "#",
                className:
                  "flex flex-col items-center justify-center gap-y-1 px-1",
              },
              react_1["default"].createElement(Icon_1.Icon, {
                name: "LuUser",
                className: "h-6 w-6 text-secondary-foreground",
              }),
              react_1["default"].createElement(
                "span",
                { className: "text-xs text-secondary-foreground" },
                "Account"
              )
            )
          )
        : react_1["default"].createElement(
            react_1["default"].Fragment,
            null,
            react_1["default"].createElement(
              DrawerMenu_1.DrawerMenu,
              {
                title: "Sign In",
                contentClassName: "max-h-[90vh]",
                content: function () {
                  return react_1["default"].createElement(
                    "div",
                    { className: "mx-auto w-full max-w-md overflow-auto" },
                    react_1["default"].createElement(
                      SignInMobile_1.SignInMobile,
                      null
                    )
                  );
                },
              },
              react_1["default"].createElement(
                link_1["default"],
                {
                  href: "#",
                  className:
                    "flex flex-col items-center justify-center gap-y-1 px-1",
                },
                react_1["default"].createElement(Icon_1.Icon, {
                  name: "LuUser",
                  className: "h-6 w-6 text-secondary-foreground",
                }),
                react_1["default"].createElement(
                  "span",
                  { className: "text-xs text-secondary-foreground" },
                  "Account"
                )
              )
            )
          )
    )
  );
};
