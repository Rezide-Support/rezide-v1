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
exports.ShareCard = void 0;
var react_1 = require("react");
var button_1 = require("@/components/ui/button");
var link_1 = require("next/link");
var Icon_1 = require("../elements/Icon");
var image_1 = require("next/image");
var clipboard_copy_1 = require("clipboard-copy");
function ShareCard(_a) {
  var _this = this;
  var photos = _a.photos,
    name = _a.name,
    id = _a.id,
    bhk = _a.bhk,
    children = _a.children,
    fullUrl = _a.fullUrl,
    price = _a.price;
  var _b = react_1["default"].useState(false),
    isCopied = _b[0],
    setIsCopied = _b[1];
  var _c = react_1["default"].useState(false),
    imageLoaded = _c[0],
    setImageLoaded = _c[1];
  var handleCopyClick = function () {
    return __awaiter(_this, void 0, void 0, function () {
      var error_1;
      return __generator(this, function (_a) {
        switch (_a.label) {
          case 0:
            _a.trys.push([0, 2, , 3]);
            return [4 /*yield*/, clipboard_copy_1["default"](fullUrl)];
          case 1:
            _a.sent();
            setIsCopied(true);
            // Reset isCopied after some time (e.g., 3 seconds)
            setTimeout(function () {
              setIsCopied(false);
            }, 5000); // 3000 milliseconds = 3 seconds
            return [3 /*break*/, 3];
          case 2:
            error_1 = _a.sent();
            console.error("Failed to copy:", error_1);
            return [3 /*break*/, 3];
          case 3:
            return [2 /*return*/];
        }
      });
    });
  };
  var image = photos
    ? "https://api.rezide.in/v1/admin/file/upload/" +
      (photos === null || photos === void 0 ? void 0 : photos.url)
    : "/assets/image/empty.gif";
  var handleImageLoad = function () {
    setImageLoaded(true);
  };
  return react_1["default"].createElement(
    "div",
    { className: "p-4" },
    react_1["default"].createElement(
      "div",
      { className: "flex h-[150px] w-full items-center gap-4" },
      react_1["default"].createElement(
        "div",
        null,
        imageLoaded
          ? react_1["default"].createElement(image_1["default"], {
              src: image,
              alt: "",
              height: 150,
              width: 180,
              priority: true,
              className: "h-[150px] w-[180px] rounded-xl object-cover",
              onLoad: handleImageLoad,
            })
          : react_1["default"].createElement(image_1["default"], {
              src: "/assets/image/empty.gif",
              alt: "",
              height: 150,
              width: 180,
              priority: true,
              className: "h-[150px] w-[180px]  rounded-xl object-cover",
              onLoad: handleImageLoad,
            })
      ),
      react_1["default"].createElement(
        "div",
        null,
        react_1["default"].createElement(
          "h4",
          { className: "text-sm text-muted-foreground lg:text-base" },
          name ? name : ""
        ),
        react_1["default"].createElement(
          "h4",
          { className: "text-sm text-muted-foreground lg:text-base" },
          bhk ? bhk : ""
        ),
        react_1["default"].createElement(
          "h4",
          { className: "text-sm text-muted-foreground lg:text-base" },
          price ? price : ""
        )
      )
    ),
    react_1["default"].createElement(
      "div",
      { className: "mt-5 flex gap-2" },
      react_1["default"].createElement(
        "div",
        { className: "w-full" },
        react_1["default"].createElement(
          button_1.Button,
          {
            variant: "outline",
            className: "flex w-full gap-2 bg-[#fff] text-xs",
            onClick: handleCopyClick,
          },
          react_1["default"].createElement(Icon_1.Icon, { name: "LuCopy" }),
          react_1["default"].createElement(
            "span",
            null,
            " ",
            isCopied ? "Copied!" : "Copy Link"
          )
        )
      ),
      react_1["default"].createElement(
        "div",
        { className: "w-full" },
        react_1["default"].createElement(
          button_1.Button,
          {
            asChild: true,
            variant: "outline",
            className: " flex w-full gap-2 bg-[#fff] text-xs",
          },
          react_1["default"].createElement(
            link_1["default"],
            {
              href:
                "mailto:?subject=" +
                encodeURIComponent("Share Property - " + name) +
                "&body=" +
                encodeURIComponent("" + fullUrl),
              className: "flex gap-2",
            },
            react_1["default"].createElement(Icon_1.Icon, {
              name: "LuMessageSquare",
            }),
            react_1["default"].createElement("span", null, "Email")
          )
        )
      ),
      react_1["default"].createElement(
        "div",
        { className: "w-full" },
        react_1["default"].createElement(
          button_1.Button,
          {
            asChild: true,
            variant: "outline",
            className: " flex w-full gap-2 bg-[#fff] text-xs",
          },
          react_1["default"].createElement(
            link_1["default"],
            {
              href: "https://wa.me/?text=" + fullUrl,
              className: "flex gap-2",
              target: "_blank",
            },
            react_1["default"].createElement(Icon_1.Icon, {
              name: "FaWhatsapp",
            }),
            react_1["default"].createElement("span", null, "Whatsapp")
          )
        )
      )
    )
  );
}
exports.ShareCard = ShareCard;
