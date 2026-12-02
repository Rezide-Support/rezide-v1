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
exports.__esModule = true;
var react_1 = require("react");
var Icon_1 = require("@/components/elements/Icon");
var Section_1 = require("@/components/elements/Section");
var SectionTitle_1 = require("@/components/elements/SectionTitle");
var button_1 = require("@/components/ui/button");
var scroll_area_1 = require("@/components/ui/scroll-area");
var separator_1 = require("@/components/ui/separator");
var link_1 = require("next/link");
var table_1 = require("@/components/ui/table");
var tabs_1 = require("@/components/ui/tabs");
var AmenityCard_1 = require("@/components/elements/AmenityCard");
var CarouselProjectDetails_1 = require("@/components/carousels/CarouselProjectDetails");
var projectApiSlice_1 = require("@/lib/slice/api/projectApiSlice");
var listingApiSlice_1 = require("@/lib/slice/api/listingApiSlice");
var CarouselSimilarProject_1 = require("@/components/carousels/CarouselSimilarProject");
var Loader_1 = require("@/components/elements/Loader");
var hooks_1 = require("@/lib/hooks");
var Project_1 = require("../compare/Project");
var ShareProjectModal_1 = require("@/components/modal/ShareProjectModal");
var navigation_1 = require("next/navigation");
var sonner_1 = require("sonner");
var compareSlice_1 = require("@/lib/slice/compareSlice");
var utils_1 = require("@/lib/utils");
var RentTransaction_1 = require("./RentTransaction");
var SaleTransaction_1 = require("./SaleTransaction");
var CarouselNearProject_1 = require("@/components/carousels/CarouselNearProject");
var skeleton_1 = require("@/components/ui/skeleton");
var AgentModal_1 = require("@/components/modal/AgentModal");
var image_1 = require("next/image");
var card_1 = require("@/components/ui/card");
var CarouselProjectDetailsMobile_1 = require("@/components/carousels/CarouselProjectDetailsMobile");
var Project = function (_a) {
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
    _53;
  var params = _a.params;
  var _54 = react_1.useState(false),
    downloading = _54[0],
    setDownloading = _54[1];
  var _55 = react_1.useState([]),
    simliarProjects = _55[0],
    setSimliarProjects = _55[1];
  var _56 = react_1.useState([]),
    rentBroker = _56[0],
    setRentBroker = _56[1];
  var _57 = react_1.useState([]),
    saleBroker = _57[0],
    setSaleBroker = _57[1];
  var _58 = react_1.useState([]),
    availables = _58[0],
    setAvailables = _58[1];
  var projectID = params.id ? params.id : "";
  var _59 = projectApiSlice_1.useGetProjectQuery(projectID),
    getproject = _59.data,
    isLoading = _59.isLoading;
  var getlistings = listingApiSlice_1.useGetListingsQuery({
    project_id: projectID,
  }).data;
  var project = getproject !== undefined ? getproject : "";
  var listings =
    (getlistings === null || getlistings === void 0
      ? void 0
      : getlistings.data.length) > 0
      ? getlistings.data
      : [];
  var projectImages = project
    ? (_c =
        (_b = project.project) === null || _b === void 0
          ? void 0
          : _b.media) === null || _c === void 0
      ? void 0
      : _c.images
    : [];
  var amenityImages = project
    ? (_e =
        (_d = project.project) === null || _d === void 0
          ? void 0
          : _d.media) === null || _e === void 0
      ? void 0
      : _e.amenities
    : [];
  var userInfo = hooks_1.useAppSelector(function (state) {
    return state.auth;
  }).userInfo;
  var _60 = react_1["default"].useState(false),
    addingToCompare = _60[0],
    setAddingToCompare = _60[1];
  var projects = hooks_1.useAppSelector(function (state) {
    var _a;
    return (_a = state.compare) === null || _a === void 0
      ? void 0
      : _a.projects;
  });
  var push = navigation_1.useRouter().push;
  var pathname = navigation_1.usePathname();
  var searchParams = navigation_1.useSearchParams();
  var dispatch = hooks_1.useAppDispatch();
  var views =
    project &&
    ((_g =
      (_f = project.project) === null || _f === void 0
        ? void 0
        : _f.project_description) === null || _g === void 0
      ? void 0
      : _g.apartment_views)
      ? (_j =
          (_h = project.project) === null || _h === void 0
            ? void 0
            : _h.project_description) === null || _j === void 0
        ? void 0
        : _j.apartment_views
      : [];
  var videos =
    project &&
    ((_m =
      (_l =
        (_k = project.project) === null || _k === void 0
          ? void 0
          : _k.media) === null || _l === void 0
        ? void 0
        : _l.videos[0]) === null || _m === void 0
      ? void 0
      : _m.url)
      ? (_q =
          (_p =
            (_o = project.project) === null || _o === void 0
              ? void 0
              : _o.media) === null || _p === void 0
            ? void 0
            : _p.videos[0]) === null || _q === void 0
        ? void 0
        : _q.url
      : "";
  var isYouTubeURL = function (videos) {
    // const dummy_video = "https://www.youtube.com/watch?v=gi1K7Gor1CY";
    var regex =
      /(?:https?:\/\/)?(?:www\.)?(?:youtube\.com\/(?:[^/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([a-zA-Z0-9_-]{11})/;
    var match = videos.match(regex);
    if (match) {
      var videoId = match[1];
      return videoId; // Output: gi1K7Gor1CY
    } else {
    }
  };
  var isYouTubeVideo = isYouTubeURL(videos);
  // get full url
  var fullUrl = typeof window !== "undefined" ? window.location.href : "";
  var pdfDocument = {};
  (_s =
    (_r = project.project) === null || _r === void 0 ? void 0 : _r.media) ===
    null || _s === void 0
    ? void 0
    : _s.documents.map(function (item, index) {
        if (item.label === "Project Brochure") {
          pdfDocument = item;
        }
      });
  // similar listing
  var getProjectSimilar = projectApiSlice_1.useGetProjectSimilarMutation()[0];
  react_1.useEffect(
    function () {
      var fetchData = function () {
        return __awaiter(void 0, void 0, void 0, function () {
          var slData, similarData, error_1;
          var _a, _b;
          return __generator(this, function (_c) {
            switch (_c.label) {
              case 0:
                if (
                  !(
                    project &&
                    ((_a = project.project) === null || _a === void 0
                      ? void 0
                      : _a.similar_projects)
                  )
                )
                  return [3 /*break*/, 4];
                _c.label = 1;
              case 1:
                _c.trys.push([1, 3, , 4]);
                slData =
                  (_b = project.project) === null || _b === void 0
                    ? void 0
                    : _b.similar_projects.map(function (item) {
                        return __awaiter(void 0, void 0, void 0, function () {
                          var data;
                          return __generator(this, function (_a) {
                            switch (_a.label) {
                              case 0:
                                return [
                                  4 /*yield*/,
                                  getProjectSimilar(item.value),
                                ];
                              case 1:
                                data = _a.sent();
                                return [2 /*return*/, data];
                            }
                          });
                        });
                      });
                return [4 /*yield*/, Promise.all(slData)];
              case 2:
                similarData = _c.sent();
                setSimliarProjects(similarData);
                return [3 /*break*/, 4];
              case 3:
                error_1 = _c.sent();
                console.error("Error fetching data:", error_1);
                return [3 /*break*/, 4];
              case 4:
                return [2 /*return*/];
            }
          });
        });
      };
      fetchData();
    },
    [project, getProjectSimilar]
  );
  // avaialbe
  var getListingAvailable =
    projectApiSlice_1.useGetListingAvailableMutation()[0];
  react_1.useEffect(
    function () {
      var fetchData = function () {
        return __awaiter(void 0, void 0, void 0, function () {
          var aData, availableData, error_2;
          var _a, _b;
          return __generator(this, function (_c) {
            switch (_c.label) {
              case 0:
                if (
                  !(
                    project &&
                    ((_a = project.project) === null || _a === void 0
                      ? void 0
                      : _a.similar_projects)
                  )
                )
                  return [3 /*break*/, 4];
                _c.label = 1;
              case 1:
                _c.trys.push([1, 3, , 4]);
                aData =
                  (_b = project.project) === null || _b === void 0
                    ? void 0
                    : _b.similar_projects.map(function (item) {
                        return __awaiter(void 0, void 0, void 0, function () {
                          var data;
                          return __generator(this, function (_a) {
                            switch (_a.label) {
                              case 0:
                                return [
                                  4 /*yield*/,
                                  getListingAvailable({
                                    project_id: item.value,
                                  }),
                                ];
                              case 1:
                                data = _a.sent();
                                return [2 /*return*/, data];
                            }
                          });
                        });
                      });
                return [4 /*yield*/, Promise.all(aData)];
              case 2:
                availableData = _c.sent();
                setAvailables(availableData);
                return [3 /*break*/, 4];
              case 3:
                error_2 = _c.sent();
                console.error("Error fetching data:", error_2);
                return [3 /*break*/, 4];
              case 4:
                return [2 /*return*/];
            }
          });
        });
      };
      fetchData();
    },
    [project, getListingAvailable]
  );
  //slider
  var OPTIONS = { dragFree: true, loop: true };
  //visit
  var type = "project";
  var isLoggedIn = userInfo !== null;
  var addView = listingApiSlice_1.useAddViewedMutation()[0];
  react_1["default"].useEffect(function () {
    var _a;
    if (isLoggedIn) {
      var args = new URLSearchParams({
        listing_id: projectID,
        type: type,
      });
      var url_1 =
        ((_a =
          userInfo === null || userInfo === void 0 ? void 0 : userInfo.data) ===
          null || _a === void 0
          ? void 0
          : _a.id) +
        "?" +
        args.toString();
      // Call addView asynchronously and await its completion
      var addData = function () {
        return __awaiter(void 0, void 0, void 0, function () {
          var error_3;
          return __generator(this, function (_a) {
            switch (_a.label) {
              case 0:
                _a.trys.push([0, 2, , 3]);
                return [4 /*yield*/, addView(url_1)];
              case 1:
                _a.sent();
                return [3 /*break*/, 3];
              case 2:
                error_3 = _a.sent();
                console.error("Error adding view:", error_3);
                return [3 /*break*/, 3];
              case 3:
                return [2 /*return*/];
            }
          });
        });
      };
      addData(); // Call the asynchronous function
    }
  }, []); // Empty dependency array ensures this effect runs only once when the component mounts
  //download
  var handleClick = function () {
    return __awaiter(void 0, void 0, void 0, function () {
      var url, filename;
      return __generator(this, function (_a) {
        switch (_a.label) {
          case 0:
            setDownloading(true);
            url =
              "https://api.rezide.in/v1/admin/file/upload/" +
              (pdfDocument === null || pdfDocument === void 0
                ? void 0
                : pdfDocument.url);
            filename = "" + pdfDocument.file_name;
            return [
              4 /*yield*/,
              fetch(url, {
                method: "GET",
                headers: {
                  "Content-Type": "application/pdf",
                },
              })
                .then(function (response) {
                  return response.blob();
                })
                .then(function (blob) {
                  var url = window.URL.createObjectURL(new Blob([blob]));
                  var link = document.createElement("a");
                  link.href = url;
                  link.setAttribute("download", filename);
                  document.body.appendChild(link);
                  link.click();
                  document.body.removeChild(link);
                  setDownloading(false);
                }),
            ];
          case 1:
            _a.sent();
            return [2 /*return*/];
        }
      });
    });
  };
  var addToCompareHandler = function () {
    try {
      setAddingToCompare(true);
      if (userInfo === null || userInfo === void 0 ? void 0 : userInfo.data) {
        var compare =
          projects &&
          (projects === null || projects === void 0
            ? void 0
            : projects.find(function (project) {
                return project._id === projectID;
              }));
        if (!compare) {
          if (
            projects &&
            (projects === null || projects === void 0
              ? void 0
              : projects.length) >= 3
          ) {
            sonner_1.toast.error("You can only compare 3 projects at a time");
            return;
          }
        }
        dispatch(
          compareSlice_1.addToCompare({
            project:
              project === null || project === void 0 ? void 0 : project.project,
          })
        );
        var checkCompare =
          projects === null || projects === void 0
            ? void 0
            : projects.some(function (list) {
                return list._id === projectID;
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
    } finally {
      setAddingToCompare(false);
    }
  };
  react_1["default"].useEffect(
    function () {
      if (userInfo === null || userInfo === void 0 ? void 0 : userInfo.data) {
        var compare =
          projects &&
          (projects === null || projects === void 0
            ? void 0
            : projects.find(function (project) {
                return project._id === projectID;
              }));
        if (!compare) {
          if (
            projects &&
            (projects === null || projects === void 0
              ? void 0
              : projects.length) >= 3
          ) {
            sonner_1.toast.error("You can only compare 3 projects at a time");
            return;
          } else {
            var handleCompareOnLoad = function () {
              dispatch(
                compareSlice_1.compareOnLoad({
                  project:
                    project === null || project === void 0
                      ? void 0
                      : project.project,
                })
              );
            };
            handleCompareOnLoad();
          }
        }
      }
      // Remove from compare on page unload or change route
      window.addEventListener("beforeunload", function () {
        return dispatch(
          compareSlice_1.removeFromCompare({ project: projectID })
        );
      });
    },
    [project, dispatch]
  );
  var _61 = listingApiSlice_1.useGetShortlistedQuery(
      "" +
        ((_t =
          userInfo === null || userInfo === void 0 ? void 0 : userInfo.data) ===
          null || _t === void 0
          ? void 0
          : _t.id),
      {
        skip: !(userInfo === null || userInfo === void 0
          ? void 0
          : userInfo.data),
        refetchOnMountOrArgChange:
          userInfo === null || userInfo === void 0 ? void 0 : userInfo.data,
      }
    ),
    shortlisted = _61.data,
    isShortlistLoading = _61.isLoading,
    refetchShortlist = _61.refetch;
  var isShortlisted =
    (_v =
      (_u =
        shortlisted === null || shortlisted === void 0
          ? void 0
          : shortlisted.result) === null || _u === void 0
        ? void 0
        : _u.shortlist) === null || _v === void 0
      ? void 0
      : _v.some(function (item) {
          return (
            (item === null || item === void 0 ? void 0 : item.listing_id) ===
            projectID
          );
        });
  var _62 = react_1["default"].useTransition(),
    isPending = _62[0],
    startTransition = _62[1];
  var _63 = react_1["default"].useOptimistic(
      isShortlisted || false,
      function (state, newValue) {
        return newValue;
      }
    ),
    shortlist = _63[0],
    addShortlist = _63[1];
  var _64 = listingApiSlice_1.useAddShortlistMutation(),
    toggleShortlist = _64[0],
    isShortlisting = _64[1].isLoading;
  var handleShortlist = function (shortlist) {
    return __awaiter(void 0, void 0, void 0, function () {
      var args, url, res, error_4;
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
            args.set("listing_id", projectID);
            args.set("action", isShortlisted ? "remove" : "add");
            args.set("type", "project");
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
            error_4 = _c.sent();
            console.error("An unexpected error happened:", error_4);
            return [3 /*break*/, 5];
          case 5:
            return [2 /*return*/];
        }
      });
    });
  };
  var locality =
    project &&
    ((_y =
      (_x =
        (_w =
          project === null || project === void 0 ? void 0 : project.project) ===
          null || _w === void 0
          ? void 0
          : _w.locality_and_address) === null || _x === void 0
        ? void 0
        : _x.address) === null || _y === void 0
      ? void 0
      : _y.locality);
  var region =
    project &&
    ((_1 =
      (_0 =
        (_z =
          project === null || project === void 0 ? void 0 : project.project) ===
          null || _z === void 0
          ? void 0
          : _z.locality_and_address) === null || _0 === void 0
        ? void 0
        : _0.address) === null || _1 === void 0
      ? void 0
      : _1.region);
  var sub_region =
    project &&
    ((_4 =
      (_3 =
        (_2 =
          project === null || project === void 0 ? void 0 : project.project) ===
          null || _2 === void 0
          ? void 0
          : _2.locality_and_address) === null || _3 === void 0
        ? void 0
        : _3.address) === null || _4 === void 0
      ? void 0
      : _4.sub_region);
  // Merge the arrays into one
  //Near by projects
  var filterProjectData = {
    project_names_localities_subRegions: [locality],
  };
  var _65 = projectApiSlice_1.useGetProjectsByFiltersQuery(filterProjectData, {
      refetchOnMountOrArgChange: true,
    }),
    nearBy = _65.data,
    isNearLoading = _65.isLoading;
  var nearsBy =
    nearBy !== undefined
      ? nearBy === null || nearBy === void 0
        ? void 0
        : nearBy.data
      : [];
  // filter nearby projects from similar projects
  var filterSimilarProjects =
    simliarProjects === null || simliarProjects === void 0
      ? void 0
      : simliarProjects.filter(function (item) {
          return !(nearsBy === null || nearsBy === void 0
            ? void 0
            : nearsBy.some(function (project) {
                var _a, _b;
                return (
                  (project === null || project === void 0
                    ? void 0
                    : project._id) ===
                  ((_b =
                    (_a =
                      item === null || item === void 0 ? void 0 : item.data) ===
                      null || _a === void 0
                      ? void 0
                      : _a.project) === null || _b === void 0
                    ? void 0
                    : _b._id)
                );
              }));
        });
  var filterNearByProjects =
    nearsBy &&
    nearsBy.filter(function (item) {
      return (
        !(simliarProjects === null || simliarProjects === void 0
          ? void 0
          : simliarProjects.some(function (project) {
              return (
                (project === null || project === void 0
                  ? void 0
                  : project._id) ===
                (item === null || item === void 0 ? void 0 : item._id)
              );
            })) &&
        (item === null || item === void 0 ? void 0 : item._id) !== projectID
      );
    });
  var unitPlans =
    (_6 =
      (_5 =
        project === null || project === void 0 ? void 0 : project.project) ===
        null || _5 === void 0
        ? void 0
        : _5.configuration) === null || _6 === void 0
      ? void 0
      : _6
          .map(function (config) {
            return config.unit_plan
              ? {
                  url: config.unit_plan,
                  label:
                    config.config_type +
                    " - " +
                    config.bhk +
                    " - " +
                    (config.rera_area !== "-"
                      ? config.rera_area
                      : config.carpet_area !== "-"
                        ? config.carpet_area
                        : config.built_up_area) +
                    " Sq.Ft",
                }
              : null;
          })
          .filter(function (item) {
            return item !== null;
          });
  var getBrokerByLisitngId =
    listingApiSlice_1.useGetBrokerByLisitngIdMutation()[0];
  react_1["default"].useEffect(
    function () {
      var availableRent =
        listings === null || listings === void 0
          ? void 0
          : listings.filter(function (item) {
              return (
                item.commercial_details.property_purpose === "rent" &&
                item.commercial_details.availablility_status.name ===
                  "Available"
              );
            });
      var availableSale =
        listings === null || listings === void 0
          ? void 0
          : listings.filter(function (item) {
              return (
                item.commercial_details.property_purpose === "sale" &&
                item.commercial_details.availablility_status.name ===
                  "Available"
              );
            });
      var available = availableRent.concat(availableSale);
      var brokerIds = available.map(function (item) {
        return item.broker_and_agent.broker_id;
      });
      var fetchBrokerData = function () {
        return __awaiter(void 0, void 0, void 0, function () {
          var aData, brokerData;
          return __generator(this, function (_a) {
            switch (_a.label) {
              case 0:
                aData = brokerIds.map(function (item) {
                  return __awaiter(void 0, void 0, void 0, function () {
                    var data;
                    return __generator(this, function (_a) {
                      switch (_a.label) {
                        case 0:
                          return [4 /*yield*/, getBrokerByLisitngId(item)];
                        case 1:
                          data = _a.sent();
                          return [2 /*return*/, data];
                      }
                    });
                  });
                });
                return [4 /*yield*/, Promise.all(aData)];
              case 1:
                brokerData = _a.sent();
                setRentBroker(brokerData);
                return [2 /*return*/];
            }
          });
        });
      };
      fetchBrokerData();
    },
    [listings]
  );
  var SaleBrokers =
    listings &&
    listings.filter(function (item) {
      return (
        item.commercial_details.property_purpose === "sale" &&
        item.commercial_details.availablility_status.name === "Available"
      );
    });
  return react_1["default"].createElement(
    react_1["default"].Fragment,
    null,
    isLoading
      ? react_1["default"].createElement(Loader_1["default"], null)
      : react_1["default"].createElement(
          react_1["default"].Fragment,
          null,
          react_1["default"].createElement(
            "div",
            {
              className:
                "fixed top-0 z-20 block w-full border-b border-[#D4D4D4] bg-[#fff] lg:hidden",
            },
            react_1["default"].createElement(
              "div",
              { className: "flex items-center justify-between px-2 py-5" },
              react_1["default"].createElement(
                "div",
                { className: "flex items-center gap-4" },
                react_1["default"].createElement(
                  link_1["default"],
                  { href: "/" },
                  react_1["default"].createElement(Icon_1.Icon, {
                    name: "FaChevronLeft",
                    className: "fill-[#0803FF]",
                  })
                ),
                react_1["default"].createElement(
                  "div",
                  null,
                  react_1["default"].createElement(SectionTitle_1["default"], {
                    title:
                      "" +
                      ((
                        (_7 = project.project) === null || _7 === void 0
                          ? void 0
                          : _7.general_information.project_name
                      )
                        ? project.project.general_information.project_name
                        : ""),
                    className: "text-sm",
                  }),
                  react_1["default"].createElement(
                    "p",
                    {
                      className:
                        "text-xs font-normal text-[#6D6D6D] md:text-sm",
                    },
                    "" +
                      (project &&
                        ((_10 =
                          (_9 =
                            (_8 = project.project) === null || _8 === void 0
                              ? void 0
                              : _8.locality_and_address) === null ||
                          _9 === void 0
                            ? void 0
                            : _9.address) === null || _10 === void 0
                          ? void 0
                          : _10.locality) &&
                        ((_13 =
                          (_12 =
                            (_11 = project.project) === null || _11 === void 0
                              ? void 0
                              : _11.locality_and_address) === null ||
                          _12 === void 0
                            ? void 0
                            : _12.address) === null || _13 === void 0
                          ? void 0
                          : _13.locality)),
                    ",\u00A0",
                    "" +
                      (project &&
                        ((_16 =
                          (_15 =
                            (_14 = project.project) === null || _14 === void 0
                              ? void 0
                              : _14.locality_and_address) === null ||
                          _15 === void 0
                            ? void 0
                            : _15.address) === null || _16 === void 0
                          ? void 0
                          : _16.sub_region) &&
                        ((_19 =
                          (_18 =
                            (_17 = project.project) === null || _17 === void 0
                              ? void 0
                              : _17.locality_and_address) === null ||
                          _18 === void 0
                            ? void 0
                            : _18.address) === null || _19 === void 0
                          ? void 0
                          : _19.sub_region))
                  )
                )
              ),
              react_1["default"].createElement(
                "div",
                { className: "h-9 w-9" },
                react_1["default"].createElement(image_1["default"], {
                  src: "/assets/icons/dots.svg",
                  alt: "",
                  width: 50,
                  height: 50,
                  priority: true,
                })
              )
            )
          ),
          react_1["default"].createElement(
            Section_1["default"],
            { className: "hidden pt-5 lg:block" },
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
                            "font-semibold text-[#000000] md:text-xl lg:text-2xl",
                        },
                        "" +
                          ((
                            (_20 = project.project) === null || _20 === void 0
                              ? void 0
                              : _20.general_information.project_name
                          )
                            ? project.project.general_information.project_name
                            : "")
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
                            (project &&
                              ((_23 =
                                (_22 =
                                  (_21 = project.project) === null ||
                                  _21 === void 0
                                    ? void 0
                                    : _21.locality_and_address) === null ||
                                _22 === void 0
                                  ? void 0
                                  : _22.address) === null || _23 === void 0
                                ? void 0
                                : _23.locality) &&
                              ((_26 =
                                (_25 =
                                  (_24 = project.project) === null ||
                                  _24 === void 0
                                    ? void 0
                                    : _24.locality_and_address) === null ||
                                _25 === void 0
                                  ? void 0
                                  : _25.address) === null || _26 === void 0
                                ? void 0
                                : _26.locality)),
                          ",\u00A0",
                          "" +
                            (project &&
                              ((_29 =
                                (_28 =
                                  (_27 = project.project) === null ||
                                  _27 === void 0
                                    ? void 0
                                    : _27.locality_and_address) === null ||
                                _28 === void 0
                                  ? void 0
                                  : _28.address) === null || _29 === void 0
                                ? void 0
                                : _29.sub_region) &&
                              ((_32 =
                                (_31 =
                                  (_30 = project.project) === null ||
                                  _30 === void 0
                                    ? void 0
                                    : _30.locality_and_address) === null ||
                                _31 === void 0
                                  ? void 0
                                  : _31.address) === null || _32 === void 0
                                ? void 0
                                : _32.sub_region))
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
                              ShareProjectModal_1.ShareProjectModal,
                              {
                                photos: projectImages[0],
                                name:
                                  (_33 = project.project) === null ||
                                  _33 === void 0
                                    ? void 0
                                    : _33.general_information.project_name,
                                locality:
                                  (_36 =
                                    (_35 =
                                      (_34 = project.project) === null ||
                                      _34 === void 0
                                        ? void 0
                                        : _34.locality_and_address) === null ||
                                    _35 === void 0
                                      ? void 0
                                      : _35.address) === null || _36 === void 0
                                    ? void 0
                                    : _36.locality,
                                region:
                                  (_39 =
                                    (_38 =
                                      (_37 = project.project) === null ||
                                      _37 === void 0
                                        ? void 0
                                        : _37.locality_and_address) === null ||
                                    _38 === void 0
                                      ? void 0
                                      : _38.address) === null || _39 === void 0
                                    ? void 0
                                    : _39.sub_region,
                                id: projectID,
                                fullUrl: fullUrl,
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
                                  userInfo &&
                                    projects &&
                                    (projects === null || projects === void 0
                                      ? void 0
                                      : projects.find(function (listing) {
                                          return listing._id === projectID;
                                        })) &&
                                    "fill-green-500 text-green-500"
                                ),
                              }),
                              "Compare",
                              projects &&
                                (projects === null || projects === void 0
                                  ? void 0
                                  : projects.find(function (listing) {
                                      return listing._id === projectID;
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
                  react_1["default"].createElement("div", {
                    className: "text-right",
                  })
                )
              )
            )
          ),
          react_1["default"].createElement(
            Section_1["default"],
            { className: "lg:py-5" },
            react_1["default"].createElement(
              "div",
              { className: "grid justify-between gap-4 lg:flex" },
              react_1["default"].createElement(
                "div",
                { className: "w-auto lg:w-3/4" },
                react_1["default"].createElement(
                  "div",
                  { className: "grid h-full grid-cols-1" },
                  react_1["default"].createElement(
                    "div",
                    { className: "hidden lg:block" },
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
                          react_1["default"].createElement(
                            "span",
                            null,
                            "Photos"
                          )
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
                          react_1["default"].createElement(
                            "span",
                            null,
                            "Video"
                          )
                        ),
                        react_1["default"].createElement(
                          tabs_1.TabsTrigger,
                          {
                            value: "VR-tour",
                            className:
                              "flex h-9 gap-2 border-l  border-border bg-transparent font-medium text-[#6D6D6D] data-[state=active]:bg-[#000000] data-[state=active]:font-semibold data-[state=active]:text-[#fff] data-[state=active]:shadow-none md:text-sm",
                          },
                          react_1["default"].createElement(Icon_1.Icon, {
                            name: "FaPhotoVideo",
                            className: "",
                          }),
                          react_1["default"].createElement(
                            "span",
                            null,
                            "Amenities"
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
                            name: "LuLayoutGrid",
                          }),
                          react_1["default"].createElement(
                            "span",
                            null,
                            "Unit Plan"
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
                            name: "LuBuilding",
                          }),
                          react_1["default"].createElement(
                            "span",
                            null,
                            "Views"
                          )
                        )
                      ),
                      react_1["default"].createElement(
                        tabs_1.TabsContent,
                        { value: "Photos", className: "" },
                        react_1["default"].createElement(
                          CarouselProjectDetails_1["default"],
                          {
                            slides: projectImages ? projectImages : [],
                            options: OPTIONS,
                          }
                        )
                      ),
                      react_1["default"].createElement(
                        tabs_1.TabsContent,
                        { value: "Videos" },
                        videos
                          ? isYouTubeVideo
                            ? react_1["default"].createElement("iframe", {
                                src:
                                  "https://www.youtube.com/embed/" +
                                  (project && isYouTubeVideo),
                                name: "TOUR NAME",
                                width: "100%",
                                height: "580px",
                                allow:
                                  "fullscreen; accelerometer; gyroscope; magnetometer; vr",
                              })
                            : videos &&
                              react_1["default"].createElement("video", {
                                controls: true,
                                src:
                                  "https://cdn.rezide.in/images/" +
                                  (project && videos) +
                                  ".mp4",
                                width: "100%",
                                height: "580px",
                              })
                          : react_1["default"].createElement(
                              "div",
                              {
                                className:
                                  "flex h-[580px] items-center justify-center bg-primary",
                              },
                              react_1["default"].createElement(
                                "p",
                                { className: "text-primary-foreground" },
                                "No video available"
                              )
                            )
                      ),
                      react_1["default"].createElement(
                        tabs_1.TabsContent,
                        { value: "VR-tour" },
                        react_1["default"].createElement(
                          CarouselProjectDetails_1["default"],
                          {
                            slides: amenityImages ? amenityImages : [],
                            options: OPTIONS,
                          }
                        )
                      ),
                      react_1["default"].createElement(
                        tabs_1.TabsContent,
                        { value: "complex" },
                        react_1["default"].createElement(
                          CarouselProjectDetails_1["default"],
                          {
                            slides: unitPlans ? unitPlans : [],
                            options: OPTIONS,
                          }
                        )
                      ),
                      react_1["default"].createElement(
                        tabs_1.TabsContent,
                        { value: "Plans", className: "mt-6" },
                        react_1["default"].createElement(
                          "div",
                          {
                            className:
                              "grid h-full grid-cols-4 place-content-center gap-x-2 gap-y-4",
                          },
                          views &&
                            views.map(function (item, index) {
                              return react_1["default"].createElement(
                                card_1.Card,
                                {
                                  key: index,
                                  className:
                                    "border-none bg-transparent shadow-none lg:rounded-xl lg:border lg:bg-card lg:shadow",
                                },
                                react_1["default"].createElement(
                                  card_1.CardContent,
                                  {
                                    className:
                                      "grid min-h-[100px] items-center justify-center gap-4 p-5 text-center",
                                  },
                                  react_1["default"].createElement(
                                    "span",
                                    null,
                                    item
                                  )
                                )
                              );
                            })
                        )
                      )
                    )
                  )
                )
              ),
              react_1["default"].createElement(
                "div",
                { className: "mt-2 w-auto lg:mt-0 lg:w-1/4" },
                react_1["default"].createElement(
                  "div",
                  { className: "grid h-full grid-cols-1" },
                  react_1["default"].createElement(
                    "div",
                    {
                      className:
                        "rounded-xl border border-[#BDBDBD] bg-[#FAFAF9] p-4",
                    },
                    react_1["default"].createElement(
                      SectionTitle_1["default"],
                      {
                        title: "PROJECT DETAILS",
                        className: "my-2 text-base uppercase lg:text-base",
                      }
                    ),
                    react_1["default"].createElement(
                      "div",
                      { className: "block py-5 lg:hidden" },
                      react_1["default"].createElement(
                        CarouselProjectDetailsMobile_1["default"],
                        {
                          slides: projectImages ? projectImages : [],
                          options: OPTIONS,
                          data: project,
                        }
                      )
                    ),
                    react_1["default"].createElement(
                      "p",
                      { className: "text-xs lg:text-xs" },
                      "" +
                        (((_40 = project.project) === null || _40 === void 0
                          ? void 0
                          : _40.locality_and_address) !== null &&
                          ((_41 = project.project) === null || _41 === void 0
                            ? void 0
                            : _41.locality_and_address) !== undefined &&
                          ((_43 =
                            (_42 = project.project) === null || _42 === void 0
                              ? void 0
                              : _42.locality_and_address) === null ||
                          _43 === void 0
                            ? void 0
                            : _43.address.line_1))
                    ),
                    react_1["default"].createElement(
                      link_1["default"],
                      {
                        href:
                          "https://www.google.com/maps?q=" +
                          ((_46 =
                            (_45 =
                              (_44 =
                                project === null || project === void 0
                                  ? void 0
                                  : project.project) === null || _44 === void 0
                                ? void 0
                                : _44.locality_and_address) === null ||
                            _45 === void 0
                              ? void 0
                              : _45.coordinates) === null || _46 === void 0
                            ? void 0
                            : _46.latitude) +
                          "," +
                          ((_49 =
                            (_48 =
                              (_47 =
                                project === null || project === void 0
                                  ? void 0
                                  : project.project) === null || _47 === void 0
                                ? void 0
                                : _47.locality_and_address) === null ||
                            _48 === void 0
                              ? void 0
                              : _48.coordinates) === null || _49 === void 0
                            ? void 0
                            : _49.longitude),
                        target: "_blank",
                        className: "text-xs text-[#0077B6]",
                      },
                      "View on Map"
                    ),
                    react_1["default"].createElement(separator_1.Separator, {
                      className: "my-4",
                    }),
                    react_1["default"].createElement(
                      scroll_area_1.ScrollArea,
                      { className: "h-[350px]" },
                      react_1["default"].createElement(
                        "ul",
                        { className: " mb-4 list-none space-y-2.5 pr-3" },
                        project &&
                          project["project"]["project_description"][
                            "highlights"
                          ] !== null &&
                          project["project"]["project_description"][
                            "highlights"
                          ] !== undefined &&
                          project["project"]["project_description"][
                            "highlights"
                          ].length > 0 &&
                          project["project"]["project_description"][
                            "highlights"
                          ].map(function (item, index) {
                            return react_1["default"].createElement(
                              "li",
                              {
                                key: index,
                                className:
                                  "flex items-start gap-2 text-sm font-normal text-[#242424]",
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
                    ),
                    react_1["default"].createElement(separator_1.Separator, {
                      className: "my-4",
                    }),
                    react_1["default"].createElement(
                      "div",
                      { className: "flex justify-between lg:justify-center" },
                      react_1["default"].createElement(
                        button_1.Button,
                        {
                          type: "button",
                          variant: "outline",
                          className:
                            "flex gap-2 rounded-md bg-white hover:bg-black hover:text-white",
                          onClick: addToCompareHandler,
                        },
                        react_1["default"].createElement(Icon_1.Icon, {
                          name: "LuScale",
                          className: utils_1.cn(
                            "mr-1 h-4 w-4",
                            userInfo &&
                              projects &&
                              (projects === null || projects === void 0
                                ? void 0
                                : projects.find(function (listing) {
                                    return listing._id === projectID;
                                  })) &&
                              "fill-green-500 text-green-500"
                          ),
                        }),
                        "Compare",
                        projects &&
                          (projects === null || projects === void 0
                            ? void 0
                            : projects.find(function (listing) {
                                return listing._id === projectID;
                              })) &&
                          "d"
                      ),
                      react_1["default"].createElement(
                        button_1.Button,
                        {
                          variant: "outline",
                          className:
                            "flex gap-2 rounded-md bg-white hover:bg-black hover:text-white",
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
                    )
                  )
                )
              )
            )
          ),
          react_1["default"].createElement(
            Section_1["default"],
            { className: "py-5" },
            react_1["default"].createElement(SectionTitle_1["default"], {
              title:
                "APARTMENTS AT " +
                ((_50 = project.project) === null || _50 === void 0
                  ? void 0
                  : _50.general_information.project_name),
              className:
                "mb-5 flex justify-center text-center uppercase lg:hidden",
            }),
            react_1["default"].createElement(
              tabs_1.Tabs,
              { defaultValue: "available-sale" },
              react_1["default"].createElement(
                "div",
                { className: "grid lg:flex lg:justify-between" },
                react_1["default"].createElement(SectionTitle_1["default"], {
                  title:
                    "APARTMENTS AT " +
                    ((_51 = project.project) === null || _51 === void 0
                      ? void 0
                      : _51.general_information.project_name),
                  className: "hidden uppercase lg:flex lg:text-xl",
                }),
                react_1["default"].createElement(
                  tabs_1.TabsList,
                  {
                    className:
                      "grid h-10 grid-cols-2 gap-1 rounded-full border bg-transparent px-1",
                  },
                  react_1["default"].createElement(
                    tabs_1.TabsTrigger,
                    {
                      value: "available-sale",
                      className:
                        "text-sm hover:rounded-full hover:bg-[#eee] hover:text-[#000] hover:shadow-md data-[state=active]:rounded-full data-[state=active]:bg-black data-[state=active]:text-white data-[state=active]:shadow-md",
                    },
                    "Available Sale"
                  ),
                  react_1["default"].createElement(
                    tabs_1.TabsTrigger,
                    {
                      value: "available-rental",
                      className:
                        "text-sm hover:rounded-full hover:bg-[#eee] hover:text-[#000] hover:shadow-md data-[state=active]:rounded-full data-[state=active]:bg-black data-[state=active]:text-white data-[state=active]:shadow-md",
                    },
                    "Available Rent"
                  )
                )
              ),
              react_1["default"].createElement(
                tabs_1.TabsContent,
                { value: "available-sale" },
                react_1["default"].createElement(
                  table_1.Table,
                  {
                    className:
                      "m-auto mt-5 w-full border-collapse overflow-x-auto border border-[#F3F0F0] md:w-full",
                  },
                  react_1["default"].createElement(
                    table_1.TableHeader,
                    null,
                    react_1["default"].createElement(
                      table_1.TableRow,
                      { className: "border" },
                      react_1["default"].createElement(
                        table_1.TableHead,
                        { className: "border bg-[#FAFAF9] p-4 text-center" },
                        react_1["default"].createElement(
                          "div",
                          { className: " w-40 lg:w-auto" },
                          "Unit"
                        )
                      ),
                      react_1["default"].createElement(
                        table_1.TableHead,
                        { className: "border bg-[#FAFAF9] p-4 text-center" },
                        react_1["default"].createElement(
                          "div",
                          { className: " w-40 lg:w-auto" },
                          "Sqft."
                        )
                      ),
                      react_1["default"].createElement(
                        table_1.TableHead,
                        { className: "border bg-[#FAFAF9] p-4 text-center" },
                        react_1["default"].createElement(
                          "div",
                          { className: " w-40 lg:w-auto" },
                          "Furnishing"
                        )
                      ),
                      react_1["default"].createElement(
                        table_1.TableHead,
                        { className: "border bg-[#FAFAF9] p-4 text-center" },
                        react_1["default"].createElement(
                          "div",
                          { className: " w-40 lg:w-auto" },
                          "Sale Consideration"
                        )
                      ),
                      react_1["default"].createElement(
                        table_1.TableHead,
                        { className: "border bg-[#FAFAF9] p-4 text-center" },
                        react_1["default"].createElement(
                          "div",
                          { className: " w-40 lg:w-auto" },
                          "Rate/sqft."
                        )
                      ),
                      react_1["default"].createElement(
                        table_1.TableHead,
                        { className: "border bg-[#FAFAF9] p-4 text-center" },
                        react_1["default"].createElement(
                          "div",
                          { className: " w-40 lg:w-auto" },
                          "Beds"
                        )
                      ),
                      react_1["default"].createElement(
                        table_1.TableHead,
                        { className: "border bg-[#FAFAF9] p-4 text-center" },
                        react_1["default"].createElement(
                          "div",
                          { className: " w-40 lg:w-auto" },
                          "Baths"
                        )
                      ),
                      react_1["default"].createElement(
                        table_1.TableHead,
                        { className: "border bg-[#FAFAF9] p-4 text-center" },
                        react_1["default"].createElement(
                          "div",
                          { className: " w-40 lg:w-auto" },
                          "Lisitng Broker"
                        )
                      )
                    )
                  ),
                  react_1["default"].createElement(
                    table_1.TableBody,
                    null,
                    listings !== null &&
                      listings !== undefined &&
                      listings.length > 0 &&
                      listings.map(function (item, index) {
                        var _a, _b, _c, _d, _e;
                        var broker = rentBroker.find(function (broker) {
                          var _a, _b, _c;
                          return (
                            ((_b =
                              (_a =
                                broker === null || broker === void 0
                                  ? void 0
                                  : broker.data) === null || _a === void 0
                                ? void 0
                                : _a.agent) === null || _b === void 0
                              ? void 0
                              : _b._id) ===
                            ((_c =
                              item === null || item === void 0
                                ? void 0
                                : item.broker_and_agent) === null ||
                            _c === void 0
                              ? void 0
                              : _c.broker_id)
                          );
                        });
                        return (
                          ((_a =
                            item === null || item === void 0
                              ? void 0
                              : item.commercial_details) === null ||
                          _a === void 0
                            ? void 0
                            : _a.property_purpose) === "sale" &&
                          ((_b =
                            item === null || item === void 0
                              ? void 0
                              : item.commercial_details) === null ||
                          _b === void 0
                            ? void 0
                            : _b.availablility_status) !== "null" &&
                          ((_c =
                            item === null || item === void 0
                              ? void 0
                              : item.commercial_details) === null ||
                          _c === void 0
                            ? void 0
                            : _c.availablility_status) !== null &&
                          ((_d =
                            item === null || item === void 0
                              ? void 0
                              : item.commercial_details) === null ||
                          _d === void 0
                            ? void 0
                            : _d.availablility_status.name) === "Available" &&
                          react_1["default"].createElement(
                            table_1.TableRow,
                            { key: index },
                            react_1["default"].createElement(
                              table_1.TableCell,
                              { className: "border p-4" },
                              react_1["default"].createElement(
                                link_1["default"],
                                {
                                  href: "/listing/" + item._id,
                                  className: "text-sm text-blue-400",
                                  target: "_blank",
                                },
                                item.listing_details.listing_name
                                  ? item.listing_details.listing_name
                                  : null
                              )
                            ),
                            react_1["default"].createElement(
                              table_1.TableCell,
                              { className: "border p-4" },
                              react_1["default"].createElement(
                                "p",
                                {
                                  className:
                                    "text-center text-sm text-[#242424]",
                                },
                                item.listing_details.area
                                  ? item.listing_details.area
                                  : null
                              )
                            ),
                            react_1["default"].createElement(
                              table_1.TableCell,
                              { className: "border p-4" },
                              react_1["default"].createElement(
                                "p",
                                {
                                  className:
                                    "text-right text-sm text-[#242424]",
                                },
                                item.commercial_details.furnishing.name
                                  ? item.commercial_details.furnishing.name
                                  : null
                              )
                            ),
                            react_1["default"].createElement(
                              table_1.TableCell,
                              { className: "border p-4" },
                              react_1["default"].createElement(
                                "p",
                                {
                                  className:
                                    "text-right text-sm text-[#242424]",
                                },
                                "\u20B9",
                                " ",
                                item.commercial_details.sale_considration
                                  ? item.commercial_details.sale_considration.toLocaleString(
                                      "en-IN"
                                    )
                                  : null
                              )
                            ),
                            react_1["default"].createElement(
                              table_1.TableCell,
                              { className: "border p-4" },
                              react_1["default"].createElement(
                                "p",
                                {
                                  className:
                                    "text-right text-sm text-[#242424]",
                                },
                                "\u20B9",
                                " ",
                                item.commercial_details.avg_rate_per_sqft
                                  ? item.commercial_details.avg_rate_per_sqft.toLocaleString(
                                      "en-IN"
                                    )
                                  : null
                              )
                            ),
                            react_1["default"].createElement(
                              table_1.TableCell,
                              { className: "border p-4" },
                              react_1["default"].createElement(
                                "p",
                                {
                                  className:
                                    "text-center text-sm text-[#242424]",
                                },
                                "3"
                              )
                            ),
                            react_1["default"].createElement(
                              table_1.TableCell,
                              { className: "border p-4" },
                              react_1["default"].createElement(
                                "p",
                                {
                                  className:
                                    "text-center text-sm text-[#242424]",
                                },
                                " ",
                                item.listing_details.no_of_bathrooms
                                  ? item.listing_details.no_of_bathrooms
                                  : null
                              )
                            ),
                            react_1["default"].createElement(
                              table_1.TableCell,
                              { className: "border p-4 text-center" },
                              broker
                                ? react_1["default"].createElement(
                                    AgentModal_1.AgentModal,
                                    {
                                      brokers:
                                        (_e =
                                          item === null || item === void 0
                                            ? void 0
                                            : item.broker_and_agent) === null ||
                                        _e === void 0
                                          ? void 0
                                          : _e.broker_id,
                                    },
                                    react_1["default"].createElement(
                                      button_1.Button,
                                      {
                                        variant: "ghost",
                                        className:
                                          "cursor-pointer text-sm text-blue-400 hover:bg-transparent",
                                      },
                                      broker.data.agent.fname +
                                        " " +
                                        broker.data.agent.lname
                                    )
                                  )
                                : react_1["default"].createElement(
                                    skeleton_1.Skeleton,
                                    { className: "h-5 w-full" }
                                  )
                            )
                          )
                        );
                      })
                  )
                )
              ),
              react_1["default"].createElement(
                tabs_1.TabsContent,
                { value: "available-rental" },
                react_1["default"].createElement(
                  table_1.Table,
                  {
                    className:
                      "m-auto mt-5 w-full border-collapse overflow-x-auto border border-[#F3F0F0] md:w-full",
                  },
                  react_1["default"].createElement(
                    table_1.TableHeader,
                    null,
                    react_1["default"].createElement(
                      table_1.TableRow,
                      { className: "border" },
                      react_1["default"].createElement(
                        table_1.TableHead,
                        { className: "border bg-[#FAFAF9] p-4 text-center" },
                        react_1["default"].createElement(
                          "div",
                          { className: " w-40 lg:w-auto" },
                          "Unit"
                        )
                      ),
                      react_1["default"].createElement(
                        table_1.TableHead,
                        { className: "border bg-[#FAFAF9] p-4 text-center" },
                        react_1["default"].createElement(
                          "div",
                          { className: " w-40 lg:w-auto" },
                          "Sqft."
                        )
                      ),
                      react_1["default"].createElement(
                        table_1.TableHead,
                        { className: "border bg-[#FAFAF9] p-4 text-center" },
                        react_1["default"].createElement(
                          "div",
                          { className: " w-40 lg:w-auto" },
                          "Furnishing"
                        )
                      ),
                      react_1["default"].createElement(
                        table_1.TableHead,
                        { className: "border bg-[#FAFAF9] p-4 text-center" },
                        react_1["default"].createElement(
                          "div",
                          { className: " w-40 lg:w-auto" },
                          "Monthly Rent"
                        )
                      ),
                      react_1["default"].createElement(
                        table_1.TableHead,
                        { className: "border bg-[#FAFAF9] p-4 text-center" },
                        react_1["default"].createElement(
                          "div",
                          { className: " w-40 lg:w-auto" },
                          "Rate/sqft."
                        )
                      ),
                      react_1["default"].createElement(
                        table_1.TableHead,
                        { className: "border bg-[#FAFAF9] p-4 text-center" },
                        react_1["default"].createElement(
                          "div",
                          { className: " w-40 lg:w-auto" },
                          "Beds"
                        )
                      ),
                      react_1["default"].createElement(
                        table_1.TableHead,
                        { className: "border bg-[#FAFAF9] p-4 text-center" },
                        react_1["default"].createElement(
                          "div",
                          { className: " w-40 lg:w-auto" },
                          "Baths"
                        )
                      ),
                      react_1["default"].createElement(
                        table_1.TableHead,
                        { className: "border bg-[#FAFAF9] p-4 text-center" },
                        react_1["default"].createElement(
                          "div",
                          { className: " w-40 lg:w-auto" },
                          "Lisitng Broker"
                        )
                      )
                    )
                  ),
                  react_1["default"].createElement(
                    table_1.TableBody,
                    null,
                    listings !== null &&
                      listings !== undefined &&
                      listings.length > 0 &&
                      listings.map(function (item, index) {
                        var _a;
                        var broker = rentBroker.find(function (broker) {
                          var _a, _b, _c;
                          return (
                            ((_b =
                              (_a =
                                broker === null || broker === void 0
                                  ? void 0
                                  : broker.data) === null || _a === void 0
                                ? void 0
                                : _a.agent) === null || _b === void 0
                              ? void 0
                              : _b._id) ===
                            ((_c =
                              item === null || item === void 0
                                ? void 0
                                : item.broker_and_agent) === null ||
                            _c === void 0
                              ? void 0
                              : _c.broker_id)
                          );
                        });
                        return (
                          item.commercial_details.property_purpose === "rent" &&
                          item.commercial_details.availablility_status !==
                            "null" &&
                          item.commercial_details.availablility_status !==
                            null &&
                          item.commercial_details.availablility_status.name ===
                            "Available" &&
                          react_1["default"].createElement(
                            table_1.TableRow,
                            { key: index },
                            react_1["default"].createElement(
                              table_1.TableCell,
                              { className: "border p-4" },
                              react_1["default"].createElement(
                                link_1["default"],
                                {
                                  href: "/listing/" + item._id,
                                  className: "text-sm text-blue-400",
                                  target: "_blank",
                                },
                                item.listing_details.listing_name
                                  ? item.listing_details.listing_name
                                  : null
                              )
                            ),
                            react_1["default"].createElement(
                              table_1.TableCell,
                              { className: "border p-4" },
                              react_1["default"].createElement(
                                "p",
                                {
                                  className:
                                    "text-center text-sm text-[#242424]",
                                },
                                item.listing_details.area
                                  ? item.listing_details.area
                                  : null
                              )
                            ),
                            react_1["default"].createElement(
                              table_1.TableCell,
                              { className: "border p-4" },
                              react_1["default"].createElement(
                                "p",
                                {
                                  className:
                                    "text-right text-sm text-[#242424]",
                                },
                                item.commercial_details.furnishing.name
                                  ? item.commercial_details.furnishing.name
                                  : null
                              )
                            ),
                            react_1["default"].createElement(
                              table_1.TableCell,
                              { className: "border p-4" },
                              react_1["default"].createElement(
                                "p",
                                {
                                  className:
                                    "text-right text-sm text-[#242424]",
                                },
                                "\u20B9",
                                item.commercial_details.monthly_rent
                                  ? item.commercial_details.monthly_rent.toLocaleString(
                                      "en-IN"
                                    )
                                  : null
                              )
                            ),
                            react_1["default"].createElement(
                              table_1.TableCell,
                              { className: "border p-4" },
                              react_1["default"].createElement(
                                "p",
                                {
                                  className:
                                    "text-right text-sm text-[#242424]",
                                },
                                "\u20B9",
                                " ",
                                item.commercial_details.avg_rate_per_sqft
                                  ? item.commercial_details.avg_rate_per_sqft.toLocaleString(
                                      "en-IN"
                                    )
                                  : null
                              )
                            ),
                            react_1["default"].createElement(
                              table_1.TableCell,
                              { className: "border p-4" },
                              react_1["default"].createElement(
                                "p",
                                {
                                  className:
                                    "text-center text-sm text-[#242424]",
                                },
                                "3"
                              )
                            ),
                            react_1["default"].createElement(
                              table_1.TableCell,
                              { className: "border p-4" },
                              react_1["default"].createElement(
                                "p",
                                {
                                  className:
                                    "text-center text-sm text-[#242424]",
                                },
                                " ",
                                item.listing_details.no_of_bathrooms
                                  ? item.listing_details.no_of_bathrooms
                                  : null
                              )
                            ),
                            react_1["default"].createElement(
                              table_1.TableCell,
                              { className: "border p-4 text-center" },
                              broker
                                ? react_1["default"].createElement(
                                    AgentModal_1.AgentModal,
                                    {
                                      brokers:
                                        (_a =
                                          item === null || item === void 0
                                            ? void 0
                                            : item.broker_and_agent) === null ||
                                        _a === void 0
                                          ? void 0
                                          : _a.broker_id,
                                    },
                                    react_1["default"].createElement(
                                      button_1.Button,
                                      {
                                        variant: "ghost",
                                        className:
                                          "cursor-pointer text-sm text-blue-400 hover:bg-transparent",
                                      },
                                      broker.data.agent.fname +
                                        " " +
                                        broker.data.agent.lname
                                    )
                                  )
                                : react_1["default"].createElement(
                                    skeleton_1.Skeleton,
                                    { className: "h-5 w-full" }
                                  )
                            )
                          )
                        );
                      })
                  )
                )
              )
            )
          ),
          react_1["default"].createElement(
            Section_1["default"],
            { className: "py-5" },
            react_1["default"].createElement(SectionTitle_1["default"], {
              title:
                "TRANSACTIONS OF " +
                ((_52 = project.project) === null || _52 === void 0
                  ? void 0
                  : _52.general_information.project_name),
              className:
                "mb-5 flex justify-center text-center uppercase lg:hidden",
            }),
            react_1["default"].createElement(
              tabs_1.Tabs,
              { defaultValue: "available-sale" },
              react_1["default"].createElement(
                "div",
                { className: "grid lg:flex lg:justify-between" },
                react_1["default"].createElement(SectionTitle_1["default"], {
                  title:
                    "TRANSACTIONS OF " +
                    ((_53 = project.project) === null || _53 === void 0
                      ? void 0
                      : _53.general_information.project_name),
                  className: "hidden uppercase lg:flex lg:text-xl",
                }),
                react_1["default"].createElement(
                  tabs_1.TabsList,
                  {
                    className:
                      "grid h-10 grid-cols-2 gap-1 rounded-full border bg-transparent px-1",
                  },
                  react_1["default"].createElement(
                    tabs_1.TabsTrigger,
                    {
                      value: "available-sale",
                      className:
                        "text-sm hover:rounded-full hover:bg-[#eee] hover:text-[#000] hover:shadow-md data-[state=active]:rounded-full data-[state=active]:bg-black data-[state=active]:text-white data-[state=active]:shadow-md",
                    },
                    "Recent Sale"
                  ),
                  react_1["default"].createElement(
                    tabs_1.TabsTrigger,
                    {
                      value: "available-rental",
                      className:
                        "text-sm hover:rounded-full hover:bg-[#eee] hover:text-[#000] hover:shadow-md data-[state=active]:rounded-full data-[state=active]:bg-black data-[state=active]:text-white data-[state=active]:shadow-md",
                    },
                    "Recent Rent"
                  )
                )
              ),
              react_1["default"].createElement(
                tabs_1.TabsContent,
                { value: "available-sale" },
                react_1["default"].createElement(
                  "div",
                  { className: "mt-5 " },
                  react_1["default"].createElement(
                    SaleTransaction_1["default"],
                    { data: projectID }
                  )
                )
              ),
              react_1["default"].createElement(
                tabs_1.TabsContent,
                { value: "available-rental" },
                react_1["default"].createElement(
                  "div",
                  { className: "mt-5 " },
                  react_1["default"].createElement(
                    RentTransaction_1["default"],
                    { data: projectID }
                  )
                )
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
          ),
          react_1["default"].createElement(
            Section_1["default"],
            { className: "bg-[#FAF6F1] py-5 lg:bg-transparent" },
            react_1["default"].createElement(SectionTitle_1["default"], {
              title: " PROJECT AMENITIES",
              className: "my-10 text-center",
            }),
            react_1["default"].createElement(
              "div",
              { className: "grid grid-cols-2 gap-4 lg:grid-cols-5 lg:gap-8" },
              project &&
                project["project"]["amenities"].length > 0 &&
                project["project"]["amenities"].map(function (item, index) {
                  var icon =
                    "https://api.rezide.in/v1/admin/repository/amenities/icon/" +
                    item +
                    ".svg";
                  return react_1["default"].createElement(
                    AmenityCard_1["default"],
                    {
                      key: index,
                      image: icon ? icon : "/assets/icons/1.svg",
                      title: item,
                    }
                  );
                })
            )
          ),
          filterSimilarProjects &&
            filterSimilarProjects.length > 0 &&
            react_1["default"].createElement(
              Section_1["default"],
              { className: "py-5" },
              react_1["default"].createElement(SectionTitle_1["default"], {
                title: "SIMILAR PROJECTS",
                className: "mb-5 text-center",
              }),
              react_1["default"].createElement(
                CarouselSimilarProject_1.CarouselSimilarProject,
                { data: filterSimilarProjects, availables: availables }
              )
            ),
          filterNearByProjects &&
            filterNearByProjects.length > 0 &&
            react_1["default"].createElement(
              Section_1["default"],
              { className: "py-5" },
              react_1["default"].createElement(SectionTitle_1["default"], {
                title: "NEARBY PROJECTS",
                className: "mb-5 text-center",
              }),
              react_1["default"].createElement(
                CarouselNearProject_1.CarouselNearProject,
                { data: filterNearByProjects, projectID: projectID }
              )
            ),
          userInfo
            ? react_1["default"].createElement(
                Section_1["default"],
                { className: "py-5" },
                react_1["default"].createElement(SectionTitle_1["default"], {
                  title: "COMPARE THIS PROJECT",
                  className: "mb-5 text-center",
                }),
                react_1["default"].createElement(Project_1["default"], null)
              )
            : ""
        )
  );
};
exports["default"] = Project;
