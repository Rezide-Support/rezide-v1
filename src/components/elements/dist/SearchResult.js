"use strict";
exports.__esModule = true;
var react_1 = require("react");
var select_1 = require("@/components/ui/select");
var GetData_1 = require("@/data/GetData");
var navigation_1 = require("next/navigation");
var SearchResult = function (_a) {
  var _b, _c;
  var data = _a.data;
  var AllProjectsOptionss = GetData_1.AllProjectsOptions;
  var push = navigation_1.useRouter().push;
  var searchParams = navigation_1.useSearchParams();
  var params = new URLSearchParams(
    searchParams === null || searchParams === void 0
      ? void 0
      : searchParams.toString()
  );
  var sortBy =
    (_b =
      params === null || params === void 0 ? void 0 : params.get("sortBy")) !==
      null && _b !== void 0
      ? _b
      : undefined;
  var handleFilter = function (key, value) {
    if (Array.isArray(value) && !value.length) {
      params["delete"](key);
    } else {
      if (Array.isArray(value) && value.length > 0) {
        params.set(key, value.join(","));
      } else {
        params.set(key, value.toString());
      }
    }
    push("?" + params.toString());
  };
  var totalResults = Number(
    (data === null || data === void 0 ? void 0 : data.total) || 0
  );
  var pageSize = Number(
    (data === null || data === void 0 ? void 0 : data.pageSize) || 0
  );
  var currentPage = Number(
    (data === null || data === void 0 ? void 0 : data.pageNo) || 1
  );
  var hasPaginationWindow = totalResults > 0 && pageSize > 0;
  var startResult = hasPaginationWindow
    ? (currentPage - 1) * pageSize + 1
    : 0;
  var endResult = hasPaginationWindow
    ? Math.min(totalResults, startResult + pageSize - 1)
    : 0;
  var showSingleResult = startResult === endResult;
  return react_1["default"].createElement(
    react_1["default"].Fragment,
    null,
    react_1["default"].createElement(
      "div",
      { className: "my-4 grid gap-4 md:gap-0 md:flex justify-between" },
      react_1["default"].createElement(
        "div",
        { className: "pt-2 text-sm  text-[#000000]" },
        react_1["default"].createElement(
          "span",
          { className: "mr-1" },
          "Showing"
        ),
        react_1["default"].createElement("b", null, startResult),
        !showSingleResult &&
          react_1["default"].createElement(
            react_1["default"].Fragment,
            null,
            react_1["default"].createElement("span", { className: "m-1" }, "to"),
            react_1["default"].createElement("b", null, endResult)
          ),
        react_1["default"].createElement("span", { className: "m-1" }, "of"),
        react_1["default"].createElement("b", null, totalResults),
        react_1["default"].createElement(
          "span",
          { className: "ml-1" },
          "results"
        )
      ),
      react_1["default"].createElement(
        "div",
        { className: "flex items-center gap-1 text-sm" },
        "Sort By",
        react_1["default"].createElement(
          select_1.Select,
          {
            value: sortBy,
            onValueChange: function (value) {
              return handleFilter("sortBy", value);
            },
          },
          react_1["default"].createElement(
            select_1.SelectTrigger,
            { className: "w-[180px]" },
            react_1["default"].createElement(select_1.SelectValue, {
              placeholder:
                (_c = AllProjectsOptionss[0]) === null || _c === void 0
                  ? void 0
                  : _c.name,
            })
          ),
          react_1["default"].createElement(
            select_1.SelectContent,
            null,
            react_1["default"].createElement(
              select_1.SelectGroup,
              null,
              AllProjectsOptionss.map(function (item, index) {
                return react_1["default"].createElement(
                  select_1.SelectItem,
                  {
                    key: index,
                    value: item === null || item === void 0 ? void 0 : item._id,
                  },
                  item === null || item === void 0 ? void 0 : item.name
                );
              })
            )
          )
        )
      )
    )
  );
};
exports["default"] = SearchResult;
