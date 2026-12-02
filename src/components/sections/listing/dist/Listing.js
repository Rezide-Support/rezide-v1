"use client";
"use strict";
var __awaiter =
  (this && this.__awaiter) ||
  function (thisArg, _arguments, P, generator) {
    function adopt(value) {
      return value instanceof P
        ? value
        : new P(function (resolve) {
            resolve(value);
          });
    }
    return new (P || (P = Promise))(function (resolve, reject) {
      function fulfilled(value) {
        try {
          step(generator.next(value));
        } catch (e) {
          reject(e);
        }
      }
      function rejected(value) {
        try {
          step(generator["throw"](value));
        } catch (e) {
          reject(e);
        }
      }
      function step(result) {
        result.done
          ? resolve(result.value)
          : adopt(result.value).then(fulfilled, rejected);
      }
      step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
  };
var __generator =
  (this && this.__generator) ||
  function (thisArg, body) {
    var _ = {
        label: 0,
        sent: function () {
          if (t[0] & 1) throw t[1];
          return t[1];
        },
        trys: [],
        ops: [],
      },
      f,
      y,
      t,
      g;
    return (
      (g = { next: verb(0), throw: verb(1), return: verb(2) }),
      typeof Symbol === "function" &&
        (g[Symbol.iterator] = function () {
          return this;
        }),
      g
    );
    function verb(n) {
      return function (v) {
        return step([n, v]);
      };
    }
    function step(op) {
      if (f) throw new TypeError("Generator is already executing.");
      while (_)
        try {
          if (
            ((f = 1),
            y &&
              (t =
                op[0] & 2
                  ? y["return"]
                  : op[0]
                    ? y["throw"] || ((t = y["return"]) && t.call(y), 0)
                    : y.next) &&
              !(t = t.call(y, op[1])).done)
          )
            return t;
          if (((y = 0), t)) op = [op[0] & 2, t.value];
          switch (op[0]) {
            case 0:
            case 1:
              t = op;
              break;
            case 4:
              _.label++;
              return { value: op[1], done: false };
            case 5:
              _.label++;
              y = op[1];
              op = [0];
              continue;
            case 7:
              op = _.ops.pop();
              _.trys.pop();
              continue;
            default:
              if (
                !((t = _.trys), (t = t.length > 0 && t[t.length - 1])) &&
                (op[0] === 6 || op[0] === 2)
              ) {
                _ = 0;
                continue;
              }
              if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) {
                _.label = op[1];
                break;
              }
              if (op[0] === 6 && _.label < t[1]) {
                _.label = t[1];
                t = op;
                break;
              }
              if (t && _.label < t[2]) {
                _.label = t[2];
                _.ops.push(op);
                break;
              }
              if (t[2]) _.ops.pop();
              _.trys.pop();
              continue;
          }
          op = body.call(thisArg, _);
        } catch (e) {
          op = [6, e];
          y = 0;
        } finally {
          f = t = 0;
        }
      if (op[0] & 5) throw op[1];
      return { value: op[0] ? op[1] : void 0, done: true };
    }
  };
var __spreadArrays =
  (this && this.__spreadArrays) ||
  function () {
    for (var s = 0, i = 0, il = arguments.length; i < il; i++)
      s += arguments[i].length;
    for (var r = Array(s), k = 0, i = 0; i < il; i++)
      for (var a = arguments[i], j = 0, jl = a.length; j < jl; j++, k++)
        r[k] = a[j];
    return r;
  };
exports.__esModule = true;
var react_1 = require("react");
var Section_1 = require("@/components/elements/Section");
var link_1 = require("next/link");
var Icon_1 = require("@/components/elements/Icon");
var scroll_area_1 = require("@/components/ui/scroll-area");
var button_1 = require("@/components/ui/button");
var tabs_1 = require("@/components/ui/tabs");
var image_1 = require("next/image");
var ProjectCard_1 = require("@/components/elements/ProjectCard");
var card_1 = require("@/components/ui/card");
var dropdown_menu_1 = require("@/components/ui/dropdown-menu");
var avatar_1 = require("@/components/ui/avatar");
var SectionTitle_1 = require("@/components/elements/SectionTitle");
var separator_1 = require("@/components/ui/separator");
var PropertyCard_1 = require("@/components/elements/PropertyCard");
var DimensionCard_1 = require("@/components/elements/DimensionCard");
var AmenitiesCard_1 = require("@/components/elements/AmenitiesCard");
var ProjectTabCard_1 = require("@/components/elements/ProjectTabCard");
var LocalityCard_1 = require("@/components/elements/LocalityCard");
var listingApiSlice_1 = require("@/lib/slice/api/listingApiSlice");
var CarouselProjectDetails_1 = require("@/components/carousels/CarouselProjectDetails");
var CarouselSimilarListing_1 = require("@/components/carousels/CarouselSimilarListing");
var ListingCard_1 = require("@/components/elements/ListingCard");
var Loader_1 = require("@/components/elements/Loader");
var hooks_1 = require("@/lib/hooks");
var navigation_1 = require("next/navigation");
var sonner_1 = require("sonner");
var utils_1 = require("@/lib/utils");
var compareSlice_1 = require("@/lib/slice/compareSlice");
var ScheduleModal_1 = require("@/components/modal/ScheduleModal");
var ShareModal_1 = require("@/components/modal/ShareModal");
var Rent_1 = require("../compare/Rent");
var Sale_1 = require("../compare/Sale");
var SaleTransaction_1 = require("./SaleTransaction");
var RentTransaction_1 = require("./RentTransaction");
var tooltip_1 = require("@/components/ui/tooltip");
var BrokerForm_1 = require("./BrokerForm");
var CarouselProjectDetailsMobile_1 = require("@/components/carousels/CarouselProjectDetailsMobile");
var DrawerMenu_1 = require("@/components/elements/DrawerMenu");
var ShareCard_1 = require("@/components/elements/ShareCard");
var RequestVisit_1 = require("@/components/elements/RequestVisit");
var Listing = function (_a) {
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
    _22,
    _23,
    _24,
    _25,
    _26,
    _27,
    _28,
    _29,
    _30,
    _31,
    _32,
    _33,
    _34,
    _35,
    _36,
    _37,
    _38,
    _39,
    _40,
    _41,
    _42,
    _43,
    _44,
    _45,
    _46,
    _47,
    _48,
    _49,
    _50,
    _51,
    _52,
    _53,
    _54,
    _55,
    _56,
    _57,
    _58,
    _59,
    _60,
    _61,
    _62,
    _63,
    _64,
    _65,
    _66,
    _67,
    _68,
    _69,
    _70,
    _71,
    _72,
    _73,
    _74,
    _75,
    _76,
    _77,
    _78,
    _79,
    _80,
    _81,
    _82,
    _83,
    _84,
    _85,
    _86,
    _87,
    _88,
    _89,
    _90,
    _91,
    _92,
    _93,
    _94,
    _95,
    _96,
    _97,
    _98,
    _99,
    _100,
    _101,
    _102,
    _103,
    _104,
    _105,
    _106,
    _107,
    _108,
    _109,
    _110,
    _111,
    _112,
    _113,
    _114,
    _115,
    _116,
    _117,
    _118,
    _119,
    _120,
    _121,
    _122,
    _123,
    _124,
    _125,
    _126,
    _127,
    _128,
    _129,
    _130,
    _131,
    _132,
    _133,
    _134,
    _135,
    _136,
    _137,
    _138,
    _139,
    _140,
    _141,
    _142,
    _143,
    _144,
    _145,
    _146,
    _147,
    _148,
    _149,
    _150,
    _151,
    _152,
    _153,
    _154,
    _155,
    _156,
    _157,
    _158,
    _159,
    _160,
    _161,
    _162,
    _163,
    _164,
    _165,
    _166,
    _167,
    _168,
    _169,
    _170,
    _171,
    _172,
    _173,
    _174,
    _175,
    _176,
    _177,
    _178,
    _179;
  var params = _a.params;
  var _180 = react_1.useState(false),
    downloading = _180[0],
    setDownloading = _180[1];
  var _181 = react_1.useState([]),
    combineWidth = _181[0],
    setCombineWidth = _181[1];
  var listingId = params.id ? params.id : "";
  var _182 = listingApiSlice_1.useGetListingQuery(listingId),
    listingData = _182.data,
    isLoading = _182.isLoading;
  var listing = listingData !== undefined ? listingData : "";
  var push = navigation_1.useRouter().push;
  var pathname = navigation_1.usePathname();
  var searchParams = navigation_1.useSearchParams();
  var dispatch = hooks_1.useAppDispatch();
  var userInfo = hooks_1.useAppSelector(function (state) {
    return state.auth;
  }).userInfo;
  var listings = hooks_1.useAppSelector(function (state) {
    var _a;
    return (_a = state.compare) === null || _a === void 0
      ? void 0
      : _a.listings;
  });
  var filterTab = hooks_1.useAppSelector(function (state) {
    return state.filterTab;
  });
  var configuration = {};
  //visit
  var type =
    ((_b = listing.commercial_details) === null || _b === void 0
      ? void 0
      : _b.property_purpose) === "sale"
      ? "sale"
      : "rent";
  var textType =
    ((_c = listing.commercial_details) === null || _c === void 0
      ? void 0
      : _c.property_purpose) === "rent"
      ? "Rental"
      : "Sale";
  var isLoggedIn = userInfo !== null;
  // get full url
  var fullUrl = typeof window !== "undefined" ? window.location.href : "";
  var SharePrice =
    listing &&
    ((_d = listing.commercial_details) === null || _d === void 0
      ? void 0
      : _d.property_purpose) &&
    ((_e = listing.commercial_details) === null || _e === void 0
      ? void 0
      : _e.property_purpose) === "rent"
      ? react_1["default"].createElement(
          react_1["default"].Fragment,
          null,
          react_1["default"].createElement("b", null, "Rent"),
          " \u20B9",
          " ",
          (_f = listing.commercial_details) === null || _f === void 0
            ? void 0
            : _f.monthly_rent.toLocaleString("en-IN"),
          "/ - p.m."
        )
      : (
            (_g = listing.commercial_details) === null || _g === void 0
              ? void 0
              : _g.discount_price
          )
        ? react_1["default"].createElement(
            react_1["default"].Fragment,
            null,
            react_1["default"].createElement("b", null, "Sale"),
            " \u20B9",
            (_h = listing.commercial_details) === null || _h === void 0
              ? void 0
              : _h.discount_price.toLocaleString("en-IN"),
            "/-"
          )
        : react_1["default"].createElement(
            react_1["default"].Fragment,
            null,
            react_1["default"].createElement("b", null, "Sale"),
            " \u20B9",
            " ",
            (_j = listing.commercial_details) === null || _j === void 0
              ? void 0
              : _j.sale_considration.toLocaleString("en-IN"),
            " ",
            "/-"
          );
  listing &&
    ((_l =
      (_k = listing.listing_details) === null || _k === void 0
        ? void 0
        : _k.project) === null || _l === void 0
      ? void 0
      : _l.configuration.map(function (item) {
          configuration[item._id] = item;
        }));
  var addView = listingApiSlice_1.useAddViewedMutation()[0];
  react_1["default"].useEffect(
    function () {
      var _a, _b;
      if (isLoggedIn) {
        var args = new URLSearchParams();
        args.set("listing_id", listingId);
        args.set(
          "type",
          (_a = listing.commercial_details) === null || _a === void 0
            ? void 0
            : _a.property_purpose
        );
        var url_1 =
          ((_b =
            userInfo === null || userInfo === void 0
              ? void 0
              : userInfo.data) === null || _b === void 0
            ? void 0
            : _b.id) +
          "?" +
          args.toString();
        // Call addView asynchronously and await its completion
        var addData = function () {
          return __awaiter(void 0, void 0, void 0, function () {
            var error_1;
            var _a;
            return __generator(this, function (_b) {
              switch (_b.label) {
                case 0:
                  if (
                    !((_a = listing.commercial_details) === null ||
                    _a === void 0
                      ? void 0
                      : _a.property_purpose)
                  )
                    return [3 /*break*/, 4];
                  _b.label = 1;
                case 1:
                  _b.trys.push([1, 3, , 4]);
                  return [4 /*yield*/, addView(url_1)];
                case 2:
                  _b.sent();
                  return [3 /*break*/, 4];
                case 3:
                  error_1 = _b.sent();
                  console.error("Error adding view:", error_1);
                  return [3 /*break*/, 4];
                case 4:
                  return [2 /*return*/];
              }
            });
          });
        };
        addData(); // Call the asynchronous function
      }
    },
    [
      (_m = listing.commercial_details) === null || _m === void 0
        ? void 0
        : _m.property_purpose,
    ]
  ); // Empty dependency array ensures this effect runs only once when the component mounts
  var photos =
    listing &&
    ((_o = listing === null || listing === void 0 ? void 0 : listing.images) ===
      null || _o === void 0
      ? void 0
      : _o.apartment.length) > 0
      ? (_p =
          listing === null || listing === void 0 ? void 0 : listing.images) ===
          null || _p === void 0
        ? void 0
        : _p.apartment
      : ((_s =
            (_r =
              (_q =
                listing === null || listing === void 0
                  ? void 0
                  : listing.listing_details) === null || _q === void 0
                ? void 0
                : _q.project) === null || _r === void 0
              ? void 0
              : _r.media) === null || _s === void 0
            ? void 0
            : _s.sample_flats.length) > 0
        ? (_v =
            (_u =
              (_t =
                listing === null || listing === void 0
                  ? void 0
                  : listing.listing_details) === null || _t === void 0
                ? void 0
                : _t.project) === null || _u === void 0
              ? void 0
              : _u.media) === null || _v === void 0
          ? void 0
          : _v.sample_flats
        : ((_y =
              (_x =
                (_w =
                  listing === null || listing === void 0
                    ? void 0
                    : listing.listing_details) === null || _w === void 0
                  ? void 0
                  : _w.project) === null || _x === void 0
                ? void 0
                : _x.media) === null || _y === void 0
              ? void 0
              : _y.images.length) > 0
          ? (_1 =
              (_0 =
                (_z =
                  listing === null || listing === void 0
                    ? void 0
                    : listing.listing_details) === null || _z === void 0
                  ? void 0
                  : _z.project) === null || _0 === void 0
                ? void 0
                : _0.media) === null || _1 === void 0
            ? void 0
            : _1.images
          : [];
  var _183 = listingApiSlice_1.useGetShortlistedQuery(
      "" +
        ((_2 =
          userInfo === null || userInfo === void 0 ? void 0 : userInfo.data) ===
          null || _2 === void 0
          ? void 0
          : _2.id),
      {
        skip: !(userInfo === null || userInfo === void 0
          ? void 0
          : userInfo.data),
        refetchOnMountOrArgChange:
          userInfo === null || userInfo === void 0 ? void 0 : userInfo.data,
      }
    ),
    shortlisted = _183.data,
    isShortlistLoading = _183.isLoading,
    refetchShortlist = _183.refetch;
  var isShortlisted =
    (_4 =
      (_3 =
        shortlisted === null || shortlisted === void 0
          ? void 0
          : shortlisted.result) === null || _3 === void 0
        ? void 0
        : _3.shortlist) === null || _4 === void 0
      ? void 0
      : _4.some(function (item) {
          return (
            (item === null || item === void 0 ? void 0 : item.listing_id) ===
            listingId
          );
        });
  var _184 = react_1["default"].useTransition(),
    isPending = _184[0],
    startTransition = _184[1];
  var _185 = react_1["default"].useOptimistic(
      isShortlisted || false,
      function (state, newValue) {
        return newValue;
      }
    ),
    shortlist = _185[0],
    addShortlist = _185[1];
  var _186 = listingApiSlice_1.useAddShortlistMutation(),
    toggleShortlist = _186[0],
    isShortlisting = _186[1].isLoading;
  var handleShortlist = function (shortlist) {
    return __awaiter(void 0, void 0, void 0, function () {
      var args, url, res, error_2;
      var _a, _b;
      return __generator(this, function (_c) {
        switch (_c.label) {
          case 0:
            _c.trys.push([0, 4, , 5]);
            addShortlist(shortlist);
            if (
              !(userInfo === null || userInfo === void 0
                ? void 0
                : userInfo.data)
            )
              return [3 /*break*/, 2];
            args = new URLSearchParams();
            args.set("listing_id", listingId);
            args.set("action", isShortlisted ? "remove" : "add");
            args.set(
              "type",
              pathname.includes("project")
                ? "project"
                : pathname.includes("sale")
                  ? "sale"
                  : "rent"
            );
            url =
              ((_a =
                userInfo === null || userInfo === void 0
                  ? void 0
                  : userInfo.data) === null || _a === void 0
                ? void 0
                : _a.id) +
              "?" +
              args.toString();
            return [4 /*yield*/, toggleShortlist(url)];
          case 1:
            res = _c.sent();
            if (
              "data" in res &&
              ((_b = res === null || res === void 0 ? void 0 : res.data) ===
                null || _b === void 0
                ? void 0
                : _b.status) === "success"
            ) {
              if (isShortlisted) {
                sonner_1.toast.success("Removed from shortlist");
              } else {
                sonner_1.toast.success("Shortlisted successfully");
              }
              refetchShortlist();
            }
            return [3 /*break*/, 3];
          case 2:
            push(pathname + "?modal=signIn&" + searchParams.toString());
            _c.label = 3;
          case 3:
            return [3 /*break*/, 5];
          case 4:
            error_2 = _c.sent();
            console.error("An unexpected error happened:", error_2);
            return [3 /*break*/, 5];
          case 5:
            return [2 /*return*/];
        }
      });
    });
  };
  var addToCompareHandler = function () {
    try {
      if (userInfo === null || userInfo === void 0 ? void 0 : userInfo.data) {
        var compare =
          listings &&
          (listings === null || listings === void 0
            ? void 0
            : listings.find(function (list) {
                return (
                  list._id === listingId &&
                  list.property_purpose ===
                    listing.commercial_details.property_purpose
                );
              }));
        if (!compare) {
          var compareLength =
            listings === null || listings === void 0
              ? void 0
              : listings.filter(function (list) {
                  return (
                    list.property_purpose ===
                    listing.commercial_details.property_purpose
                  );
                });
          if (
            compareLength &&
            (compareLength === null || compareLength === void 0
              ? void 0
              : compareLength.length) >= 3
          ) {
            sonner_1.toast.error("You can only compare 3 listings at a time");
            return;
          }
        }
        dispatch(compareSlice_1.addToCompare({ listing: listing }));
        var checkCompare =
          listings === null || listings === void 0
            ? void 0
            : listings.some(function (list) {
                return list._id === listingId;
              });
        if (checkCompare) {
          sonner_1.toast.success("Removed from compare");
        } else {
          sonner_1.toast.success("Added to compare");
        }
      } else {
        push(pathname + "?modal=signIn&" + searchParams.toString());
      }
    } catch (error) {
      sonner_1.toast.error("An unexpected error happened");
      console.error("An unexpected error happened:", error);
    }
  };
  react_1["default"].useEffect(
    function () {
      if (userInfo === null || userInfo === void 0 ? void 0 : userInfo.data) {
        var compare =
          listings &&
          (listings === null || listings === void 0
            ? void 0
            : listings.find(function (list) {
                var _a;
                return (
                  list._id === listingId &&
                  list.property_purpose ===
                    ((_a =
                      listing === null || listing === void 0
                        ? void 0
                        : listing.commercial_details) === null || _a === void 0
                      ? void 0
                      : _a.property_purpose)
                );
              }));
        if (!compare) {
          var compareLength =
            listings === null || listings === void 0
              ? void 0
              : listings.filter(function (list) {
                  var _a;
                  return (
                    list.property_purpose ===
                    ((_a =
                      listing === null || listing === void 0
                        ? void 0
                        : listing.commercial_details) === null || _a === void 0
                      ? void 0
                      : _a.property_purpose)
                  );
                });
          if (
            compareLength &&
            (compareLength === null || compareLength === void 0
              ? void 0
              : compareLength.length) >= 3
          ) {
            sonner_1.toast.error("You can only compare 3 listings at a time");
            return;
          } else {
            var handleCompareOnLoad = function () {
              dispatch(compareSlice_1.compareOnLoad({ listing: listing }));
            };
            handleCompareOnLoad();
          }
        }
      }
      // Remove from compare on page unload or change route
      window.addEventListener("beforeunload", function () {
        // ("Unloading...");
        return dispatch(
          compareSlice_1.removeFromCompare({ listing: listing._id })
        );
      });
    },
    [listing, dispatch]
  );
  var projectImage =
    (_7 =
      (_6 =
        (_5 = listing.listing_details) === null || _5 === void 0
          ? void 0
          : _5.project) === null || _6 === void 0
        ? void 0
        : _6.media) === null || _7 === void 0
      ? void 0
      : _7.images;
  var amenitiesImage =
    (_10 =
      (_9 =
        (_8 = listing.listing_details) === null || _8 === void 0
          ? void 0
          : _8.project) === null || _9 === void 0
        ? void 0
        : _9.media) === null || _10 === void 0
      ? void 0
      : _10.amenities;
  var complexImages =
    projectImage && __spreadArrays(projectImage, amenitiesImage);
  var plansImages = [];
  plansImages.push({
    label: "Unit Plan",
    url:
      "" +
      ((_12 =
        configuration[
          (_11 =
            listing === null || listing === void 0
              ? void 0
              : listing.listing_details) === null || _11 === void 0
            ? void 0
            : _11.unit_no.config_id
        ]) === null || _12 === void 0
        ? void 0
        : _12.unit_plan),
  });
  for (
    var i = 0;
    i <
    ((_13 =
      listing === null || listing === void 0
        ? void 0
        : listing.listing_details) === null || _13 === void 0
      ? void 0
      : _13.tower.zones.length);
    i++
  ) {
    for (
      var j = 0;
      j <
      ((_14 =
        listing === null || listing === void 0
          ? void 0
          : listing.listing_details) === null || _14 === void 0
        ? void 0
        : _14.tower.zones[i].range.length);
      j++
    ) {
      if (
        String(
          (_15 =
            listing === null || listing === void 0
              ? void 0
              : listing.listing_details) === null || _15 === void 0
            ? void 0
            : _15.tower.zones[i].range[j].label
        ).toLowerCase() ===
        String(
          (_16 =
            listing === null || listing === void 0
              ? void 0
              : listing.listing_details) === null || _16 === void 0
            ? void 0
            : _16.unit_no.levelName
        ).toLowerCase()
      ) {
        if (
          ((_17 =
            listing === null || listing === void 0
              ? void 0
              : listing.listing_details) === null || _17 === void 0
            ? void 0
            : _17.tower.zones[i].floorPlan) !== null
        ) {
          plansImages.push({
            label: "Floor Plan",
            url:
              "" +
              ((_18 =
                listing === null || listing === void 0
                  ? void 0
                  : listing.listing_details) === null || _18 === void 0
                ? void 0
                : _18.tower.zones[i].floorPlan),
          });
          break;
        }
      }
    }
  }
  var getBroker = listingApiSlice_1.useGetBrokerQuery(
    (_19 =
      listing === null || listing === void 0
        ? void 0
        : listing.broker_and_agent) === null || _19 === void 0
      ? void 0
      : _19.broker_id
  ).data;
  var broker = getBroker !== undefined ? getBroker : "";
  // combine width
  var getCombineWithData =
    listingApiSlice_1.useGetProjectBycombineWithMutation()[0];
  react_1.useEffect(
    function () {
      var fetchData = function () {
        return __awaiter(void 0, void 0, void 0, function () {
          var promises, combinedData, error_3;
          var _a, _b;
          return __generator(this, function (_c) {
            switch (_c.label) {
              case 0:
                if (
                  !(
                    listing &&
                    ((_b =
                      (_a = listing.listing_details) === null || _a === void 0
                        ? void 0
                        : _a.unit_no) === null || _b === void 0
                      ? void 0
                      : _b.combineWith)
                  )
                )
                  return [3 /*break*/, 4];
                _c.label = 1;
              case 1:
                _c.trys.push([1, 3, , 4]);
                promises = listing.listing_details.unit_no.combineWith.map(
                  function (item) {
                    return __awaiter(void 0, void 0, void 0, function () {
                      var data;
                      return __generator(this, function (_a) {
                        switch (_a.label) {
                          case 0:
                            return [
                              4 /*yield*/,
                              getCombineWithData({
                                project_id:
                                  listing.listing_details.unit_no.project_id,
                                tower_name:
                                  listing.listing_details.unit_no.tower_name,
                                unit_number: item,
                              }),
                            ];
                          case 1:
                            data = _a.sent();
                            return [2 /*return*/, data];
                        }
                      });
                    });
                  }
                );
                return [4 /*yield*/, Promise.all(promises)];
              case 2:
                combinedData = _c.sent();
                setCombineWidth(combinedData);
                return [3 /*break*/, 4];
              case 3:
                error_3 = _c.sent();
                console.error("Error fetching data:", error_3);
                return [3 /*break*/, 4];
              case 4:
                return [2 /*return*/];
            }
          });
        });
      };
      fetchData();
    },
    [listing, getCombineWithData]
  );
  // similar listing
  var _187 = listingApiSlice_1.useGetListingsQuery({
      bhk:
        (_21 =
          (_20 =
            listing === null || listing === void 0
              ? void 0
              : listing.listing_details) === null || _20 === void 0
            ? void 0
            : _20.bhk) === null || _21 === void 0
          ? void 0
          : _21._id,
      pageSize: 10,
      property_purpose:
        (_22 =
          listing === null || listing === void 0
            ? void 0
            : listing.commercial_details) === null || _22 === void 0
          ? void 0
          : _22.property_purpose,
    }),
    getSimilarListing = _187.data,
    isError = _187.isError,
    status = _187.status;
  var simliarListings =
    getSimilarListing && getSimilarListing.data.length > 0
      ? getSimilarListing.data
      : "";
  // avaialble rent and sale
  var getAvailables = listingApiSlice_1.useGetListingsQuery({
    project_id:
      (_24 =
        (_23 = listing.listing_details) === null || _23 === void 0
          ? void 0
          : _23.project) === null || _24 === void 0
        ? void 0
        : _24._id,
  }).data;
  var availables = getAvailables !== undefined ? getAvailables : "";
  // video check if youtube or not
  var video = listing && listing.video ? listing.video : "";
  var isYouTubeURL = function (video) {
    // const dummy_video = "https://www.youtube.com/watch?v=gi1K7Gor1CY";
    var regex =
      /(?:https?:\/\/)?(?:www\.)?(?:youtube\.com\/(?:[^/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([a-zA-Z0-9_-]{11})/;
    var match = video.match(regex);
    if (match) {
      var videoId = match[1];
      return videoId; // Output: gi1K7Gor1CY
    } else {
    }
  };
  var isYouTubeVideo = isYouTubeURL(video);
  //slider
  var OPTIONS = {};
  var SLIDE_COUNT = 5;
  var SLIDES = Array.from(Array(SLIDE_COUNT).keys());
  //download
  var handleClick = function () {
    return __awaiter(void 0, void 0, void 0, function () {
      var url, filename, pdfUrl, link;
      return __generator(this, function (_a) {
        setDownloading(true);
        url = "https://cdn.rezide.in/images/" + listingId + "_brochure.pdf";
        filename = listingId + "_brochure.pdf";
        pdfUrl = url;
        link = document.createElement("a");
        link.href = pdfUrl;
        link.setAttribute("download", filename);
        link.setAttribute("target", "_blank");
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        setDownloading(false);
        return [2 /*return*/];
      });
    });
  };
  var brokerImage =
    broker && broker.agent !== null && broker.agent !== undefined
      ? (
          (_25 =
            broker === null || broker === void 0 ? void 0 : broker.agent) ===
            null || _25 === void 0
            ? void 0
            : _25.logo
        )
        ? "https://api.rezide.in/v1/admin/file/upload/" + broker.agent.logo
        : ""
      : (
            (_26 =
              broker === null || broker === void 0
                ? void 0
                : broker.manager) === null || _26 === void 0
              ? void 0
              : _26.logo
          )
        ? "https://api.rezide.in/v1/admin/file/upload/" + broker.manager.logo
        : "";
  var brokerName =
    broker && broker.agent !== null && broker.agent !== undefined
      ? ((_27 =
          broker === null || broker === void 0 ? void 0 : broker.agent) ===
          null || _27 === void 0
          ? void 0
          : _27.fname) +
        " " +
        ((_28 =
          broker === null || broker === void 0 ? void 0 : broker.agent) ===
          null || _28 === void 0
          ? void 0
          : _28.lname)
      : ((_29 =
          broker === null || broker === void 0 ? void 0 : broker.manager) ===
          null || _29 === void 0
          ? void 0
          : _29.fname) +
        " " +
        ((_30 =
          broker === null || broker === void 0 ? void 0 : broker.manager) ===
          null || _30 === void 0
          ? void 0
          : _30.lname);
  var _188 = listingApiSlice_1.useGetViewedQuery(
      "" +
        ((_31 =
          userInfo === null || userInfo === void 0 ? void 0 : userInfo.data) ===
          null || _31 === void 0
          ? void 0
          : _31.id),
      {
        skip: !(userInfo === null || userInfo === void 0
          ? void 0
          : userInfo.data),
      }
    ),
    saleViewed = _188.data,
    isSaleShortlistLoading = _188.isLoading;
  var viewed =
    (_33 =
      (_32 =
        saleViewed === null || saleViewed === void 0
          ? void 0
          : saleViewed.result) === null || _32 === void 0
        ? void 0
        : _32.visits) === null || _33 === void 0
      ? void 0
      : _33.some(function (item) {
          return (
            (item === null || item === void 0 ? void 0 : item.listing_id) ===
            listingId
          );
        });
  var listingDate =
    new Date(
      listing === null || listing === void 0 ? void 0 : listing.createdAt
    ).toDateString() ===
    new Date(
      listing === null || listing === void 0 ? void 0 : listing.updatedAt
    ).toDateString()
      ? react_1["default"].createElement(
          react_1["default"].Fragment,
          null,
          react_1["default"].createElement("span", null, "Listing Date: "),
          react_1["default"].createElement(
            "span",
            { className: "font-semibold text-primary" },
            new Date(
              listing === null || listing === void 0
                ? void 0
                : listing.createdAt
            ).toLocaleDateString("en-US", {
              day: "2-digit",
              month: "short",
              year: "numeric",
            })
          )
        )
      : react_1["default"].createElement(
          react_1["default"].Fragment,
          null,
          react_1["default"].createElement("span", null, "Last Updated: "),
          react_1["default"].createElement(
            "span",
            { className: "font-semibold text-primary" },
            new Date(
              listing === null || listing === void 0
                ? void 0
                : listing.updatedAt
            ).toLocaleDateString("en-US", {
              day: "2-digit",
              month: "short",
              year: "numeric",
            })
          )
        );
  var availableFromDate =
    listing && new Date(listing.commercial_details.available_from);
  var currentDate = new Date();
  var AvailabilityOption =
    availableFromDate > currentDate
      ? "Available from " +
        new Date(
          (_34 = listing.commercial_details) === null || _34 === void 0
            ? void 0
            : _34.available_from
        ).toLocaleDateString("en-US", {
          day: "2-digit",
          month: "short",
          year: "numeric",
        })
      : "Available";
  return react_1["default"].createElement(
    react_1["default"].Fragment,
    null,
    isLoading
      ? react_1["default"].createElement(Loader_1["default"], null)
      : react_1["default"].createElement(
          react_1["default"].Fragment,
          null,
          react_1["default"].createElement(
            Section_1["default"],
            { className: "mobile mt-2 block lg:hidden" },
            react_1["default"].createElement(
              "div",
              { className: "rounded-sm border border-[#C6C6C6] " },
              react_1["default"].createElement(
                tabs_1.Tabs,
                { defaultValue: "Photos", className: "" },
                react_1["default"].createElement(
                  tabs_1.TabsList,
                  {
                    className:
                      "mt-4 flex w-full items-center justify-between bg-transparent p-0",
                  },
                  react_1["default"].createElement(
                    tabs_1.TabsTrigger,
                    {
                      value: "Photos",
                      className:
                        "h-15 grid grid-cols-1 items-center justify-center gap-1 rounded-none border-b-2 bg-[#fff] p-3 text-xs text-[#6D6D6D] data-[state=active]:border-[#000000] data-[state=active]:bg-[#fff] data-[state=active]:text-[#000000] data-[state=active]:shadow-none ",
                    },
                    react_1["default"].createElement(Icon_1.Icon, {
                      name: "FaPhotoVideo",
                      className: "m-auto",
                    }),
                    react_1["default"].createElement(
                      "span",
                      { className: "text-center" },
                      "Photos"
                    )
                  ),
                  react_1["default"].createElement(
                    tabs_1.TabsTrigger,
                    {
                      value: "Videos",
                      className:
                        "h-15 grid grid-cols-1 items-center justify-center gap-1 rounded-none border-b-2 bg-[#fff] p-3 text-xs text-[#6D6D6D] data-[state=active]:border-[#000000] data-[state=active]:bg-[#fff] data-[state=active]:text-[#000000] data-[state=active]:shadow-none ",
                    },
                    react_1["default"].createElement(Icon_1.Icon, {
                      name: "LuVideo",
                      className: "m-auto",
                    }),
                    react_1["default"].createElement("span", null, "Videos")
                  ),
                  react_1["default"].createElement(
                    tabs_1.TabsTrigger,
                    {
                      value: "VR-tour",
                      className:
                        "h-15 grid grid-cols-1 items-center justify-center gap-1 rounded-none border-b-2 bg-[#fff] p-3 text-xs text-[#6D6D6D] data-[state=active]:border-[#000000] data-[state=active]:bg-[#fff] data-[state=active]:text-[#000000] data-[state=active]:shadow-none ",
                    },
                    react_1["default"].createElement(Icon_1.Icon, {
                      name: "FaVimeoSquare",
                      className: "m-auto",
                    }),
                    " ",
                    react_1["default"].createElement("span", null, "360")
                  ),
                  react_1["default"].createElement(
                    tabs_1.TabsTrigger,
                    {
                      value: "complex",
                      className:
                        "h-15 grid grid-cols-1 items-center justify-center gap-1 rounded-none border-b-2 bg-[#fff] p-3 text-xs text-[#6D6D6D] data-[state=active]:border-[#000000] data-[state=active]:bg-[#fff] data-[state=active]:text-[#000000] data-[state=active]:shadow-none ",
                    },
                    react_1["default"].createElement(Icon_1.Icon, {
                      name: "LuBuilding",
                      className: "m-auto",
                    }),
                    " ",
                    react_1["default"].createElement("span", null, "Complex")
                  ),
                  react_1["default"].createElement(
                    tabs_1.TabsTrigger,
                    {
                      value: "Plans",
                      className:
                        "h-15 grid grid-cols-1 items-center justify-center gap-1 rounded-none border-b-2 bg-[#fff] p-3 text-xs text-[#6D6D6D] data-[state=active]:border-[#000000] data-[state=active]:bg-[#fff] data-[state=active]:text-[#000000] data-[state=active]:shadow-none ",
                    },
                    react_1["default"].createElement(Icon_1.Icon, {
                      name: "LuLayoutGrid",
                      className: "m-auto",
                    }),
                    " ",
                    react_1["default"].createElement("span", null, "Plans")
                  )
                ),
                react_1["default"].createElement(
                  tabs_1.TabsContent,
                  { value: "Photos" },
                  react_1["default"].createElement(
                    "div",
                    { className: "mt-[14px]" },
                    react_1["default"].createElement(
                      CarouselProjectDetailsMobile_1["default"],
                      {
                        data: listing,
                        slides: photos && photos,
                        options: OPTIONS,
                      }
                    )
                  )
                ),
                react_1["default"].createElement(
                  tabs_1.TabsContent,
                  { value: "Videos" },
                  react_1["default"].createElement(
                    "div",
                    { className: "mt-[14px]" },
                    isYouTubeVideo
                      ? react_1["default"].createElement("iframe", {
                          src:
                            "https://www.youtube.com/embed/" +
                            (listing && isYouTubeVideo),
                          name: "TOUR NAME",
                          width: "100%",
                          height: "100%",
                          allow:
                            "fullscreen; accelerometer; gyroscope; magnetometer; vr",
                        })
                      : video &&
                          react_1["default"].createElement("video", {
                            controls: true,
                            src:
                              "https://cdn.rezide.in/images/" +
                              (listing && video) +
                              ".mp4",
                            width: "100%",
                            height: "100%",
                          })
                  )
                ),
                react_1["default"].createElement(
                  tabs_1.TabsContent,
                  { value: "VR-tour" },
                  react_1["default"].createElement(
                    "div",
                    { className: "mt-[14px]" },
                    listing && listing.vrTour
                      ? react_1["default"].createElement("iframe", {
                          src: "" + listing.vrTour,
                          name: "TOUR NAME",
                          width: "100%",
                          height: "100%",
                          allow:
                            "fullscreen; accelerometer; gyroscope; magnetometer; vr",
                          style: { height: "400px", width: "100%" },
                        })
                      : ""
                  )
                ),
                react_1["default"].createElement(
                  tabs_1.TabsContent,
                  { value: "complex" },
                  react_1["default"].createElement(
                    "div",
                    { className: "mt-[14px]" },
                    react_1["default"].createElement(
                      CarouselProjectDetailsMobile_1["default"],
                      {
                        data: listing,
                        slides: listing && complexImages ? complexImages : [],
                        options: OPTIONS,
                      }
                    )
                  )
                ),
                react_1["default"].createElement(
                  tabs_1.TabsContent,
                  { value: "Plans" },
                  react_1["default"].createElement(
                    "div",
                    { className: "mt-[14px]" },
                    react_1["default"].createElement(
                      CarouselProjectDetailsMobile_1["default"],
                      {
                        data: listing,
                        slides: listing && plansImages ? plansImages : [],
                        options: OPTIONS,
                      }
                    )
                  )
                )
              ),
              react_1["default"].createElement(
                "div",
                {
                  id: "overview",
                  className: utils_1.cn(
                    "flex items-center justify-between px-4 pt-3"
                  ),
                },
                react_1["default"].createElement(
                  "div",
                  null,
                  react_1["default"].createElement(SectionTitle_1["default"], {
                    title:
                      "" +
                      (listing &&
                        ((_35 = listing.listing_details) === null ||
                        _35 === void 0
                          ? void 0
                          : _35.listing_name) &&
                        ((_36 = listing.listing_details) === null ||
                        _36 === void 0
                          ? void 0
                          : _36.listing_name)),
                    className: "w-[180px] truncate text-sm uppercase",
                  }),
                  react_1["default"].createElement(
                    link_1["default"],
                    {
                      href:
                        "https://www.google.com/maps?q=" +
                        (listing &&
                          ((_40 =
                            (_39 =
                              (_38 =
                                (_37 = listing.listing_details) === null ||
                                _37 === void 0
                                  ? void 0
                                  : _37.project) === null || _38 === void 0
                                ? void 0
                                : _38.locality_and_address) === null ||
                            _39 === void 0
                              ? void 0
                              : _39.coordinates) === null || _40 === void 0
                            ? void 0
                            : _40.latitude)) +
                        "," +
                        (listing &&
                          ((_44 =
                            (_43 =
                              (_42 =
                                (_41 = listing.listing_details) === null ||
                                _41 === void 0
                                  ? void 0
                                  : _41.project) === null || _42 === void 0
                                ? void 0
                                : _42.locality_and_address) === null ||
                            _43 === void 0
                              ? void 0
                              : _43.coordinates) === null || _44 === void 0
                            ? void 0
                            : _44.longitude)),
                      target: "_blank",
                      className:
                        "flex items-center gap-2 text-xs font-medium text-[#0077B6]",
                    },
                    "" +
                      (listing &&
                        ((_48 =
                          (_47 =
                            (_46 =
                              (_45 = listing.listing_details) === null ||
                              _45 === void 0
                                ? void 0
                                : _45.project) === null || _46 === void 0
                              ? void 0
                              : _46.locality_and_address) === null ||
                          _47 === void 0
                            ? void 0
                            : _47.address) === null || _48 === void 0
                          ? void 0
                          : _48.locality) &&
                        ((_52 =
                          (_51 =
                            (_50 =
                              (_49 = listing.listing_details) === null ||
                              _49 === void 0
                                ? void 0
                                : _49.project) === null || _50 === void 0
                              ? void 0
                              : _50.locality_and_address) === null ||
                          _51 === void 0
                            ? void 0
                            : _51.address) === null || _52 === void 0
                          ? void 0
                          : _52.locality)),
                    ",\u00A0",
                    "" +
                      (listing &&
                        ((_56 =
                          (_55 =
                            (_54 =
                              (_53 = listing.listing_details) === null ||
                              _53 === void 0
                                ? void 0
                                : _53.project) === null || _54 === void 0
                              ? void 0
                              : _54.locality_and_address) === null ||
                          _55 === void 0
                            ? void 0
                            : _55.address) === null || _56 === void 0
                          ? void 0
                          : _56.sub_region) &&
                        ((_60 =
                          (_59 =
                            (_58 =
                              (_57 = listing.listing_details) === null ||
                              _57 === void 0
                                ? void 0
                                : _57.project) === null || _58 === void 0
                              ? void 0
                              : _58.locality_and_address) === null ||
                          _59 === void 0
                            ? void 0
                            : _59.address) === null || _60 === void 0
                          ? void 0
                          : _60.sub_region))
                  )
                ),
                react_1["default"].createElement(
                  "div",
                  null,
                  react_1["default"].createElement(
                    "ul",
                    { className: "flex items-center gap-2" },
                    react_1["default"].createElement(
                      "li",
                      null,
                      react_1["default"].createElement(
                        DrawerMenu_1.DrawerMenu,
                        {
                          title: "Share this property",
                          contentClassName: "max-h-[90vh]",
                          content: function () {
                            var _a, _b, _c;
                            return react_1["default"].createElement(
                              "div",
                              {
                                className:
                                  "mx-auto w-full max-w-md overflow-auto",
                              },
                              react_1["default"].createElement(
                                ShareCard_1.ShareCard,
                                {
                                  photos: photos[0],
                                  name:
                                    (_a = listing.listing_details) === null ||
                                    _a === void 0
                                      ? void 0
                                      : _a.listing_name,
                                  id: listingId,
                                  bhk:
                                    (_c =
                                      (_b =
                                        listing === null || listing === void 0
                                          ? void 0
                                          : listing.listing_details) === null ||
                                      _b === void 0
                                        ? void 0
                                        : _b.bhk) === null || _c === void 0
                                      ? void 0
                                      : _c.name,
                                  fullUrl: fullUrl,
                                  price: SharePrice,
                                }
                              )
                            );
                          },
                        },
                        react_1["default"].createElement(
                          button_1.Button,
                          {
                            type: "button",
                            variant: "outline",
                            className:
                              "flex items-center rounded-full p-2 text-sm text-[#242424]",
                          },
                          react_1["default"].createElement(Icon_1.Icon, {
                            name: "LuShare",
                          })
                        )
                      )
                    ),
                    react_1["default"].createElement(
                      "li",
                      null,
                      react_1["default"].createElement(
                        button_1.Button,
                        {
                          type: "button",
                          variant: "outline",
                          className:
                            "flex items-center rounded-full p-2 text-sm text-[#242424]",
                          onClick: addToCompareHandler,
                        },
                        react_1["default"].createElement(Icon_1.Icon, {
                          name: "LuScale",
                          className: utils_1.cn(
                            "",
                            listings &&
                              (listings === null || listings === void 0
                                ? void 0
                                : listings.find(function (listing) {
                                    return listing._id === listingId;
                                  })) &&
                              "fill-green-500 text-green-500"
                          ),
                        })
                      )
                    ),
                    react_1["default"].createElement(
                      "li",
                      null,
                      react_1["default"].createElement(
                        button_1.Button,
                        {
                          type: "button",
                          variant: "outline",
                          className:
                            "flex items-center rounded-full p-2 text-sm text-[#242424]",
                          onClick: handleClick,
                          disabled: downloading,
                        },
                        react_1["default"].createElement(Icon_1.Icon, {
                          name: "LuFile",
                        })
                      )
                    )
                  )
                )
              ),
              react_1["default"].createElement(
                "div",
                { className: "mt-3 flex items-center gap-2 px-4" },
                react_1["default"].createElement(
                  "span",
                  {
                    className:
                      "rounded-sm bg-[#5C8984] px-[8px] py-[6px] text-xs uppercase text-[#fff]",
                  },
                  listing &&
                    ((_61 = listing.commercial_details) === null ||
                    _61 === void 0
                      ? void 0
                      : _61.property_purpose) &&
                    ((_62 = listing.commercial_details) === null ||
                    _62 === void 0
                      ? void 0
                      : _62.property_purpose) === "rent"
                    ? "Rental"
                    : "Sale"
                ),
                react_1["default"].createElement(
                  "span",
                  {
                    className:
                      "rounded-sm bg-[#EFFFF3] px-[8px] py-[6px] text-xs font-semibold uppercase text-[#6D6D6D]",
                  },
                  AvailabilityOption
                )
              ),
              react_1["default"].createElement(
                "div",
                { className: "flex items-start justify-between px-4 pt-3" },
                react_1["default"].createElement(
                  "div",
                  { className: "" },
                  react_1["default"].createElement(SectionTitle_1["default"], {
                    title:
                      "" +
                      (listing &&
                      ((_63 = listing.commercial_details) === null ||
                      _63 === void 0
                        ? void 0
                        : _63.property_purpose) &&
                      ((_64 = listing.commercial_details) === null ||
                      _64 === void 0
                        ? void 0
                        : _64.property_purpose) === "rent"
                        ? "\u20B9 " +
                          ((_65 = listing.commercial_details) === null ||
                          _65 === void 0
                            ? void 0
                            : _65.monthly_rent.toLocaleString("en-IN")) +
                          "/- p.m."
                        : (
                              (_66 = listing.commercial_details) === null ||
                              _66 === void 0
                                ? void 0
                                : _66.discount_price
                            )
                          ? "\u20B9 " +
                            ((_67 = listing.commercial_details) === null ||
                            _67 === void 0
                              ? void 0
                              : _67.discount_price.toLocaleString("en-IN")) +
                            "/-"
                          : "\u20B9 " +
                            ((_68 = listing.commercial_details) === null ||
                            _68 === void 0
                              ? void 0
                              : _68.sale_considration.toLocaleString("en-IN")) +
                            "/-"),
                    className: "font-semibold",
                  }),
                  react_1["default"].createElement(
                    "p",
                    { className: "text-xs font-medium text-muted-foreground" },
                    listing &&
                      ((_69 = listing.commercial_details) === null ||
                      _69 === void 0
                        ? void 0
                        : _69.property_purpose) &&
                      ((_70 = listing.commercial_details) === null ||
                      _70 === void 0
                        ? void 0
                        : _70.property_purpose) === "rent"
                      ? react_1["default"].createElement(
                          react_1["default"].Fragment,
                          null,
                          react_1["default"].createElement(
                            "div",
                            { className: "flex" },
                            react_1["default"].createElement(
                              "p",
                              { className: "" },
                              "\u20B9",
                              (_71 = listing.commercial_details) === null ||
                                _71 === void 0
                                ? void 0
                                : _71.security_amount.toLocaleString("en-IN"),
                              "/-"
                            ),
                            "\u00A0S.D."
                          )
                        )
                      : react_1["default"].createElement(
                          "p",
                          {
                            className:
                              "text-xs font-medium text-muted-foreground",
                          },
                          "\u20B9",
                          " ",
                          (_72 = listing.commercial_details) === null ||
                            _72 === void 0
                            ? void 0
                            : _72.avg_rate_per_sqft.toLocaleString("en-IN"),
                          "/-\u00A0per sqft"
                        )
                  )
                ),
                react_1["default"].createElement(
                  "div",
                  null,
                  react_1["default"].createElement(
                    "div",
                    {
                      className:
                        "rounded-md bg-[#F3F0F0] px-2 py-1 text-[.65rem] font-medium lg:text-sm",
                    },
                    "" +
                      ((
                        (_73 =
                          listing === null || listing === void 0
                            ? void 0
                            : listing.listing_details) === null ||
                        _73 === void 0
                          ? void 0
                          : _73.area
                      )
                        ? "CARPET: " +
                          ((_74 =
                            listing === null || listing === void 0
                              ? void 0
                              : listing.listing_details) === null ||
                          _74 === void 0
                            ? void 0
                            : _74.area) +
                          " SQFT"
                        : null)
                  )
                )
              ),
              react_1["default"].createElement(
                "div",
                {
                  className:
                    "mx-4 mt-2 flex justify-between rounded-md bg-[#F3F0F0] py-2",
                },
                react_1["default"].createElement(
                  "div",
                  {
                    className:
                      "flex flex-col items-center justify-center gap-y-1 px-2",
                  },
                  react_1["default"].createElement(
                    "div",
                    { className: "flex items-center" },
                    react_1["default"].createElement(Icon_1.Icon, {
                      name: "LuBedDouble",
                      className: "h-6 w-6",
                    })
                  ),
                  react_1["default"].createElement(
                    "div",
                    { className: "text-center text-xs" },
                    (
                      (_76 =
                        (_75 =
                          listing === null || listing === void 0
                            ? void 0
                            : listing.listing_details) === null ||
                        _75 === void 0
                          ? void 0
                          : _75.bhk) === null || _76 === void 0
                        ? void 0
                        : _76.name
                    )
                      ? ListingCard_1.stringToNumber(
                          (_78 =
                            (_77 =
                              listing === null || listing === void 0
                                ? void 0
                                : listing.listing_details) === null ||
                            _77 === void 0
                              ? void 0
                              : _77.bhk) === null || _78 === void 0
                            ? void 0
                            : _78.name
                        )
                      : null,
                    "\u00A0 Beds"
                  )
                ),
                react_1["default"].createElement(
                  "div",
                  {
                    className:
                      "flex flex-col items-center justify-center gap-y-1 px-2",
                  },
                  react_1["default"].createElement(
                    "div",
                    { className: "flex items-center" },
                    react_1["default"].createElement(Icon_1.Icon, {
                      name: "LuBath",
                      className: "h-6 w-6",
                    })
                  ),
                  react_1["default"].createElement(
                    "div",
                    { className: "text-center text-xs" },
                    (_79 =
                      listing === null || listing === void 0
                        ? void 0
                        : listing.listing_details) === null || _79 === void 0
                      ? void 0
                      : _79.no_of_bathrooms,
                    "\u00A0 Baths"
                  )
                ),
                react_1["default"].createElement(
                  "div",
                  {
                    className:
                      "flex flex-col items-center justify-center gap-y-1 px-2",
                  },
                  react_1["default"].createElement(
                    "div",
                    { className: "flex items-center" },
                    react_1["default"].createElement(Icon_1.Icon, {
                      name: "LuCar",
                      className: "h-6 w-6",
                    })
                  ),
                  react_1["default"].createElement(
                    "div",
                    { className: "text-center text-xs" },
                    (_80 =
                      listing === null || listing === void 0
                        ? void 0
                        : listing.listing_details) === null || _80 === void 0
                      ? void 0
                      : _80.no_of_parkings,
                    "\u00A0 Parks"
                  )
                ),
                react_1["default"].createElement(
                  "div",
                  {
                    className:
                      "flex flex-col items-center justify-center gap-y-1 px-2",
                  },
                  react_1["default"].createElement(
                    "div",
                    { className: "flex items-center" },
                    react_1["default"].createElement(Icon_1.Icon, {
                      name: "LuSofa",
                      className: "h-6 w-6",
                    })
                  ),
                  react_1["default"].createElement(
                    "div",
                    { className: "text-center text-xs" },
                    ((_81 =
                      listing === null || listing === void 0
                        ? void 0
                        : listing.commercial_details) === null || _81 === void 0
                      ? void 0
                      : _81.furnishing) !== null &&
                      ((_82 =
                        listing === null || listing === void 0
                          ? void 0
                          : listing.commercial_details) === null ||
                      _82 === void 0
                        ? void 0
                        : _82.furnishing) !== undefined &&
                      ((_84 =
                        (_83 =
                          listing === null || listing === void 0
                            ? void 0
                            : listing.commercial_details) === null ||
                        _83 === void 0
                          ? void 0
                          : _83.furnishing) === null || _84 === void 0
                        ? void 0
                        : _84.name)
                  )
                )
              ),
              react_1["default"].createElement(
                "div",
                {
                  className: "flex items-center justify-between px-4 pb-2 pt-2",
                },
                react_1["default"].createElement(
                  "div",
                  { className: "flex gap-1 text-xs text-muted-foreground" },
                  react_1["default"].createElement(
                    "span",
                    { className: "" },
                    "Listed on: "
                  ),
                  react_1["default"].createElement(
                    "span",
                    { className: "font-semibold text-primary" },
                    listing &&
                      (listing === null || listing === void 0
                        ? void 0
                        : listing.createdAt)
                      ? " " +
                          new Date(
                            listing === null || listing === void 0
                              ? void 0
                              : listing.createdAt
                          ).toLocaleDateString("en-US", {
                            day: "2-digit",
                            month: "short",
                            year: "numeric",
                          })
                      : "NA"
                  )
                ),
                react_1["default"].createElement(
                  "div",
                  { className: "flex gap-1 text-xs text-muted-foreground" },
                  react_1["default"].createElement(
                    "span",
                    { className: "" },
                    "Last Updated: "
                  ),
                  react_1["default"].createElement(
                    "span",
                    { className: "font-semibold text-primary" },
                    listing &&
                      (listing === null || listing === void 0
                        ? void 0
                        : listing.updatedAt)
                      ? " " +
                          new Date(
                            listing === null || listing === void 0
                              ? void 0
                              : listing.updatedAt
                          ).toLocaleDateString("en-US", {
                            day: "2-digit",
                            month: "short",
                            year: "numeric",
                          })
                      : "NA"
                  )
                )
              ),
              react_1["default"].createElement(separator_1.Separator, {
                className: "mb-2",
              }),
              react_1["default"].createElement(
                "div",
                { className: "my-4 grid w-full grid-cols-2 gap-2 px-4" },
                react_1["default"].createElement(
                  button_1.Button,
                  { variant: "outline", asChild: true },
                  react_1["default"].createElement(
                    link_1["default"],
                    {
                      href: "#",
                      className:
                        "flex flex-col items-center justify-center gap-y-1 px-1 text-xs",
                    },
                    "Make an offer"
                  )
                ),
                react_1["default"].createElement(
                  DrawerMenu_1.DrawerMenu,
                  {
                    title: "Request Visit",
                    contentClassName: "max-h-[90vh]",
                    content: function () {
                      return react_1["default"].createElement(
                        "div",
                        { className: "mx-auto w-full max-w-md overflow-auto" },
                        react_1["default"].createElement(
                          RequestVisit_1["default"],
                          null
                        )
                      );
                    },
                  },
                  react_1["default"].createElement(
                    button_1.Button,
                    { asChild: true },
                    react_1["default"].createElement(
                      link_1["default"],
                      {
                        href: "#",
                        className:
                          "flex flex-col items-center justify-center gap-y-1 px-1 text-xs",
                      },
                      "Request Visit"
                    )
                  )
                )
              )
            )
          ),
          react_1["default"].createElement(
            Section_1["default"],
            { className: "desktop hidden pt-5 lg:block" },
            react_1["default"].createElement(
              "div",
              { className: "flex items-center justify-between gap-4" },
              react_1["default"].createElement(
                "div",
                { className: "w-auto lg:w-3/4" },
                react_1["default"].createElement(
                  "div",
                  { className: "" },
                  react_1["default"].createElement(
                    "div",
                    null,
                    react_1["default"].createElement(
                      "div",
                      { className: "flex items-center gap-4" },
                      react_1["default"].createElement(
                        "h1",
                        {
                          className:
                            "mb-2 font-semibold text-[#000000] md:text-xl lg:text-2xl",
                        },
                        listing &&
                          ((_85 = listing.listing_details) === null ||
                          _85 === void 0
                            ? void 0
                            : _85.listing_name) &&
                          ((_86 = listing.listing_details) === null ||
                          _86 === void 0
                            ? void 0
                            : _86.listing_name)
                      ),
                      viewed &&
                        react_1["default"].createElement(
                          tooltip_1.TooltipProvider,
                          null,
                          react_1["default"].createElement(
                            tooltip_1.Tooltip,
                            null,
                            react_1["default"].createElement(
                              tooltip_1.TooltipTrigger,
                              null,
                              react_1["default"].createElement(Icon_1.Icon, {
                                name: "LuEye",
                                className:
                                  "h-6 w-6 fill-primary stroke-white stroke-2",
                              })
                            ),
                            react_1["default"].createElement(
                              tooltip_1.TooltipContent,
                              null,
                              react_1["default"].createElement(
                                "p",
                                null,
                                "Already Viewed"
                              )
                            )
                          )
                        )
                    ),
                    react_1["default"].createElement(
                      "div",
                      { className: "flex w-full items-center justify-between" },
                      react_1["default"].createElement(
                        "div",
                        { className: "flex items-center gap-4" },
                        react_1["default"].createElement(
                          "p",
                          { className: "font-medium text-[#6D6D6D]" },
                          "" +
                            (listing &&
                              ((_90 =
                                (_89 =
                                  (_88 =
                                    (_87 = listing.listing_details) === null ||
                                    _87 === void 0
                                      ? void 0
                                      : _87.project) === null || _88 === void 0
                                    ? void 0
                                    : _88.locality_and_address) === null ||
                                _89 === void 0
                                  ? void 0
                                  : _89.address) === null || _90 === void 0
                                ? void 0
                                : _90.locality) &&
                              ((_94 =
                                (_93 =
                                  (_92 =
                                    (_91 = listing.listing_details) === null ||
                                    _91 === void 0
                                      ? void 0
                                      : _91.project) === null || _92 === void 0
                                    ? void 0
                                    : _92.locality_and_address) === null ||
                                _93 === void 0
                                  ? void 0
                                  : _93.address) === null || _94 === void 0
                                ? void 0
                                : _94.locality)),
                          ",\u00A0",
                          "" +
                            (listing &&
                              ((_98 =
                                (_97 =
                                  (_96 =
                                    (_95 = listing.listing_details) === null ||
                                    _95 === void 0
                                      ? void 0
                                      : _95.project) === null || _96 === void 0
                                    ? void 0
                                    : _96.locality_and_address) === null ||
                                _97 === void 0
                                  ? void 0
                                  : _97.address) === null || _98 === void 0
                                ? void 0
                                : _98.sub_region) &&
                              ((_102 =
                                (_101 =
                                  (_100 =
                                    (_99 = listing.listing_details) === null ||
                                    _99 === void 0
                                      ? void 0
                                      : _99.project) === null || _100 === void 0
                                    ? void 0
                                    : _100.locality_and_address) === null ||
                                _101 === void 0
                                  ? void 0
                                  : _101.address) === null || _102 === void 0
                                ? void 0
                                : _102.sub_region))
                        ),
                        react_1["default"].createElement(
                          "span",
                          {
                            className:
                              "rounded-sm bg-[#5C8984] px-[8px] py-[6px] text-xs uppercase text-[#fff]",
                          },
                          listing &&
                            ((_103 = listing.commercial_details) === null ||
                            _103 === void 0
                              ? void 0
                              : _103.property_purpose) &&
                            ((_104 = listing.commercial_details) === null ||
                            _104 === void 0
                              ? void 0
                              : _104.property_purpose) === "rent"
                            ? "Rental"
                            : "Sale"
                        ),
                        react_1["default"].createElement(
                          "span",
                          {
                            className:
                              "rounded-sm bg-[#EFFFF3] px-[8px] py-[6px] text-xs font-semibold uppercase text-[#6D6D6D]",
                          },
                          AvailabilityOption
                        )
                      ),
                      react_1["default"].createElement(
                        "div",
                        null,
                        react_1["default"].createElement(
                          "ul",
                          { className: "flex items-center gap-x-4" },
                          react_1["default"].createElement(
                            "li",
                            { className: "w-[76px]" },
                            react_1["default"].createElement(
                              ShareModal_1.ShareModal,
                              {
                                photos: photos[0],
                                name:
                                  (_105 = listing.listing_details) === null ||
                                  _105 === void 0
                                    ? void 0
                                    : _105.listing_name,
                                id: listingId,
                                bhk:
                                  (_107 =
                                    (_106 =
                                      listing === null || listing === void 0
                                        ? void 0
                                        : listing.listing_details) === null ||
                                    _106 === void 0
                                      ? void 0
                                      : _106.bhk) === null || _107 === void 0
                                    ? void 0
                                    : _107.name,
                                fullUrl: fullUrl,
                                price: SharePrice,
                              },
                              react_1["default"].createElement(
                                button_1.Button,
                                {
                                  type: "button",
                                  variant: "ghost",
                                  className:
                                    "flex items-center p-2 text-sm font-medium text-[#242424] hover:rounded-full hover:bg-[#FAFAF9] hover:shadow-md",
                                },
                                react_1["default"].createElement(Icon_1.Icon, {
                                  name: "LuShare",
                                  className: "mr-1 h-4 w-4",
                                }),
                                react_1["default"].createElement(
                                  "span",
                                  null,
                                  "Share"
                                )
                              )
                            )
                          ),
                          react_1["default"].createElement(
                            "li",
                            { className: "w-[111px]" },
                            react_1["default"].createElement(
                              button_1.Button,
                              {
                                type: "button",
                                variant: "ghost",
                                className:
                                  "flex items-center p-2 text-sm font-medium text-[#242424] hover:rounded-full hover:bg-[#FAFAF9] hover:shadow-md",
                                onClick: addToCompareHandler,
                              },
                              react_1["default"].createElement(Icon_1.Icon, {
                                name: "LuScale",
                                className: utils_1.cn(
                                  "mr-1 h-4 w-4",
                                  listings &&
                                    (listings === null || listings === void 0
                                      ? void 0
                                      : listings.find(function (listing) {
                                          return listing._id === listingId;
                                        })) &&
                                    "fill-green-500 text-green-500"
                                ),
                              }),
                              "Compare",
                              listings &&
                                (listings === null || listings === void 0
                                  ? void 0
                                  : listings.find(function (listing) {
                                      return listing._id === listingId;
                                    })) &&
                                "d"
                            )
                          ),
                          react_1["default"].createElement(
                            "li",
                            { className: "w-[113px]" },
                            react_1["default"].createElement(
                              button_1.Button,
                              {
                                type: "button",
                                variant: "ghost",
                                className:
                                  "flex items-center p-2 text-sm font-medium text-[#242424] hover:rounded-full hover:bg-[#FAFAF9] hover:shadow-md",
                                onClick: function () {
                                  startTransition(function () {
                                    return handleShortlist(!shortlist);
                                  });
                                },
                              },
                              react_1["default"].createElement(Icon_1.Icon, {
                                name: "LuHeart",
                                className: utils_1.cn(
                                  "mr-1 h-4 w-4",
                                  shortlist && "fill-red-500/50",
                                  shortlist && isShortlisted && "fill-red-500",
                                  !shortlist &&
                                    isShortlisted &&
                                    "fill-gray-600/10"
                                ),
                              }),
                              "Shortlist",
                              (shortlist || isShortlisted) && "ed"
                            )
                          )
                        )
                      )
                    )
                  )
                )
              ),
              react_1["default"].createElement(
                "div",
                { className: "w-auto lg:w-1/4" },
                react_1["default"].createElement(
                  "div",
                  { className: "flex justify-end" },
                  react_1["default"].createElement(
                    "div",
                    { className: "text-right" },
                    react_1["default"].createElement(
                      "h1",
                      {
                        className: "mb-1 text-xl font-semibold text-[#000000]",
                      },
                      listing &&
                        ((_108 = listing.commercial_details) === null ||
                        _108 === void 0
                          ? void 0
                          : _108.property_purpose) &&
                        ((_109 = listing.commercial_details) === null ||
                        _109 === void 0
                          ? void 0
                          : _109.property_purpose) === "rent"
                        ? "\u20B9 " +
                            ((_110 = listing.commercial_details) === null ||
                            _110 === void 0
                              ? void 0
                              : _110.monthly_rent.toLocaleString("en-IN")) +
                            "/- p.m."
                        : (
                              (_111 = listing.commercial_details) === null ||
                              _111 === void 0
                                ? void 0
                                : _111.discount_price
                            )
                          ? "\u20B9 " +
                            ((_112 = listing.commercial_details) === null ||
                            _112 === void 0
                              ? void 0
                              : _112.discount_price.toLocaleString("en-IN")) +
                            "/-"
                          : "\u20B9 " +
                            ((_113 = listing.commercial_details) === null ||
                            _113 === void 0
                              ? void 0
                              : _113.sale_considration.toLocaleString(
                                  "en-IN"
                                )) +
                            "/-"
                    ),
                    react_1["default"].createElement(
                      "p",
                      { className: "text-xs font-medium text-[#6D6D6D]" },
                      listing &&
                        ((_114 = listing.commercial_details) === null ||
                        _114 === void 0
                          ? void 0
                          : _114.property_purpose) &&
                        ((_115 = listing.commercial_details) === null ||
                        _115 === void 0
                          ? void 0
                          : _115.property_purpose) === "rent"
                        ? react_1["default"].createElement(
                            "p",
                            null,
                            react_1["default"].createElement(
                              "strong",
                              null,
                              (
                                (_116 = listing.commercial_details) === null ||
                                _116 === void 0
                                  ? void 0
                                  : _116.security_amount
                              )
                                ? "\u20B9 " +
                                    ((_117 = listing.commercial_details) ===
                                      null || _117 === void 0
                                      ? void 0
                                      : _117.security_amount.toLocaleString(
                                          "en-IN"
                                        )) +
                                    "/-"
                                : ""
                            ),
                            "\u00A0S.D."
                          )
                        : react_1["default"].createElement(
                            "p",
                            null,
                            react_1["default"].createElement(
                              "strong",
                              null,
                              "\u20B9",
                              (_118 = listing.commercial_details) === null ||
                                _118 === void 0
                                ? void 0
                                : _118.avg_rate_per_sqft.toLocaleString(
                                    "en-IN"
                                  ),
                              "/-"
                            ),
                            "\u00A0per sqft"
                          )
                    )
                  )
                )
              )
            )
          ),
          react_1["default"].createElement(
            Section_1["default"],
            { className: "pt-0 lg:pt-5" },
            react_1["default"].createElement(
              "div",
              { className: "lg:flex lg:justify-between lg:gap-4" },
              react_1["default"].createElement(
                "div",
                { className: "hidden lg:block lg:w-3/4" },
                react_1["default"].createElement(
                  "div",
                  { className: "grid h-full grid-cols-1" },
                  react_1["default"].createElement(
                    tabs_1.Tabs,
                    { defaultValue: "Photos", className: "" },
                    react_1["default"].createElement(
                      tabs_1.TabsList,
                      {
                        className:
                          "border-md relative grid grid-cols-5 border bg-transparent p-0",
                      },
                      react_1["default"].createElement(
                        tabs_1.TabsTrigger,
                        {
                          value: "Photos",
                          className:
                            "flex h-9 gap-2 border border-transparent bg-transparent font-medium text-[#6D6D6D] data-[state=active]:bg-[#000000] data-[state=active]:font-semibold data-[state=active]:text-[#fff] data-[state=active]:shadow-none md:text-sm",
                        },
                        react_1["default"].createElement(Icon_1.Icon, {
                          name: "FaPhotoVideo",
                          className: "",
                        }),
                        react_1["default"].createElement("span", null, "Photos")
                      ),
                      react_1["default"].createElement(
                        tabs_1.TabsTrigger,
                        {
                          value: "Videos",
                          className:
                            "flex h-9 gap-2 border-l  border-border bg-transparent font-medium text-[#6D6D6D] data-[state=active]:bg-[#000000] data-[state=active]:font-semibold data-[state=active]:text-[#fff] data-[state=active]:shadow-none md:text-sm",
                        },
                        react_1["default"].createElement(Icon_1.Icon, {
                          name: "LuVideo",
                        }),
                        react_1["default"].createElement("span", null, "Video")
                      ),
                      react_1["default"].createElement(
                        tabs_1.TabsTrigger,
                        {
                          value: "VR-tour",
                          className:
                            "flex h-9 gap-2 border-l  border-border bg-transparent font-medium text-[#6D6D6D] data-[state=active]:bg-[#000000] data-[state=active]:font-semibold data-[state=active]:text-[#fff] data-[state=active]:shadow-none md:text-sm",
                        },
                        react_1["default"].createElement(Icon_1.Icon, {
                          name: "FaVimeoSquare",
                        }),
                        react_1["default"].createElement(
                          "span",
                          null,
                          "VR tour"
                        )
                      ),
                      react_1["default"].createElement(
                        tabs_1.TabsTrigger,
                        {
                          value: "complex",
                          className:
                            "flex h-9 gap-2 border-l  border-border bg-transparent font-medium text-[#6D6D6D] data-[state=active]:bg-[#000000] data-[state=active]:font-semibold data-[state=active]:text-[#fff] data-[state=active]:shadow-none md:text-sm",
                        },
                        react_1["default"].createElement(Icon_1.Icon, {
                          name: "LuBuilding",
                        }),
                        " ",
                        react_1["default"].createElement(
                          "span",
                          null,
                          "Complex"
                        )
                      ),
                      react_1["default"].createElement(
                        tabs_1.TabsTrigger,
                        {
                          value: "Plans",
                          className:
                            "flex h-9 gap-2 border-l  border-border bg-transparent font-medium text-[#6D6D6D] data-[state=active]:bg-[#000000] data-[state=active]:font-semibold data-[state=active]:text-[#fff] data-[state=active]:shadow-none md:text-sm",
                        },
                        react_1["default"].createElement(Icon_1.Icon, {
                          name: "LuLayoutGrid",
                        }),
                        react_1["default"].createElement("span", null, "Plans")
                      )
                    ),
                    react_1["default"].createElement(
                      tabs_1.TabsContent,
                      { value: "Photos", className: "" },
                      react_1["default"].createElement(
                        CarouselProjectDetails_1["default"],
                        { slides: photos && photos, options: OPTIONS }
                      )
                    ),
                    react_1["default"].createElement(
                      tabs_1.TabsContent,
                      { value: "Videos" },
                      react_1["default"].createElement(
                        "div",
                        { className: "grid h-full grid-cols-1" },
                        isYouTubeVideo
                          ? react_1["default"].createElement("iframe", {
                              src:
                                "https://www.youtube.com/embed/" +
                                (listing && isYouTubeVideo),
                              name: "TOUR NAME",
                              width: "100%",
                              height: "750px",
                              allow:
                                "fullscreen; accelerometer; gyroscope; magnetometer; vr",
                            })
                          : video &&
                              react_1["default"].createElement("video", {
                                controls: true,
                                src:
                                  "https://cdn.rezide.in/images/" +
                                  (listing && video) +
                                  ".mp4",
                                width: "100%",
                                height: "100%",
                              })
                      )
                    ),
                    react_1["default"].createElement(
                      tabs_1.TabsContent,
                      { value: "VR-tour" },
                      listing && listing.vrTour
                        ? react_1["default"].createElement("iframe", {
                            src: "" + listing.vrTour,
                            name: "TOUR NAME",
                            width: "100%",
                            height: "100%",
                            allow:
                              "fullscreen; accelerometer; gyroscope; magnetometer; vr",
                            style: { height: "700px" },
                          })
                        : ""
                    ),
                    react_1["default"].createElement(
                      tabs_1.TabsContent,
                      { value: "complex" },
                      react_1["default"].createElement(
                        CarouselProjectDetails_1["default"],
                        {
                          slides: listing && complexImages ? complexImages : [],
                          options: OPTIONS,
                        }
                      )
                    ),
                    react_1["default"].createElement(
                      tabs_1.TabsContent,
                      { value: "Plans" },
                      react_1["default"].createElement(
                        CarouselProjectDetails_1["default"],
                        {
                          slides: listing && plansImages ? plansImages : [],
                          options: OPTIONS,
                        }
                      )
                    )
                  )
                )
              ),
              react_1["default"].createElement(
                "div",
                {
                  id: "key",
                  className: utils_1.cn("block pt-4 lg:hidden lg:pt-0"),
                },
                react_1["default"].createElement(
                  "div",
                  { className: "mb-2 block p-2 lg:hidden" },
                  react_1["default"].createElement(SectionTitle_1["default"], {
                    title: "Key Features",
                    className: "text-sm uppercase",
                  })
                ),
                react_1["default"].createElement(
                  card_1.Card,
                  { className: "shadow-md before:blur-3xl" },
                  react_1["default"].createElement(
                    card_1.CardContent,
                    null,
                    react_1["default"].createElement(
                      "ul",
                      { className: "list-none space-y-2.5 pr-5 pt-4" },
                      listing &&
                        listing["key_features"] &&
                        listing["key_features"].length > 0 &&
                        listing["key_features"].map(function (item, index) {
                          return react_1["default"].createElement(
                            "li",
                            {
                              key: index,
                              className:
                                "flex gap-2 text-sm font-normal text-[#242424]",
                            },
                            react_1["default"].createElement(Icon_1.Icon, {
                              name: "LuMinus",
                              className: "h-4 w-4 fill-black",
                            }),
                            react_1["default"].createElement("span", null, item)
                          );
                        })
                    )
                  )
                )
              ),
              react_1["default"].createElement(
                "div",
                {
                  id: "visit",
                  className: utils_1.cn("block pt-4 lg:hidden lg:pt-0"),
                },
                react_1["default"].createElement(
                  "div",
                  { className: "mb-2 block p-2 lg:hidden" },
                  react_1["default"].createElement(SectionTitle_1["default"], {
                    title: "Visit Details",
                    className: "text-sm uppercase",
                  })
                ),
                react_1["default"].createElement(
                  card_1.Card,
                  { className: "shadow-md before:blur-3xl" },
                  react_1["default"].createElement(
                    card_1.CardContent,
                    null,
                    react_1["default"].createElement(
                      "div",
                      { className: "my-2 grid grid-cols-2 gap-4 pt-4" },
                      react_1["default"].createElement(
                        "div",
                        { className: "border-b border-[#BDBDBD]" },
                        react_1["default"].createElement(
                          "h3",
                          {
                            className:
                              "mb-2 text-sm font-normal text-[#6D6D6D] md:text-sm",
                          },
                          "Available From"
                        ),
                        react_1["default"].createElement(
                          "p",
                          { className: "text-sm font-normal text-[#242424]" },
                          "09 Jan 2024"
                        )
                      ),
                      react_1["default"].createElement(
                        "div",
                        { className: "border-b border-[#BDBDBD]" },
                        react_1["default"].createElement(
                          "h3",
                          {
                            className:
                              "mb-2 text-sm font-normal text-[#6D6D6D] md:text-sm",
                          },
                          "Visit Days"
                        ),
                        react_1["default"].createElement(
                          "p",
                          { className: "text-sm font-normal text-[#242424]" },
                          "Weekdays"
                        )
                      ),
                      react_1["default"].createElement(
                        "div",
                        { className: "border-b border-[#BDBDBD]" },
                        react_1["default"].createElement(
                          "h3",
                          {
                            className:
                              "mb-2 text-sm font-normal text-[#6D6D6D] md:text-sm",
                          },
                          "Visit Timings"
                        ),
                        react_1["default"].createElement(
                          "p",
                          { className: "text-sm font-normal text-[#242424]" },
                          "8am - 7pm"
                        )
                      ),
                      react_1["default"].createElement(
                        "div",
                        { className: "border-b border-[#BDBDBD]" },
                        react_1["default"].createElement(
                          "h3",
                          {
                            className:
                              "mb-2 text-sm font-normal text-[#6D6D6D] md:text-sm",
                          },
                          "Showing Status"
                        ),
                        react_1["default"].createElement(
                          "p",
                          { className: "text-sm font-normal text-[#242424]" },
                          "Vacant w/o keys"
                        )
                      )
                    )
                  )
                )
              ),
              react_1["default"].createElement(
                "div",
                { className: "w-auto lg:w-1/4 " },
                react_1["default"].createElement(
                  "div",
                  { className: "grid h-full grid-cols-1 gap-3" },
                  react_1["default"].createElement(
                    card_1.Card,
                    {
                      className:
                        "hidden items-center rounded-xl border border-[#BDBDBD] bg-[#FAFAF9] p-4 lg:grid ",
                    },
                    react_1["default"].createElement(
                      "div",
                      { className: "flex items-center justify-between" },
                      react_1["default"].createElement(
                        "h2",
                        {
                          className:
                            "text-base font-semibold uppercase text-[#000000]",
                        },
                        "Key features"
                      ),
                      react_1["default"].createElement(
                        button_1.Button,
                        {
                          variant: "outline",
                          className: " flex gap-2 bg-[#fff] text-xs",
                          onClick: handleClick,
                          disabled: downloading,
                        },
                        react_1["default"].createElement(Icon_1.Icon, {
                          name: "LuFile",
                        }),
                        react_1["default"].createElement(
                          "span",
                          null,
                          downloading ? "Downloading..." : "Brochure"
                        )
                      )
                    ),
                    react_1["default"].createElement(separator_1.Separator, {
                      className: "mt-4",
                    }),
                    react_1["default"].createElement(
                      "div",
                      { className: "mt-5 h-[200px] " },
                      react_1["default"].createElement(
                        scroll_area_1.ScrollArea,
                        { className: "h-[200px]" },
                        react_1["default"].createElement(
                          "ul",
                          { className: "list-none space-y-2.5 pr-5" },
                          listing &&
                            listing["key_features"] &&
                            listing["key_features"].length > 0 &&
                            listing["key_features"].map(function (item, index) {
                              return react_1["default"].createElement(
                                "li",
                                {
                                  key: index,
                                  className:
                                    "flex gap-2 text-sm font-normal text-[#242424]",
                                },
                                react_1["default"].createElement(Icon_1.Icon, {
                                  name: "LuMinus",
                                  className: "h-4 w-4 fill-black",
                                }),
                                react_1["default"].createElement(
                                  "span",
                                  null,
                                  item
                                )
                              );
                            })
                        )
                      )
                    ),
                    react_1["default"].createElement(separator_1.Separator, {
                      className: "my-4",
                    }),
                    react_1["default"].createElement(
                      "div",
                      { className: "flex items-center justify-between" },
                      react_1["default"].createElement(
                        "div",
                        { className: "grid text-sm text-muted-foreground" },
                        react_1["default"].createElement(
                          "span",
                          { className: "flex justify-start" },
                          "Listing Date"
                        ),
                        react_1["default"].createElement(
                          "span",
                          {
                            className:
                              "flex justify-start font-semibold text-primary",
                          },
                          listing &&
                            (listing === null || listing === void 0
                              ? void 0
                              : listing.createdAt)
                            ? "" +
                                new Date(
                                  listing === null || listing === void 0
                                    ? void 0
                                    : listing.createdAt
                                ).toLocaleDateString("en-US", {
                                  day: "2-digit",
                                  month: "short",
                                  year: "numeric",
                                })
                            : "NA"
                        )
                      ),
                      react_1["default"].createElement(
                        "div",
                        {
                          className:
                            "grid justify-end gap-x-2 text-sm text-muted-foreground",
                        },
                        react_1["default"].createElement(
                          "span",
                          { className: "flex justify-end" },
                          "Last Updated"
                        ),
                        react_1["default"].createElement(
                          "span",
                          {
                            className:
                              "flex justify-end font-semibold text-primary",
                          },
                          listing &&
                            (listing === null || listing === void 0
                              ? void 0
                              : listing.updatedAt)
                            ? "" +
                                new Date(
                                  listing === null || listing === void 0
                                    ? void 0
                                    : listing.updatedAt
                                ).toLocaleDateString("en-US", {
                                  day: "2-digit",
                                  month: "short",
                                  year: "numeric",
                                })
                            : "NA"
                        )
                      )
                    )
                  ),
                  react_1["default"].createElement(
                    card_1.Card,
                    {
                      className:
                        "hidden items-end rounded-xl border border-[#BDBDBD] bg-[#FAFAF9] p-4 lg:grid",
                    },
                    react_1["default"].createElement(
                      "h2",
                      {
                        className:
                          "text-base font-semibold uppercase text-[#000000]",
                      },
                      "Visit Details"
                    ),
                    react_1["default"].createElement(
                      "div",
                      { className: "my-5 grid grid-cols-2 gap-4" },
                      react_1["default"].createElement(
                        "div",
                        { className: "border-b border-[#BDBDBD]" },
                        react_1["default"].createElement(
                          "h3",
                          {
                            className:
                              "mb-2 text-sm font-normal text-[#6D6D6D] md:text-sm",
                          },
                          "Available From"
                        ),
                        react_1["default"].createElement(
                          "p",
                          { className: "text-sm font-normal text-[#242424]" },
                          "09 Jan 2024"
                        )
                      ),
                      react_1["default"].createElement(
                        "div",
                        { className: "border-b border-[#BDBDBD]" },
                        react_1["default"].createElement(
                          "h3",
                          {
                            className:
                              "mb-2 text-sm font-normal text-[#6D6D6D] md:text-sm",
                          },
                          "Visit Days"
                        ),
                        react_1["default"].createElement(
                          "p",
                          { className: "text-sm font-normal text-[#242424]" },
                          "Weekdays"
                        )
                      ),
                      react_1["default"].createElement(
                        "div",
                        { className: "border-b border-[#BDBDBD]" },
                        react_1["default"].createElement(
                          "h3",
                          {
                            className:
                              "mb-2 text-sm font-normal text-[#6D6D6D] md:text-sm",
                          },
                          "Visit Timings"
                        ),
                        react_1["default"].createElement(
                          "p",
                          { className: "text-sm font-normal text-[#242424]" },
                          "8am - 7pm"
                        )
                      ),
                      react_1["default"].createElement(
                        "div",
                        { className: "border-b border-[#BDBDBD]" },
                        react_1["default"].createElement(
                          "h3",
                          {
                            className:
                              "mb-2 text-sm font-normal text-[#6D6D6D] md:text-sm",
                          },
                          "Showing Status"
                        ),
                        react_1["default"].createElement(
                          "p",
                          { className: "text-sm font-normal text-[#242424]" },
                          "Vacant w/o keys"
                        )
                      )
                    ),
                    react_1["default"].createElement(
                      "div",
                      { className: "flex items-center gap-4" },
                      react_1["default"].createElement(
                        button_1.Button,
                        {
                          asChild: true,
                          variant: "outline",
                          className: "hidden w-full bg-[#fff] text-xs lg:flex",
                        },
                        react_1["default"].createElement(
                          link_1["default"],
                          { href: "#" },
                          "Make an offer"
                        )
                      ),
                      react_1["default"].createElement(
                        ScheduleModal_1.ScheduleModal,
                        null,
                        react_1["default"].createElement(
                          button_1.Button,
                          {
                            variant: "outline",
                            className:
                              "hidden w-full bg-[#fff] text-xs lg:flex",
                          },
                          "Request Visit"
                        )
                      )
                    )
                  ),
                  react_1["default"].createElement(
                    "div",
                    { id: "brokers", className: utils_1.cn("pt-4 lg:pt-0") },
                    react_1["default"].createElement(
                      card_1.Card,
                      {
                        className:
                          "block rounded-xl bg-[#FAFAF9] shadow-md before:blur-3xl lg:hidden",
                      },
                      react_1["default"].createElement(
                        card_1.CardHeader,
                        { className: "p-3" },
                        react_1["default"].createElement(
                          card_1.CardTitle,
                          null,
                          react_1["default"].createElement(
                            "div",
                            { className: "flex items-center justify-between " },
                            react_1["default"].createElement(
                              "div",
                              { className: "flex gap-4" },
                              react_1["default"].createElement(
                                "div",
                                null,
                                react_1["default"].createElement(
                                  avatar_1.Avatar,
                                  null,
                                  brokerImage
                                    ? react_1["default"].createElement(
                                        image_1["default"],
                                        {
                                          src: brokerImage,
                                          alt: "",
                                          fill: true,
                                          priority: true,
                                          crossOrigin: "anonymous",
                                          className:
                                            "h-full w-full object-cover",
                                        }
                                      )
                                    : react_1["default"].createElement(
                                        avatar_1.AvatarFallback,
                                        null,
                                        broker &&
                                          broker.agent !== null &&
                                          broker.agent !== undefined
                                          ? "" +
                                              ((_119 =
                                                broker === null ||
                                                broker === void 0
                                                  ? void 0
                                                  : broker.agent) === null ||
                                              _119 === void 0
                                                ? void 0
                                                : _119.fname.charAt(0)) +
                                              ((_120 =
                                                broker === null ||
                                                broker === void 0
                                                  ? void 0
                                                  : broker.agent) === null ||
                                              _120 === void 0
                                                ? void 0
                                                : _120.lname.charAt(0))
                                          : "" +
                                              ((_121 =
                                                broker === null ||
                                                broker === void 0
                                                  ? void 0
                                                  : broker.manager) === null ||
                                              _121 === void 0
                                                ? void 0
                                                : _121.fname.charAt(0)) +
                                              ((_122 =
                                                broker === null ||
                                                broker === void 0
                                                  ? void 0
                                                  : broker.manager) === null ||
                                              _122 === void 0
                                                ? void 0
                                                : _122.lname.charAt(0))
                                      )
                                )
                              ),
                              react_1["default"].createElement(
                                "div",
                                null,
                                react_1["default"].createElement(
                                  "h3",
                                  {
                                    className:
                                      "text-base font-semibold text-[#242424]",
                                  },
                                  broker &&
                                    broker.agent !== null &&
                                    broker.agent !== undefined
                                    ? "" +
                                        (((_124 =
                                          (_123 =
                                            broker === null || broker === void 0
                                              ? void 0
                                              : broker.agent) === null ||
                                          _123 === void 0
                                            ? void 0
                                            : _123.salutation) === null ||
                                        _124 === void 0
                                          ? void 0
                                          : _124.label) +
                                          " " +
                                          ((_125 =
                                            broker === null || broker === void 0
                                              ? void 0
                                              : broker.agent) === null ||
                                          _125 === void 0
                                            ? void 0
                                            : _125.fname) +
                                          " " +
                                          ((_126 =
                                            broker === null || broker === void 0
                                              ? void 0
                                              : broker.agent) === null ||
                                          _126 === void 0
                                            ? void 0
                                            : _126.lname))
                                    : "" +
                                        (((_128 =
                                          (_127 =
                                            broker === null || broker === void 0
                                              ? void 0
                                              : broker.manager) === null ||
                                          _127 === void 0
                                            ? void 0
                                            : _127.salutation) === null ||
                                        _128 === void 0
                                          ? void 0
                                          : _128.label) +
                                          " " +
                                          ((_129 =
                                            broker === null || broker === void 0
                                              ? void 0
                                              : broker.manager) === null ||
                                          _129 === void 0
                                            ? void 0
                                            : _129.fname) +
                                          " " +
                                          ((_130 =
                                            broker === null || broker === void 0
                                              ? void 0
                                              : broker.manager) === null ||
                                          _130 === void 0
                                            ? void 0
                                            : _130.lname))
                                ),
                                react_1["default"].createElement(
                                  "p",
                                  {
                                    className:
                                      "text-xs font-medium text-[#6D6D6D]",
                                  },
                                  "Listing broker"
                                )
                              )
                            )
                          )
                        )
                      ),
                      react_1["default"].createElement(
                        BrokerForm_1["default"],
                        {
                          firstname:
                            "" +
                            (userInfo
                              ? (_131 =
                                  userInfo === null || userInfo === void 0
                                    ? void 0
                                    : userInfo.data) === null || _131 === void 0
                                ? void 0
                                : _131.firstname
                              : ""),
                          lastname:
                            "" +
                            (userInfo
                              ? (_132 =
                                  userInfo === null || userInfo === void 0
                                    ? void 0
                                    : userInfo.data) === null || _132 === void 0
                                ? void 0
                                : _132.lastname
                              : ""),
                          phone:
                            "" +
                            (userInfo
                              ? (_133 =
                                  userInfo === null || userInfo === void 0
                                    ? void 0
                                    : userInfo.data) === null || _133 === void 0
                                ? void 0
                                : _133.phone
                              : ""),
                          agentEmail:
                            broker &&
                            broker.agent !== null &&
                            broker.agent !== undefined
                              ? "" +
                                ((_134 =
                                  broker === null || broker === void 0
                                    ? void 0
                                    : broker.agent) === null || _134 === void 0
                                  ? void 0
                                  : _134.email)
                              : "" +
                                ((_135 =
                                  broker === null || broker === void 0
                                    ? void 0
                                    : broker.manager) === null ||
                                _135 === void 0
                                  ? void 0
                                  : _135.email),
                        }
                      )
                    )
                  )
                )
              )
            )
          ),
          react_1["default"].createElement(
            Section_1["default"],
            { className: "pt-0 lg:pt-10" },
            react_1["default"].createElement(
              "div",
              { className: "lg:flex lg:justify-between lg:gap-4" },
              react_1["default"].createElement(
                "div",
                { className: "hidden lg:block lg:w-3/4" },
                react_1["default"].createElement(
                  tabs_1.Tabs,
                  { defaultValue: "Property", className: "" },
                  react_1["default"].createElement(
                    "div",
                    { className: "grid h-full w-full grid-cols-1 gap-4" },
                    react_1["default"].createElement(
                      tabs_1.Tabs,
                      { defaultValue: "property", className: "" },
                      react_1["default"].createElement(
                        tabs_1.TabsList,
                        {
                          className:
                            "border-md relative grid grid-cols-5 border bg-transparent p-0",
                        },
                        react_1["default"].createElement(
                          tabs_1.TabsTrigger,
                          {
                            value: "property",
                            className:
                              "flex h-9 gap-2 border  border-transparent bg-transparent px-[20px] py-[8px] font-medium text-[#6D6D6D] data-[state=active]:bg-[#000000] data-[state=active]:font-semibold data-[state=active]:text-[#fff] data-[state=active]:shadow-none md:text-sm",
                          },
                          listing &&
                            ((_137 =
                              (_136 = listing.listing_details) === null ||
                              _136 === void 0
                                ? void 0
                                : _136.unit_no) === null || _137 === void 0
                              ? void 0
                              : _137.combineWith)
                            ? react_1["default"].createElement(
                                dropdown_menu_1.DropdownMenu,
                                null,
                                react_1["default"].createElement(
                                  dropdown_menu_1.DropdownMenuTrigger,
                                  { asChild: true },
                                  react_1["default"].createElement(
                                    "div",
                                    {
                                      className:
                                        "flex w-full cursor-pointer items-center justify-center gap-1",
                                    },
                                    react_1["default"].createElement(
                                      "span",
                                      null,
                                      "Property"
                                    ),
                                    react_1["default"].createElement(
                                      Icon_1.Icon,
                                      { name: "LuChevronDown" }
                                    )
                                  )
                                ),
                                react_1["default"].createElement(
                                  dropdown_menu_1.DropdownMenuContent,
                                  { className: "w-40" },
                                  react_1["default"].createElement(
                                    tabs_1.TabsTrigger,
                                    {
                                      value: "property",
                                      className:
                                        "flex h-9 gap-2 border  border-transparent bg-transparent font-medium text-[#6D6D6D] data-[state=active]:bg-[#000000] data-[state=active]:font-semibold data-[state=active]:text-[#fff] data-[state=active]:shadow-none md:w-full md:px-[5px] md:py-[8px] md:text-sm",
                                    },
                                    configuration[
                                      listing.listing_details.unit_no.config_id
                                    ].config_name
                                  ),
                                  combineWidth &&
                                    combineWidth.map(function (item, index) {
                                      var _a, _b;
                                      return react_1["default"].createElement(
                                        tabs_1.TabsTrigger,
                                        {
                                          key: index,
                                          value:
                                            (_a =
                                              configuration[
                                                item.data.config_id
                                              ]) === null || _a === void 0
                                              ? void 0
                                              : _a.config_name,
                                          className:
                                            "flex h-9 gap-2 border  border-transparent bg-transparent font-medium text-[#6D6D6D] data-[state=active]:bg-[#000000] data-[state=active]:font-semibold data-[state=active]:text-[#fff] data-[state=active]:shadow-none md:w-full md:px-[5px] md:py-[8px] md:text-sm",
                                        },
                                        (_b =
                                          configuration[
                                            item.data.config_id
                                          ]) === null || _b === void 0
                                          ? void 0
                                          : _b.config_name
                                      );
                                    })
                                )
                              )
                            : react_1["default"].createElement(
                                "span",
                                null,
                                "Property"
                              )
                        ),
                        react_1["default"].createElement(
                          tabs_1.TabsTrigger,
                          {
                            value: "dimensions",
                            className:
                              "flex h-9 gap-2 border  border-transparent bg-transparent px-[20px] py-[8px] font-medium text-[#6D6D6D] data-[state=active]:bg-[#000000] data-[state=active]:font-semibold data-[state=active]:text-[#fff] data-[state=active]:shadow-none md:text-sm",
                          },
                          listing && listing.listing_details.unit_no.combineWith
                            ? react_1["default"].createElement(
                                dropdown_menu_1.DropdownMenu,
                                null,
                                react_1["default"].createElement(
                                  dropdown_menu_1.DropdownMenuTrigger,
                                  { asChild: true },
                                  react_1["default"].createElement(
                                    "div",
                                    {
                                      className:
                                        "flex w-full cursor-pointer items-center justify-center gap-1",
                                    },
                                    react_1["default"].createElement(
                                      "span",
                                      null,
                                      "Dimensions"
                                    ),
                                    react_1["default"].createElement(
                                      Icon_1.Icon,
                                      { name: "LuChevronDown" }
                                    )
                                  )
                                ),
                                react_1["default"].createElement(
                                  dropdown_menu_1.DropdownMenuContent,
                                  { className: "w-40" },
                                  react_1["default"].createElement(
                                    tabs_1.TabsTrigger,
                                    {
                                      value: "dimensions",
                                      className:
                                        "flex h-9 gap-2 border  border-transparent bg-transparent font-medium text-[#6D6D6D] data-[state=active]:bg-[#000000] data-[state=active]:font-semibold data-[state=active]:text-[#fff] data-[state=active]:shadow-none md:w-full md:px-[5px] md:py-[8px] md:text-sm",
                                    },
                                    configuration[
                                      listing.listing_details.unit_no.config_id
                                    ].config_name
                                  ),
                                  combineWidth &&
                                    combineWidth.map(function (item, index) {
                                      var _a;
                                      return react_1["default"].createElement(
                                        tabs_1.TabsTrigger,
                                        {
                                          key: index,
                                          value: "dimensions-" + index,
                                          className:
                                            "flex h-9 gap-2 border  border-transparent bg-transparent font-medium text-[#6D6D6D] data-[state=active]:bg-[#000000] data-[state=active]:font-semibold data-[state=active]:text-[#fff] data-[state=active]:shadow-none md:w-full md:px-[5px] md:py-[8px] md:text-sm",
                                        },
                                        (_a =
                                          configuration[
                                            item.data.config_id
                                          ]) === null || _a === void 0
                                          ? void 0
                                          : _a.config_name
                                      );
                                    })
                                )
                              )
                            : react_1["default"].createElement(
                                "span",
                                null,
                                "Dimensions"
                              )
                        ),
                        react_1["default"].createElement(
                          tabs_1.TabsTrigger,
                          {
                            value: "amenities",
                            className:
                              "flex h-9 gap-2 border-l  border-border bg-transparent px-[20px] py-[8px] font-medium text-[#6D6D6D] data-[state=active]:bg-[#000000] data-[state=active]:font-semibold data-[state=active]:text-[#fff] data-[state=active]:shadow-none md:text-sm",
                          },
                          "Amenities"
                        ),
                        react_1["default"].createElement(
                          tabs_1.TabsTrigger,
                          {
                            value: "project",
                            className:
                              "flex h-9 gap-2 border-l  border-border bg-transparent px-[20px] py-[8px] font-medium text-[#6D6D6D] data-[state=active]:bg-[#000000] data-[state=active]:font-semibold data-[state=active]:text-[#fff] data-[state=active]:shadow-none md:text-sm",
                          },
                          "Project"
                        ),
                        react_1["default"].createElement(
                          tabs_1.TabsTrigger,
                          {
                            value: "locality",
                            className:
                              "flex h-9 gap-2 border-l  border-border bg-transparent px-[20px] py-[8px] font-medium text-[#6D6D6D] data-[state=active]:bg-[#000000] data-[state=active]:font-semibold data-[state=active]:text-[#fff] data-[state=active]:shadow-none md:text-sm",
                          },
                          "Locality"
                        )
                      ),
                      react_1["default"].createElement(
                        tabs_1.TabsContent,
                        { value: "property" },
                        react_1["default"].createElement(
                          PropertyCard_1["default"],
                          {
                            data: listing,
                            configuration:
                              configuration[
                                (_139 =
                                  (_138 = listing.listing_details) === null ||
                                  _138 === void 0
                                    ? void 0
                                    : _138.unit_no) === null || _139 === void 0
                                  ? void 0
                                  : _139.config_id
                              ],
                          }
                        )
                      ),
                      combineWidth &&
                        combineWidth.map(function (item, index) {
                          return react_1["default"].createElement(
                            tabs_1.TabsContent,
                            {
                              value:
                                configuration[item.data.config_id].config_name,
                              key: index,
                            },
                            react_1["default"].createElement(
                              PropertyCard_1["default"],
                              {
                                data: listing,
                                configuration:
                                  configuration[item.data.config_id],
                              }
                            )
                          );
                        }),
                      react_1["default"].createElement(
                        tabs_1.TabsContent,
                        { value: "dimensions" },
                        react_1["default"].createElement(
                          DimensionCard_1["default"],
                          {
                            data: listing,
                            configuration:
                              configuration[
                                (_141 =
                                  (_140 = listing.listing_details) === null ||
                                  _140 === void 0
                                    ? void 0
                                    : _140.unit_no) === null || _141 === void 0
                                  ? void 0
                                  : _141.config_id
                              ],
                          }
                        )
                      ),
                      combineWidth &&
                        combineWidth.map(function (item, index) {
                          return react_1["default"].createElement(
                            tabs_1.TabsContent,
                            { value: "dimensions-" + index, key: index },
                            react_1["default"].createElement(
                              DimensionCard_1["default"],
                              {
                                data: listing,
                                configuration:
                                  configuration[item.data.config_id],
                              }
                            )
                          );
                        }),
                      react_1["default"].createElement(
                        tabs_1.TabsContent,
                        { value: "amenities" },
                        react_1["default"].createElement(
                          AmenitiesCard_1["default"],
                          { data: listing }
                        )
                      ),
                      react_1["default"].createElement(
                        tabs_1.TabsContent,
                        { value: "project" },
                        react_1["default"].createElement(
                          ProjectTabCard_1["default"],
                          { data: listing }
                        )
                      ),
                      react_1["default"].createElement(
                        tabs_1.TabsContent,
                        { value: "locality" },
                        react_1["default"].createElement(
                          LocalityCard_1["default"],
                          { data: listing }
                        )
                      )
                    )
                  )
                )
              ),
              react_1["default"].createElement(
                "div",
                {
                  className:
                    "grid w-auto grid-cols-1 gap-4 pt-4 lg:w-1/4 lg:pt-0",
                },
                react_1["default"].createElement(
                  "div",
                  { className: "block p-2 lg:hidden" },
                  react_1["default"].createElement(SectionTitle_1["default"], {
                    title: "About Project",
                    className: "text-sm uppercase",
                  })
                ),
                react_1["default"].createElement(ProjectCard_1.ProjectCard, {
                  projectID:
                    listing &&
                    ((_142 = listing.listing_details) === null ||
                    _142 === void 0
                      ? void 0
                      : _142.project)
                      ? (_144 =
                          (_143 = listing.listing_details) === null ||
                          _143 === void 0
                            ? void 0
                            : _143.project) === null || _144 === void 0
                        ? void 0
                        : _144._id
                      : "",
                  show: true,
                }),
                react_1["default"].createElement(
                  card_1.Card,
                  { className: "hidden rounded-xl bg-[#FAFAF9] lg:block" },
                  react_1["default"].createElement(
                    card_1.CardHeader,
                    { className: "p-3" },
                    react_1["default"].createElement(
                      card_1.CardTitle,
                      null,
                      react_1["default"].createElement(
                        "div",
                        { className: "flex items-center justify-between " },
                        react_1["default"].createElement(
                          "div",
                          { className: "flex gap-4" },
                          react_1["default"].createElement(
                            "div",
                            null,
                            react_1["default"].createElement(
                              avatar_1.Avatar,
                              null,
                              brokerImage
                                ? react_1["default"].createElement(
                                    image_1["default"],
                                    {
                                      src: brokerImage,
                                      alt: "",
                                      fill: true,
                                      priority: true,
                                      crossOrigin: "anonymous",
                                      className: "h-full w-full object-cover",
                                    }
                                  )
                                : react_1["default"].createElement(
                                    avatar_1.AvatarFallback,
                                    null,
                                    broker &&
                                      broker.agent !== null &&
                                      broker.agent !== undefined
                                      ? "" +
                                          ((_145 =
                                            broker === null || broker === void 0
                                              ? void 0
                                              : broker.agent) === null ||
                                          _145 === void 0
                                            ? void 0
                                            : _145.fname.charAt(0)) +
                                          ((_146 =
                                            broker === null || broker === void 0
                                              ? void 0
                                              : broker.agent) === null ||
                                          _146 === void 0
                                            ? void 0
                                            : _146.lname.charAt(0))
                                      : "" +
                                          ((_147 =
                                            broker === null || broker === void 0
                                              ? void 0
                                              : broker.manager) === null ||
                                          _147 === void 0
                                            ? void 0
                                            : _147.fname.charAt(0)) +
                                          ((_148 =
                                            broker === null || broker === void 0
                                              ? void 0
                                              : broker.manager) === null ||
                                          _148 === void 0
                                            ? void 0
                                            : _148.lname.charAt(0))
                                  )
                            )
                          ),
                          react_1["default"].createElement(
                            "div",
                            null,
                            react_1["default"].createElement(
                              "h3",
                              {
                                className:
                                  "text-base font-semibold text-[#242424]",
                              },
                              broker &&
                                broker.agent !== null &&
                                broker.agent !== undefined
                                ? "" +
                                    (((_150 =
                                      (_149 =
                                        broker === null || broker === void 0
                                          ? void 0
                                          : broker.agent) === null ||
                                      _149 === void 0
                                        ? void 0
                                        : _149.salutation) === null ||
                                    _150 === void 0
                                      ? void 0
                                      : _150.label) +
                                      " " +
                                      ((_151 =
                                        broker === null || broker === void 0
                                          ? void 0
                                          : broker.agent) === null ||
                                      _151 === void 0
                                        ? void 0
                                        : _151.fname) +
                                      " " +
                                      ((_152 =
                                        broker === null || broker === void 0
                                          ? void 0
                                          : broker.agent) === null ||
                                      _152 === void 0
                                        ? void 0
                                        : _152.lname))
                                : "" +
                                    (((_154 =
                                      (_153 =
                                        broker === null || broker === void 0
                                          ? void 0
                                          : broker.manager) === null ||
                                      _153 === void 0
                                        ? void 0
                                        : _153.salutation) === null ||
                                    _154 === void 0
                                      ? void 0
                                      : _154.label) +
                                      " " +
                                      ((_155 =
                                        broker === null || broker === void 0
                                          ? void 0
                                          : broker.manager) === null ||
                                      _155 === void 0
                                        ? void 0
                                        : _155.fname) +
                                      " " +
                                      ((_156 =
                                        broker === null || broker === void 0
                                          ? void 0
                                          : broker.manager) === null ||
                                      _156 === void 0
                                        ? void 0
                                        : _156.lname))
                            ),
                            react_1["default"].createElement(
                              "p",
                              {
                                className: "text-xs font-medium text-[#6D6D6D]",
                              },
                              "Listing broker"
                            )
                          )
                        )
                      )
                    )
                  ),
                  react_1["default"].createElement(BrokerForm_1["default"], {
                    firstname:
                      "" +
                      (userInfo
                        ? (_157 =
                            userInfo === null || userInfo === void 0
                              ? void 0
                              : userInfo.data) === null || _157 === void 0
                          ? void 0
                          : _157.firstname
                        : ""),
                    lastname:
                      "" +
                      (userInfo
                        ? (_158 =
                            userInfo === null || userInfo === void 0
                              ? void 0
                              : userInfo.data) === null || _158 === void 0
                          ? void 0
                          : _158.lastname
                        : ""),
                    phone:
                      "" +
                      (userInfo
                        ? (_159 =
                            userInfo === null || userInfo === void 0
                              ? void 0
                              : userInfo.data) === null || _159 === void 0
                          ? void 0
                          : _159.phone
                        : ""),
                    agentEmail:
                      broker &&
                      broker.agent !== null &&
                      broker.agent !== undefined
                        ? "" +
                          ((_160 =
                            broker === null || broker === void 0
                              ? void 0
                              : broker.agent) === null || _160 === void 0
                            ? void 0
                            : _160.email)
                        : "" +
                          ((_161 =
                            broker === null || broker === void 0
                              ? void 0
                              : broker.manager) === null || _161 === void 0
                            ? void 0
                            : _161.email),
                  })
                )
              )
            )
          ),
          react_1["default"].createElement(
            "div",
            {
              id: "property",
              className: utils_1.cn(
                "container mx-auto block px-2 pt-4 md:px-8 lg:hidden lg:pt-0"
              ),
            },
            react_1["default"].createElement(
              "div",
              { className: "block p-2 lg:hidden" },
              react_1["default"].createElement(SectionTitle_1["default"], {
                title: "Property",
                className: "text-sm uppercase",
              })
            ),
            listing && listing.listing_details.unit_no.combineWith
              ? react_1["default"].createElement(
                  tabs_1.Tabs,
                  { defaultValue: "Property", className: "" },
                  react_1["default"].createElement(
                    scroll_area_1.ScrollArea,
                    { className: "w-[300px]" },
                    react_1["default"].createElement(
                      tabs_1.TabsList,
                      {
                        className:
                          "flex justify-start overflow-hidden rounded-none border-b border-[#BDBDBD] bg-transparent",
                      },
                      react_1["default"].createElement(
                        tabs_1.TabsTrigger,
                        {
                          value: "Property",
                          className:
                            "flex h-9 gap-2 rounded-none border-b border-transparent bg-transparent font-medium text-[#6D6D6D] data-[state=active]:border-b data-[state=active]:border-[#000000] data-[state=active]:bg-transparent data-[state=active]:font-semibold data-[state=active]:text-[#000000] data-[state=active]:shadow-none md:px-[5px] md:py-[8px] md:text-sm",
                        },
                        configuration[listing.listing_details.unit_no.config_id]
                          .config_name
                      ),
                      combineWidth &&
                        combineWidth.map(function (item, index) {
                          var _a, _b;
                          return react_1["default"].createElement(
                            tabs_1.TabsTrigger,
                            {
                              key: index,
                              value:
                                (_a = configuration[item.data.config_id]) ===
                                  null || _a === void 0
                                  ? void 0
                                  : _a.config_name,
                              className:
                                "flex h-9 gap-2 rounded-none border-b border-transparent bg-transparent font-medium text-[#6D6D6D] data-[state=active]:border-b data-[state=active]:border-[#000000] data-[state=active]:bg-transparent data-[state=active]:font-semibold data-[state=active]:text-[#000000] data-[state=active]:shadow-none md:px-[5px] md:py-[8px] md:text-sm",
                            },
                            (_b = configuration[item.data.config_id]) ===
                              null || _b === void 0
                              ? void 0
                              : _b.config_name
                          );
                        })
                    ),
                    react_1["default"].createElement(scroll_area_1.ScrollBar, {
                      orientation: "horizontal",
                    })
                  ),
                  react_1["default"].createElement(
                    tabs_1.TabsContent,
                    { value: "Property" },
                    react_1["default"].createElement(
                      PropertyCard_1["default"],
                      {
                        data: listing,
                        configuration:
                          configuration[
                            listing.listing_details.unit_no.config_id
                          ],
                      }
                    )
                  ),
                  combineWidth &&
                    combineWidth.map(function (item, index) {
                      var _a;
                      return react_1["default"].createElement(
                        tabs_1.TabsContent,
                        {
                          value:
                            (_a = configuration[item.data.config_id]) ===
                              null || _a === void 0
                              ? void 0
                              : _a.config_name,
                          key: index,
                        },
                        react_1["default"].createElement(
                          PropertyCard_1["default"],
                          {
                            data: listing,
                            configuration: configuration[item.data.config_id],
                          }
                        )
                      );
                    })
                )
              : react_1["default"].createElement(PropertyCard_1["default"], {
                  className: "",
                  data: listing,
                  configuration:
                    configuration[
                      (_163 =
                        (_162 =
                          listing === null || listing === void 0
                            ? void 0
                            : listing.listing_details) === null ||
                        _162 === void 0
                          ? void 0
                          : _162.unit_no) === null || _163 === void 0
                        ? void 0
                        : _163.config_id
                    ],
                })
          ),
          react_1["default"].createElement(
            "div",
            {
              id: "dimensions",
              className: utils_1.cn(
                "container mx-auto block px-2 pt-4 md:px-8 lg:hidden lg:pt-0"
              ),
            },
            react_1["default"].createElement(
              "div",
              { className: "block p-2 lg:hidden" },
              react_1["default"].createElement(SectionTitle_1["default"], {
                title: "Dimensions",
                className: "text-sm uppercase",
              })
            ),
            listing &&
              ((_165 =
                (_164 = listing.listing_details) === null || _164 === void 0
                  ? void 0
                  : _164.unit_no) === null || _165 === void 0
                ? void 0
                : _165.combineWith)
              ? react_1["default"].createElement(
                  tabs_1.Tabs,
                  { defaultValue: "Dimensions", className: "" },
                  react_1["default"].createElement(
                    scroll_area_1.ScrollArea,
                    { className: "w-[300px]" },
                    react_1["default"].createElement(
                      tabs_1.TabsList,
                      {
                        className:
                          "flex justify-start overflow-hidden rounded-none border-b border-[#BDBDBD] bg-transparent",
                      },
                      react_1["default"].createElement(
                        tabs_1.TabsTrigger,
                        {
                          value: "Dimensions",
                          className:
                            "flex h-9 gap-2 rounded-none border-b border-transparent bg-transparent font-medium text-[#6D6D6D] data-[state=active]:border-b data-[state=active]:border-[#000000] data-[state=active]:bg-transparent data-[state=active]:font-semibold data-[state=active]:text-[#000000] data-[state=active]:shadow-none md:px-[5px] md:py-[8px] md:text-sm",
                        },
                        configuration[listing.listing_details.unit_no.config_id]
                          .config_name
                      ),
                      combineWidth &&
                        combineWidth.map(function (item, index) {
                          return react_1["default"].createElement(
                            tabs_1.TabsTrigger,
                            {
                              key: index,
                              value:
                                configuration[item.data.config_id].config_name,
                              className:
                                "flex h-9 gap-2 rounded-none border-b border-transparent bg-transparent font-medium text-[#6D6D6D] data-[state=active]:border-b data-[state=active]:border-[#000000] data-[state=active]:bg-transparent data-[state=active]:font-semibold data-[state=active]:text-[#000000] data-[state=active]:shadow-none md:px-[5px] md:py-[8px] md:text-sm",
                            },
                            configuration[item.data.config_id].config_name
                          );
                        })
                    ),
                    react_1["default"].createElement(scroll_area_1.ScrollBar, {
                      orientation: "horizontal",
                    })
                  ),
                  react_1["default"].createElement(
                    tabs_1.TabsContent,
                    { value: "Dimensions" },
                    react_1["default"].createElement(
                      DimensionCard_1["default"],
                      {
                        data: listing,
                        configuration:
                          configuration[
                            listing.listing_details.unit_no.config_id
                          ],
                      }
                    )
                  ),
                  combineWidth &&
                    combineWidth.map(function (item, index) {
                      return react_1["default"].createElement(
                        tabs_1.TabsContent,
                        {
                          value: configuration[item.data.config_id].config_name,
                          key: index,
                        },
                        react_1["default"].createElement(
                          "div",
                          null,
                          react_1["default"].createElement(
                            DimensionCard_1["default"],
                            {
                              data: listing,
                              configuration: configuration[item.data.config_id],
                            }
                          )
                        )
                      );
                    })
                )
              : react_1["default"].createElement(DimensionCard_1["default"], {
                  data: listing,
                  configuration:
                    configuration[
                      (_167 =
                        (_166 =
                          listing === null || listing === void 0
                            ? void 0
                            : listing.listing_details) === null ||
                        _166 === void 0
                          ? void 0
                          : _166.unit_no) === null || _167 === void 0
                        ? void 0
                        : _167.config_id
                    ],
                })
          ),
          react_1["default"].createElement(
            "div",
            {
              id: "amenities",
              className: utils_1.cn(
                "container mx-auto block px-2 pt-4  md:px-8 lg:hidden lg:pt-0"
              ),
            },
            react_1["default"].createElement(
              "div",
              { className: "block p-2 lg:hidden" },
              react_1["default"].createElement(SectionTitle_1["default"], {
                title: "Amenities",
                className: "text-sm uppercase",
              })
            ),
            react_1["default"].createElement(AmenitiesCard_1["default"], {
              data: listing,
            })
          ),
          react_1["default"].createElement(
            "div",
            {
              id: "project",
              className: utils_1.cn(
                "container mx-auto block px-2 pt-4  md:px-8 lg:hidden lg:pt-0"
              ),
            },
            react_1["default"].createElement(
              "div",
              { className: "block p-2 lg:hidden" },
              react_1["default"].createElement(SectionTitle_1["default"], {
                title: "Project",
                className: "text-sm uppercase",
              })
            ),
            react_1["default"].createElement(ProjectTabCard_1["default"], {
              data: listing,
            })
          ),
          react_1["default"].createElement(
            "div",
            {
              id: "neighborhood",
              className: utils_1.cn(
                "container mx-auto block px-2 pt-4 md:px-8 lg:hidden lg:pt-0"
              ),
            },
            react_1["default"].createElement(
              "div",
              { className: "block p-2 lg:hidden" },
              react_1["default"].createElement(SectionTitle_1["default"], {
                title: "Locality",
                className: "text-sm uppercase",
              })
            ),
            react_1["default"].createElement(LocalityCard_1["default"], {
              data: listing,
            })
          ),
          react_1["default"].createElement(
            "div",
            { id: "recent", className: utils_1.cn("pt-4 lg:pt-0") },
            react_1["default"].createElement(
              Section_1["default"],
              { className: "py-0 lg:pt-10" },
              react_1["default"].createElement(SectionTitle_1["default"], {
                title:
                  textType +
                  " TRANSACTIONS IN " +
                  ((_170 =
                    (_169 =
                      (_168 =
                        listing === null || listing === void 0
                          ? void 0
                          : listing.listing_details) === null || _168 === void 0
                        ? void 0
                        : _168.project) === null || _169 === void 0
                      ? void 0
                      : _169.general_information) === null || _170 === void 0
                    ? void 0
                    : _170.project_name),
                className: "mb-5 hidden text-center uppercase lg:block",
              }),
              react_1["default"].createElement(
                "div",
                { className: "mb-3 block p-2 lg:hidden" },
                react_1["default"].createElement(SectionTitle_1["default"], {
                  title: textType + " Transactions",
                  className: "text-sm uppercase",
                })
              ),
              ((_171 = listing.commercial_details) === null || _171 === void 0
                ? void 0
                : _171.property_purpose) === "rent"
                ? react_1["default"].createElement(
                    react_1["default"].Fragment,
                    null,
                    react_1["default"].createElement(
                      RentTransaction_1["default"],
                      { data: listing }
                    )
                  )
                : react_1["default"].createElement(
                    react_1["default"].Fragment,
                    null,
                    react_1["default"].createElement(
                      SaleTransaction_1["default"],
                      { data: listing }
                    )
                  ),
              (userInfo === null || userInfo === void 0
                ? void 0
                : userInfo.data) &&
                react_1["default"].createElement(
                  "div",
                  {
                    className:
                      "mt-4 grid w-full items-center justify-between lg:flex",
                  },
                  react_1["default"].createElement(
                    "p",
                    { className: "text-xs" },
                    react_1["default"].createElement("b", null, "Disclaimer "),
                    "* - The Transaction Data has been sourced from IndexTap and is available for informational purposes only. No representation or warranty is expressly or impliedly given as to its accuracy. You are advised to visit the relevant IGR Maharashtra website to know more."
                  ),
                  react_1["default"].createElement(
                    "div",
                    { className: "flex justify-center" },
                    react_1["default"].createElement(image_1["default"], {
                      src: "/assets/image/indextap_color.png",
                      alt: "",
                      width: 300,
                      height: 300,
                      priority: true,
                      className:
                        "h-[50px] w-[100px] object-contain lg:h-[70px] lg:w-[200px]",
                    })
                  )
                )
            )
          ),
          simliarListings &&
            simliarListings.length > 1 &&
            react_1["default"].createElement(
              "div",
              { id: "similar", className: utils_1.cn("pt-4 lg:p-0") },
              react_1["default"].createElement(
                Section_1["default"],
                {
                  className: utils_1.cn(
                    "",
                    userInfo ? "lg:pt-10" : "pb-32 lg:py-10"
                  ),
                },
                react_1["default"].createElement(SectionTitle_1["default"], {
                  title:
                    "OTHER " +
                    textType +
                    " UNITS IN " +
                    ((_174 =
                      (_173 =
                        (_172 =
                          listing === null || listing === void 0
                            ? void 0
                            : listing.listing_details) === null ||
                        _172 === void 0
                          ? void 0
                          : _172.project) === null || _173 === void 0
                        ? void 0
                        : _173.general_information) === null || _174 === void 0
                      ? void 0
                      : _174.project_name),
                  className: "mb-5 hidden text-center uppercase lg:block",
                }),
                react_1["default"].createElement(
                  "div",
                  { className: "mb-3 block p-2 lg:hidden" },
                  react_1["default"].createElement(SectionTitle_1["default"], {
                    title: "Other " + textType + " Units",
                    className: "text-sm uppercase",
                  })
                ),
                react_1["default"].createElement(
                  CarouselSimilarListing_1.CarouselSimilarListing,
                  {
                    data: simliarListings ? simliarListings : [],
                    listingId: listingId,
                    projectID:
                      listing &&
                      ((_176 =
                        (_175 = listing.listing_details) === null ||
                        _175 === void 0
                          ? void 0
                          : _175.project) === null || _176 === void 0
                        ? void 0
                        : _176._id)
                        ? (_178 =
                            (_177 = listing.listing_details) === null ||
                            _177 === void 0
                              ? void 0
                              : _177.project) === null || _178 === void 0
                          ? void 0
                          : _178._id
                        : "",
                  }
                )
              )
            ),
          userInfo
            ? react_1["default"].createElement(
                "div",
                { id: "compare", className: utils_1.cn("") },
                react_1["default"].createElement(
                  Section_1["default"],
                  { className: "pb-32 pt-4 lg:pb-10 lg:pt-10" },
                  react_1["default"].createElement(SectionTitle_1["default"], {
                    title: "COMPARE THIS APARTMENT",
                    className: "mb-5 hidden text-center lg:block",
                  }),
                  react_1["default"].createElement(
                    "div",
                    { className: "mb-3 block p-2 lg:hidden" },
                    react_1["default"].createElement(
                      SectionTitle_1["default"],
                      {
                        title: "COMPARE THIS APARTMENT",
                        className: "text-sm uppercase",
                      }
                    )
                  ),
                  ((_179 = listing.commercial_details) === null ||
                  _179 === void 0
                    ? void 0
                    : _179.property_purpose) === "rent"
                    ? react_1["default"].createElement(
                        react_1["default"].Suspense,
                        null,
                        react_1["default"].createElement(
                          Rent_1["default"],
                          null
                        )
                      )
                    : react_1["default"].createElement(
                        react_1["default"].Suspense,
                        null,
                        react_1["default"].createElement(
                          Sale_1["default"],
                          null
                        )
                      )
                )
              )
            : ""
        )
  );
};
exports["default"] = Listing;
