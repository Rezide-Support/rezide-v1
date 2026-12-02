"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g;
    return g = { next: verb(0), "throw": verb(1), "return": verb(2) }, typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (_) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
exports.__esModule = true;
var react_1 = require("react");
var table_1 = require("@/components/ui/table");
var transactionApiSlice_1 = require("@/lib/slice/api/transactionApiSlice");
var navigation_1 = require("next/navigation");
var hooks_1 = require("@/lib/hooks");
var utils_1 = require("@/lib/utils");
var button_1 = require("@/components/ui/button");
var link_1 = require("next/link");
var GetData_1 = require("@/data/GetData");
var inventoryApiSlice_1 = require("@/lib/slice/api/inventoryApiSlice");
var DrawerMenu_1 = require("@/components/elements/DrawerMenu");
var SignInMobile_1 = require("@/features/authentication/SignInMobile");
var RentTransaction = function (_a) {
    var _b, _c, _d, _e;
    var data = _a.data;
    var _f = react_1["default"].useState(null), datas = _f[0], setDatas = _f[1];
    var _g = react_1["default"].useState(true), isLoading = _g[0], setIsLoading = _g[1];
    var _h = react_1["default"].useState(null), error = _h[0], setError = _h[1];
    var _j = react_1["default"].useState([]), units = _j[0], setUnits = _j[1];
    var params = navigation_1.useSearchParams();
    var userInfo = hooks_1.useAppSelector(function (state) { return state.auth; }).userInfo;
    var filters = {}; // Add index signature to allow indexing with a string
    Array.from(params.entries()).forEach(function (_a) {
        var key = _a[0], value = _a[1];
        filters[key] = value.split(",");
    });
    var param = filters;
    //get url data
    var pageNo = Number(param.page ? param.page : 1); //default 1
    var pageSize = Number(param.pageSize ? param.pageSize : 5); //default 9
    var projectID = (_c = (_b = data === null || data === void 0 ? void 0 : data.listing_details) === null || _b === void 0 ? void 0 : _b.project) === null || _c === void 0 ? void 0 : _c._id;
    var type = ((_d = data.commercial_details) === null || _d === void 0 ? void 0 : _d.property_purpose) === "rent" ? "Rental" : "Sale";
    var args = new URLSearchParams();
    args.set("page", "" + pageNo);
    args.set("pageSize", "" + pageSize);
    var url = "" + args.toString();
    var filterData = {
        projectIds: [projectID],
        transaction_type: type
    };
    var transactions = transactionApiSlice_1.useGetTransactionsQuery({ url: url, filterData: filterData }).data;
    var getUnits = inventoryApiSlice_1.useGetUnitByUnitIDMutation()[0];
    react_1["default"].useEffect(function () {
        var fetchData = function () { return __awaiter(void 0, void 0, void 0, function () {
            var promises, transactionData, error_1;
            var _a;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0:
                        if (!transactions) return [3 /*break*/, 4];
                        _b.label = 1;
                    case 1:
                        _b.trys.push([1, 3, , 4]);
                        promises = (_a = transactions === null || transactions === void 0 ? void 0 : transactions.data) === null || _a === void 0 ? void 0 : _a.map(function (item) { return __awaiter(void 0, void 0, void 0, function () {
                            var data;
                            var _a, _b;
                            return __generator(this, function (_c) {
                                switch (_c.label) {
                                    case 0: return [4 /*yield*/, getUnits((_b = (_a = item === null || item === void 0 ? void 0 : item.property_details) === null || _a === void 0 ? void 0 : _a.unit_no) === null || _b === void 0 ? void 0 : _b.value)];
                                    case 1:
                                        data = _c.sent();
                                        return [2 /*return*/, data];
                                }
                            });
                        }); });
                        return [4 /*yield*/, Promise.all(promises)];
                    case 2:
                        transactionData = _b.sent();
                        setUnits(transactionData);
                        return [3 /*break*/, 4];
                    case 3:
                        error_1 = _b.sent();
                        console.error("Error fetching data:", error_1);
                        return [3 /*break*/, 4];
                    case 4: return [2 /*return*/];
                }
            });
        }); };
        fetchData();
    }, [transactions, getUnits]);
    return (react_1["default"].createElement(react_1["default"].Fragment, null,
        react_1["default"].createElement(table_1.Table, { className: "m-auto w-full border-collapse overflow-x-auto border border-[#F3F0F0]" },
            react_1["default"].createElement(table_1.TableHeader, null,
                react_1["default"].createElement(table_1.TableRow, { className: "bg-[#FAFAF9]" },
                    react_1["default"].createElement(table_1.TableHead, { className: "text-xs font-semibold text-[#242424] lg:text-sm" },
                        react_1["default"].createElement("div", { className: "flex w-[110px] lg:hidden" }, "Trans. date"),
                        react_1["default"].createElement("div", { className: "hidden w-[150px] lg:flex" }, "Transaction date")),
                    react_1["default"].createElement(table_1.TableHead, { className: "text-xs font-semibold text-[#242424] lg:text-sm" },
                        react_1["default"].createElement("div", { className: "flex w-[110px]" }, "Wing")),
                    react_1["default"].createElement(table_1.TableHead, { className: "text-xs font-semibold text-[#242424] lg:text-sm" },
                        react_1["default"].createElement("div", { className: "flex w-[90px]" }, "Flat no.")),
                    react_1["default"].createElement(table_1.TableHead, { className: "text-xs font-semibold text-[#242424] lg:text-sm" },
                        react_1["default"].createElement("div", { className: "flex w-[80px] lg:hidden" }, "Config"),
                        react_1["default"].createElement("div", { className: "hidden w-[150px] lg:flex" }, "Configuration")),
                    react_1["default"].createElement(table_1.TableHead, { className: "text-xs font-semibold text-[#242424] lg:text-sm" },
                        react_1["default"].createElement("div", { className: "flex w-[110px] lg:hidden" }, "Area (sqft.)"),
                        react_1["default"].createElement("div", { className: "hidden w-[110px] lg:flex" }, "Area (in sqft.)")),
                    react_1["default"].createElement(table_1.TableHead, { className: "text-xs font-semibold text-[#242424] lg:text-sm" },
                        react_1["default"].createElement("div", { className: "flex w-[110px] lg:hidden lg:justify-end " }, "S.D."),
                        react_1["default"].createElement("div", { className: "hidden w-[150px] lg:flex lg:justify-end " }, "Security Deposit")),
                    react_1["default"].createElement(table_1.TableHead, { className: "text-xs font-semibold text-[#242424] lg:text-sm" },
                        react_1["default"].createElement("div", { className: "flex w-[110px] lg:justify-end " }, "Montly Rent")),
                    react_1["default"].createElement(table_1.TableHead, { className: "text-xs font-semibold text-[#242424] lg:text-sm" },
                        react_1["default"].createElement("div", { className: "flex w-[110px] lg:justify-end " }, "Rate per sqft.")))),
            react_1["default"].createElement(table_1.TableBody, null,
                userInfo
                    ? (_e = transactions === null || transactions === void 0 ? void 0 : transactions.data) === null || _e === void 0 ? void 0 : _e.map(function (item, index) {
                        var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k, _l, _m, _o, _p, _q, _r, _s, _t, _u, _v, _w, _x, _y, _z, _0, _1, _2, _3, _4, _5, _6, _7, _8, _9, _10, _11;
                        var configuration = (_c = (_b = (_a = units[index]) === null || _a === void 0 ? void 0 : _a.data) === null || _b === void 0 ? void 0 : _b.project_id) === null || _c === void 0 ? void 0 : _c.configuration.filter(function (list) { var _a, _b; return list._id === ((_b = (_a = units[index]) === null || _a === void 0 ? void 0 : _a.data) === null || _b === void 0 ? void 0 : _b.config_id); });
                        var value = ((_d = item.transaction_details) === null || _d === void 0 ? void 0 : _d.rate_per_month) ? (_f = (_e = item.transaction_details) === null || _e === void 0 ? void 0 : _e.rate_per_month) === null || _f === void 0 ? void 0 : _f.replace(/\?/g, "") : null;
                        var area = configuration && ((_g = configuration === null || configuration === void 0 ? void 0 : configuration[0]) === null || _g === void 0 ? void 0 : _g.rera_area) !== "-"
                            ? (_h = configuration === null || configuration === void 0 ? void 0 : configuration[0]) === null || _h === void 0 ? void 0 : _h.rera_area : ((_j = configuration === null || configuration === void 0 ? void 0 : configuration[0]) === null || _j === void 0 ? void 0 : _j.carpet_area) !== "-"
                            ? (_k = configuration === null || configuration === void 0 ? void 0 : configuration[0]) === null || _k === void 0 ? void 0 : _k.carpet_area : ((_l = configuration === null || configuration === void 0 ? void 0 : configuration[0]) === null || _l === void 0 ? void 0 : _l.builtup_area) !== "-"
                            ? (_m = configuration === null || configuration === void 0 ? void 0 : configuration[0]) === null || _m === void 0 ? void 0 : _m.builtup_area : ((_o = configuration === null || configuration === void 0 ? void 0 : configuration[0]) === null || _o === void 0 ? void 0 : _o.total_sellable_area) !== "-"
                            ? (_p = configuration === null || configuration === void 0 ? void 0 : configuration[0]) === null || _p === void 0 ? void 0 : _p.total_sellable_area : null;
                        var areaLabel = configuration && ((_q = configuration === null || configuration === void 0 ? void 0 : configuration[0]) === null || _q === void 0 ? void 0 : _q.rera_area) !== "-"
                            ? "RERA"
                            : ((_r = configuration === null || configuration === void 0 ? void 0 : configuration[0]) === null || _r === void 0 ? void 0 : _r.carpet_area) !== "-"
                                ? "Carpet"
                                : ((_s = configuration === null || configuration === void 0 ? void 0 : configuration[0]) === null || _s === void 0 ? void 0 : _s.builtup_area) !== "-"
                                    ? "Built-up"
                                    : ((_t = configuration === null || configuration === void 0 ? void 0 : configuration[0]) === null || _t === void 0 ? void 0 : _t.total_sellable_area) !== "-"
                                        ? "Sellable"
                                        : "Area";
                        var rpf = value && Number(value.replace(/,/g, "")) / Number(area);
                        return (react_1["default"].createElement(table_1.TableRow, { key: index },
                            react_1["default"].createElement(table_1.TableCell, { className: "p-4 text-xs lg:text-sm" }, ((_u = item === null || item === void 0 ? void 0 : item.transaction_details) === null || _u === void 0 ? void 0 : _u.transaction_date) ? new Date((_v = item === null || item === void 0 ? void 0 : item.transaction_details) === null || _v === void 0 ? void 0 : _v.transaction_date).toLocaleDateString("en-US", {
                                day: "2-digit",
                                month: "short",
                                year: "numeric"
                            })
                                : "-"),
                            react_1["default"].createElement(table_1.TableCell, { className: "text-xs lg:text-sm" }, ((_x = (_w = item === null || item === void 0 ? void 0 : item.property_details) === null || _w === void 0 ? void 0 : _w.tower) === null || _x === void 0 ? void 0 : _x.label) ? (_z = (_y = item === null || item === void 0 ? void 0 : item.property_details) === null || _y === void 0 ? void 0 : _y.tower) === null || _z === void 0 ? void 0 : _z.label : "-"),
                            react_1["default"].createElement(table_1.TableCell, { className: "text-xs lg:text-sm" }, ((_1 = (_0 = item === null || item === void 0 ? void 0 : item.property_details) === null || _0 === void 0 ? void 0 : _0.unit_no) === null || _1 === void 0 ? void 0 : _1.label) ? (_3 = (_2 = item === null || item === void 0 ? void 0 : item.property_details) === null || _2 === void 0 ? void 0 : _2.unit_no) === null || _3 === void 0 ? void 0 : _3.label : "-"),
                            react_1["default"].createElement(table_1.TableCell, { className: "text-xs lg:text-sm" }, configuration && ((_4 = configuration[0]) === null || _4 === void 0 ? void 0 : _4.bhk)
                                ? (_5 = configuration[0]) === null || _5 === void 0 ? void 0 : _5.bhk : ""),
                            react_1["default"].createElement(table_1.TableCell, { className: "text-xs lg:text-sm" }, area ? Math.ceil(area) + " (" + areaLabel + ")" : "-"),
                            react_1["default"].createElement(table_1.TableCell, { className: " text-xs lg:text-right lg:text-sm" }, ((_6 = item === null || item === void 0 ? void 0 : item.transaction_details) === null || _6 === void 0 ? void 0 : _6.security_deposit) ? "\u20B9 " + ((_8 = (_7 = item.transaction_details) === null || _7 === void 0 ? void 0 : _7.security_deposit) === null || _8 === void 0 ? void 0 : _8.replace(/\?/g, "").toLocaleString("en-IN")) + "/-"
                                : "-"),
                            react_1["default"].createElement(table_1.TableCell, { className: "text-xs lg:text-right lg:text-sm" }, ((_9 = item === null || item === void 0 ? void 0 : item.transaction_details) === null || _9 === void 0 ? void 0 : _9.rate_per_month) ? "\u20B9 " + ((_11 = (_10 = item.transaction_details) === null || _10 === void 0 ? void 0 : _10.rate_per_month) === null || _11 === void 0 ? void 0 : _11.replace(/\?/g, "").toLocaleString("en-IN")) + "/-"
                                : "-"),
                            react_1["default"].createElement(table_1.TableCell, { className: "text-xs lg:text-right lg:text-sm" }, rpf && "\u20B9 " + Math.ceil(rpf).toLocaleString("en-IN") + "/-")));
                    }) : GetData_1.TranDummy === null || GetData_1.TranDummy === void 0 ? void 0 : GetData_1.TranDummy.map(function (item, index) {
                    return (react_1["default"].createElement(table_1.TableRow, { key: index, className: utils_1.cn(!(userInfo === null || userInfo === void 0 ? void 0 : userInfo.data) && "bg-white blur-sm") },
                        react_1["default"].createElement(table_1.TableCell, { className: "p-4" }, item === null || item === void 0 ? void 0 : item.date),
                        react_1["default"].createElement(table_1.TableCell, null, item === null || item === void 0 ? void 0 : item.wing),
                        react_1["default"].createElement(table_1.TableCell, null, item === null || item === void 0 ? void 0 : item.floor),
                        react_1["default"].createElement(table_1.TableCell, null, item === null || item === void 0 ? void 0 : item.flat),
                        react_1["default"].createElement(table_1.TableCell, null, item === null || item === void 0 ? void 0 : item.config),
                        react_1["default"].createElement(table_1.TableCell, null, item === null || item === void 0 ? void 0 : item.area),
                        react_1["default"].createElement(table_1.TableCell, null, item === null || item === void 0 ? void 0 : item.sd),
                        react_1["default"].createElement(table_1.TableCell, null, item === null || item === void 0 ? void 0 : item.rpf)));
                }),
                !(userInfo === null || userInfo === void 0 ? void 0 : userInfo.data) && (react_1["default"].createElement("div", { className: "absolute bottom-0 left-0 right-0 top-0 flex items-center justify-center" },
                    react_1["default"].createElement("div", { className: "hidden lg:block" },
                        react_1["default"].createElement(button_1.Button, { asChild: true },
                            react_1["default"].createElement(link_1["default"], { href: "?modal=signIn" }, "Login to view "))),
                    react_1["default"].createElement("div", { className: "block lg:hidden" },
                        react_1["default"].createElement(DrawerMenu_1.DrawerMenu, { title: "Sign In", contentClassName: "max-h-[90vh]", content: function () { return (react_1["default"].createElement("div", { className: "mx-auto w-full max-w-md overflow-auto" },
                                react_1["default"].createElement(SignInMobile_1.SignInMobile, null))); } },
                            react_1["default"].createElement(button_1.Button, null, "Login to view")))))))));
};
exports["default"] = RentTransaction;
