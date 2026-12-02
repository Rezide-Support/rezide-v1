"use strict";
exports.__esModule = true;
var react_1 = require("react");
var image_1 = require("next/image");
var carousel_1 = require("@/components/ui/carousel");
var utils_1 = require("@/lib/utils");
var CarouselProjectDetails = function (props) {
    var slides = props.slides, options = props.options;
    var _a = react_1["default"].useState(), api = _a[0], setApi = _a[1];
    var _b = react_1["default"].useState(), thumbApi = _b[0], setThumbApi = _b[1];
    var _c = react_1["default"].useState(0), current = _c[0], setCurrent = _c[1];
    var _d = react_1["default"].useState(0), count = _d[0], setCount = _d[1];
    var handleClick = function (index) {
        api === null || api === void 0 ? void 0 : api.scrollTo(index);
    };
    var onSelect = react_1["default"].useCallback(function () {
        if (!thumbApi)
            return;
        thumbApi.scrollTo(api === null || api === void 0 ? void 0 : api.selectedScrollSnap());
    }, [api, thumbApi]);
    react_1["default"].useEffect(function () {
        if (!api) {
            return;
        }
        setCount(api.scrollSnapList().length);
        setCurrent(api.selectedScrollSnap() + 1);
        api.on("select", function () {
            setCurrent(api.selectedScrollSnap() + 1);
        });
        onSelect();
        api === null || api === void 0 ? void 0 : api.on("select", onSelect);
        api === null || api === void 0 ? void 0 : api.on("reInit", onSelect);
    }, [api, onSelect]);
    return (react_1["default"].createElement(react_1["default"].Fragment, null,
        react_1["default"].createElement("div", { className: "group" },
            react_1["default"].createElement(carousel_1.Carousel, { setApi: setApi, className: "group/image relative w-full" },
                react_1["default"].createElement(carousel_1.CarouselContent, null, slides &&
                    slides.length > 0 &&
                    slides.map(function (item, index) { return (react_1["default"].createElement(carousel_1.CarouselItem, { key: index },
                        react_1["default"].createElement("div", { className: "relative h-[230px] w-full overflow-hidden lg:h-[470px]" },
                            react_1["default"].createElement(image_1["default"], { src: "https://api.rezide.in/v1/admin/file/upload/" + item.url, 
                                // width={1600}
                                // height={470}
                                fill: true, className: "h-full w-full object-cover", priority: true, alt: "" })),
                        react_1["default"].createElement("div", { className: "absolute bottom-0 z-10 flex  w-full bg-[rgba(84,_84,_84,_0.7)] p-2 text-sm text-[#fff] lg:text-base" }, (item === null || item === void 0 ? void 0 : item.label) ? item === null || item === void 0 ? void 0 : item.label : "Sample Flat Image"))); })),
                slides && slides.length > 1 && (react_1["default"].createElement("div", { className: "opacity-0 transition-opacity group-hover/image:opacity-100" },
                    react_1["default"].createElement(carousel_1.CarouselPrevious, { className: "pointer-events-auto absolute left-6 disabled:opacity-0" }),
                    react_1["default"].createElement(carousel_1.CarouselNext, { className: "absolute right-6 disabled:opacity-0" }))),
                count > 0 && (react_1["default"].createElement("div", { className: "absolute right-2 top-2 rounded-xl bg-[rgba(84,_84,_84,_0.7)] px-3 py-1 text-sm font-normal text-[#fff]" },
                    current,
                    "/",
                    count))),
            react_1["default"].createElement("div", { className: "group/thumbnail mt-2" },
                react_1["default"].createElement(carousel_1.Carousel, { setApi: setThumbApi, className: "relative" },
                    react_1["default"].createElement(carousel_1.CarouselContent, null, slides &&
                        slides.length > 0 &&
                        slides.map(function (item, index) { return (react_1["default"].createElement(carousel_1.CarouselItem, { key: index, className: utils_1.cn("basis-1/3 opacity-50 hover:opacity-100 md:basis-1/2 lg:basis-1/4", current === index + 1 &&
                                "embla-thumbs__slide--selected opacity-100"), onClick: function () { return handleClick(index); } },
                            react_1["default"].createElement(image_1["default"], { src: "https://api.rezide.in/v1/admin/file/upload/" + item.url, width: 100, height: 100, className: "h-[50px] w-full cursor-pointer object-cover lg:h-[117px]", priority: true, alt: "" }))); })),
                    slides && slides.length > 1 && (react_1["default"].createElement("div", { className: "opacity-0 transition-opacity group-hover/thumbnail:opacity-100" },
                        react_1["default"].createElement(carousel_1.CarouselPrevious, { className: "absolute left-6 disabled:opacity-0" }),
                        react_1["default"].createElement(carousel_1.CarouselNext, { className: "absolute right-6 disabled:opacity-0" }))))))));
};
exports["default"] = CarouselProjectDetails;
