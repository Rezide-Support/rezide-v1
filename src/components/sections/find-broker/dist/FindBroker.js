"use client";
"use strict";
var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
exports.__esModule = true;
var react_1 = require("react");
var Banner_1 = require("@/components/elements/Banner");
var Icon_1 = require("@/components/elements/Icon");
var Section_1 = require("@/components/elements/Section");
var SectionTitle_1 = require("@/components/elements/SectionTitle");
var button_1 = require("@/components/ui/button");
var input_1 = require("@/components/ui/input");
var image_1 = require("next/image");
var zod_1 = require("@hookform/resolvers/zod");
var react_hook_form_1 = require("react-hook-form");
var z = require("zod");
var form_1 = require("@/components/ui/form");
var SectionButton_1 = require("@/components/elements/SectionButton");
var CarouselBroker_1 = require("@/components/carousels/CarouselBroker");
var navigation_1 = require("next/navigation");
var BrokerApiSlice_1 = require("@/lib/slice/api/BrokerApiSlice");
var projectApiSlice_1 = require("@/lib/slice/api/projectApiSlice");
var BrokerFormElements_1 = require("@/components/elements/BrokerFormElements");
var listingApiSlice_1 = require("@/lib/slice/api/listingApiSlice");
var formSchema = z.object({
    first_name: z.string().min(2, {
        message: "Username must be at least 2 characters."
    }),
    last_name: z.string().min(2, {
        message: "Username must be at least 2 characters."
    }),
    mobile: z.string().min(2, {
        message: "Username must be at least 2 characters."
    }),
    email: z.string(),
    locality: z.string().min(2, {
        message: "Username must be at least 2 characters."
    }),
    project_name: z.string().min(2, {
        message: "Username must be at least 2 characters."
    }),
    flat_no: z.string().min(2, {
        message: "Username must be at least 2 characters."
    }),
    looking: z.string().min(2, {
        message: "Username must be at least 2 characters."
    })
});
var formSchemaSearch = z.object({
    search: z.string().min(2, {
        message: "Please enter at least 2 characters."
    })
});
var FindBroker = function (_a) {
    var searchParams = _a.searchParams;
    var _b = react_1["default"].useState({
        locality: null,
        projects: null,
        subRegions: null
    }), searchQueries = _b[0], setSearchQueries = _b[1];
    var _c = react_1["default"].useState(null), broker = _c[0], setBroker = _c[1];
    var _d = react_1["default"].useState(false), isOpen = _d[0], setIsOpen = _d[1];
    //router
    var push = navigation_1.useRouter().push;
    // Search Query
    var _e = react_1["default"].useState(""), inputValue = _e[0], setInputValue = _e[1];
    var _f = projectApiSlice_1.useGetLocalitySearchQuery(inputValue + "/broker"), getProjects = _f.data, fetchingData = _f.isFetching, loadingData = _f.isLoading;
    var projects = getProjects !== undefined ? getProjects.result : "";
    var handleFilter = function (value) {
        var params = new URLSearchParams();
        var locality = (value === null || value === void 0 ? void 0 : value.source) === "locality" ? params.set("locality", value === null || value === void 0 ? void 0 : value.name) : null;
        var subRegions = (value === null || value === void 0 ? void 0 : value.source) === "Sub Region"
            ? params.set("subRegions", value === null || value === void 0 ? void 0 : value.name)
            : null;
        var projects = (value === null || value === void 0 ? void 0 : value.source) === "project" ? params.set("projects", value === null || value === void 0 ? void 0 : value.name) : null;
        if (params.size > 0) {
            push("/find-broker/search?" + params.toString());
        }
        else {
            push("/brokers/" + value.name);
        }
    };
    var handleButtonClick = function () {
        // const searchParams = new URLSearchParams();
        // Object.entries(searchQueries).forEach(([key, value]) => {
        // });
    };
    var handleInputBlur = react_1["default"].useCallback(function () {
        setTimeout(function () {
            setIsOpen(false);
        }, 200);
    }, [setIsOpen]);
    var _g = BrokerApiSlice_1.useGetBrokesByNameQuery({
        url: "pageSize=0"
    }), firm = _g.data, isFirmLoading = _g.isLoading;
    var brokerFirm = !isFirmLoading ? firm === null || firm === void 0 ? void 0 : firm.data : [];
    var listingParams = new URLSearchParams();
    listingParams.set("firm_id", brokerFirm === null || brokerFirm === void 0 ? void 0 : brokerFirm._id);
    var _h = listingApiSlice_1.useGetListingsQuery({}), listing = _h.data, isListingsLoading = _h.isLoading;
    var firmListings = isListingsLoading ? null : listing === null || listing === void 0 ? void 0 : listing.data;
    // Sort by listing count by broker or set default to 0
    var countListingsByBroker = firmListings
        ? firmListings.reduce(function (acc, item) {
            acc[item.broker_and_agent.firm_id] =
                (acc[item.broker_and_agent.firm_id] || 0) + 1;
            return acc;
        }, {})
        : {};
    // Merge broker and listing data
    var brokerWithListings = brokerFirm === null || brokerFirm === void 0 ? void 0 : brokerFirm.map(function (broker) {
        var listingCount = countListingsByBroker[broker._id] || 0;
        return __assign(__assign({}, broker), { listingCount: listingCount });
    }).sort(function (a, b) { return b.listingCount - a.listingCount; }).slice(0, 5);
    var _j = BrokerApiSlice_1.useGetBrokesByNameQuery({}), getBrokers = _j.data, isLoading = _j.isLoading;
    var brokers = getBrokers !== undefined ? getBrokers.data : "";
    var listings = listingApiSlice_1.useGetListingsQuery({}).data;
    var listingsData = listings !== undefined ? listings.data : "";
    // Function to filter arrays by ID
    var countBrokersWithMatchingIds = function (brokers, listingsData) {
        var counts = {};
        brokers && (brokers === null || brokers === void 0 ? void 0 : brokers.forEach(function (broker) {
            var found = listingsData && (listingsData === null || listingsData === void 0 ? void 0 : listingsData.some(function (listing) { var _a; return broker._id === ((_a = listing === null || listing === void 0 ? void 0 : listing.broker_and_agent) === null || _a === void 0 ? void 0 : _a.firm_id); }));
            if (found) {
                counts[broker._id] = (counts[broker._id] || 0) + 1;
            }
            else {
                counts[broker._id] = 0;
            }
        }));
        return counts;
    };
    var filteredArray = countBrokersWithMatchingIds(brokers, listingsData);
    // 1. Define your form.
    var form = react_hook_form_1.useForm({
        resolver: zod_1.zodResolver(formSchema),
        defaultValues: {
            first_name: "",
            last_name: "",
            mobile: "",
            email: "",
            locality: "",
            project_name: "",
            flat_no: "",
            looking: ""
        }
    });
    // 1. Define your form.
    var formSearch = react_hook_form_1.useForm({
        resolver: zod_1.zodResolver(formSchemaSearch),
        defaultValues: {
            search: ""
        }
    });
    // 2. Define a submit handler.
    function onSubmit(values) { }
    function onSubmitSearch(values) { }
    return (react_1["default"].createElement(react_1["default"].Fragment, null,
        react_1["default"].createElement(Banner_1["default"], { className: "h-[642px] bg-[#FAF6F1]" },
            react_1["default"].createElement("div", { className: "col-start-1 row-start-1 flex h-[642px] w-auto items-center justify-center lg:h-[660px]" },
                react_1["default"].createElement("div", { className: "grid items-center justify-between p-5 lg:flex lg:p-0" },
                    react_1["default"].createElement("div", { className: "m-auto lg:basis-1/3" },
                        react_1["default"].createElement("h1", { className: "mb-10 text-2xl font-bold lg:text-4xl" },
                            "Find and select ",
                            react_1["default"].createElement("br", null),
                            " Real Estate Broker"),
                        react_1["default"].createElement("p", { className: "mb-10 text-base font-medium" }, "Whether you're just starting or already have someone in mind, view their profile before deciding."),
                        react_1["default"].createElement("div", { className: "mb-10 lg:mb-0" },
                            react_1["default"].createElement("div", { className: "flex items-center" },
                                react_1["default"].createElement("div", { className: "flex-1" },
                                    react_1["default"].createElement(BrokerFormElements_1.BrokerFormSearch, { searchParams: searchParams, keywords: projects, inputValue: inputValue, setInputValue: setInputValue, isLoading: loadingData, onValueChange: function (value) {
                                            handleFilter(value);
                                        }, className: "w-full flex-1 rounded-lg border-r border-none border-[#EAEAEA] shadow-none outline-none focus-within:outline-none focus-visible:ring-0" })),
                                react_1["default"].createElement(button_1.Button, { size: "icon", type: "button", onClick: handleButtonClick, className: "ml-2 h-11" },
                                    react_1["default"].createElement(Icon_1.Icon, { name: "LuSearch", className: "stroke-white" }))))),
                    react_1["default"].createElement("div", { className: " lg:basis-2/4" },
                        react_1["default"].createElement(image_1["default"], { src: "/assets/image/find-broker-banner.png", width: 530, height: 530, alt: "", priority: true, className: "h-full w-full" }))))),
        react_1["default"].createElement(Section_1["default"], { className: "pt-5 md:pt-20" },
            react_1["default"].createElement(SectionTitle_1["default"], { className: "pb-5 text-2xl", title: "Making the process easy" }),
            react_1["default"].createElement("div", { className: "grid grid-cols-1 gap-8 md:grid-cols-3" },
                react_1["default"].createElement("div", { className: "grid items-center justify-center gap-8 border border-[#EAEAEA] bg-[#F2F2F2] px-10 py-10 md:px-20 md:py-10" },
                    react_1["default"].createElement("span", { className: " m-auto flex h-16 w-16 items-center justify-center rounded-[50%] bg-[#242424] text-4xl font-bold text-[#fff]" }, "1"),
                    react_1["default"].createElement("p", { className: " text-center font-semibold md:text-xl" }, "Search for a broker")),
                react_1["default"].createElement("div", { className: "grid items-center justify-center gap-8 border border-[#EAEAEA] bg-[#F2F2F2] px-10 py-10 md:px-20 md:py-10" },
                    react_1["default"].createElement("span", { className: " m-auto flex h-16 w-16 items-center justify-center rounded-[50%] bg-[#242424] text-4xl font-bold text-[#fff]" }, "2"),
                    react_1["default"].createElement("p", { className: " text-center font-semibold md:text-xl" }, "View his profile")),
                react_1["default"].createElement("div", { className: "grid items-center justify-center gap-8 border border-[#EAEAEA] bg-[#F2F2F2] px-10 py-10 md:px-20 md:py-10" },
                    react_1["default"].createElement("span", { className: " m-auto flex h-16 w-16 items-center justify-center rounded-[50%] bg-[#242424] text-4xl font-bold text-[#fff]" }, "3"),
                    react_1["default"].createElement("p", { className: " text-center font-semibold md:text-xl" }, "Connect with the best")))),
        react_1["default"].createElement(Section_1["default"], { className: "pt-5 md:pt-20" },
            react_1["default"].createElement(SectionTitle_1["default"], { className: "pb-5", title: "Could not find your broker?" }),
            react_1["default"].createElement("p", { className: "mb-5 text-base" }, "Request him to register on our platform so you can enjoy all the benefits of experiencing seamless renting or selling of your house through him."),
            react_1["default"].createElement("p", { className: "mb-5 text-base" }, "Do share his name and contact details and we will contact them on your behalf."),
            react_1["default"].createElement("div", { className: "m-auto mt-10 rounded-xl border border-[#EAEAEA] p-5 shadow-sm md:w-1/3" },
                react_1["default"].createElement(SectionTitle_1["default"], { className: "mb-5 text-center text-[#000000]", title: "Enter your broker details." }),
                react_1["default"].createElement(form_1.Form, __assign({}, form),
                    react_1["default"].createElement("form", { onSubmit: form.handleSubmit(onSubmit) },
                        react_1["default"].createElement("div", { className: "mb-3 grid grid-cols-1 items-center gap-3 md:grid-cols-2" },
                            react_1["default"].createElement(form_1.FormField, { control: form.control, name: "first_name", render: function (_a) {
                                    var field = _a.field;
                                    return (react_1["default"].createElement(form_1.FormItem, null,
                                        react_1["default"].createElement(form_1.FormControl, null,
                                            react_1["default"].createElement(input_1.Input, __assign({ placeholder: "First Name" }, field, { className: "bg-transaprent flex h-10 w-full flex-1 rounded-md border border-input px-3 py-2 text-sm shadow-none outline-none placeholder:text-muted-foreground focus-within:outline-none focus-within:ring-1 focus-within:ring-ring" }))),
                                        react_1["default"].createElement(form_1.FormMessage, null)));
                                } }),
                            react_1["default"].createElement(form_1.FormField, { control: form.control, name: "last_name", render: function (_a) {
                                    var field = _a.field;
                                    return (react_1["default"].createElement(form_1.FormItem, null,
                                        react_1["default"].createElement(form_1.FormControl, null,
                                            react_1["default"].createElement(input_1.Input, __assign({ placeholder: "Last Name" }, field, { className: "bg-transaprent flex h-10 w-full flex-1 rounded-md border border-input px-3 py-2 text-sm shadow-none outline-none placeholder:text-muted-foreground focus-within:outline-none focus-within:ring-1 focus-within:ring-ring" }))),
                                        react_1["default"].createElement(form_1.FormMessage, null)));
                                } })),
                        react_1["default"].createElement("div", { className: "mb-3" },
                            react_1["default"].createElement(form_1.FormField, { control: form.control, name: "mobile", render: function (_a) {
                                    var field = _a.field;
                                    return (react_1["default"].createElement(form_1.FormItem, null,
                                        react_1["default"].createElement(form_1.FormControl, null,
                                            react_1["default"].createElement(input_1.Input, __assign({ placeholder: "Mobile Number" }, field, { className: "bg-transaprent flex h-10 w-full flex-1 rounded-md border border-input px-3 py-2 text-sm shadow-none outline-none placeholder:text-muted-foreground focus-within:outline-none focus-within:ring-1 focus-within:ring-ring" }))),
                                        react_1["default"].createElement(form_1.FormMessage, null)));
                                } })),
                        react_1["default"].createElement("div", { className: "mb-3" },
                            react_1["default"].createElement(form_1.FormField, { control: form.control, name: "email", render: function (_a) {
                                    var field = _a.field;
                                    return (react_1["default"].createElement(form_1.FormItem, null,
                                        react_1["default"].createElement(form_1.FormControl, null,
                                            react_1["default"].createElement(input_1.Input, __assign({ placeholder: "Email Address" }, field, { className: "bg-transaprent flex h-10 w-full flex-1 rounded-md border border-input px-3 py-2 text-sm shadow-none outline-none placeholder:text-muted-foreground focus-within:outline-none focus-within:ring-1 focus-within:ring-ring" }))),
                                        react_1["default"].createElement(form_1.FormMessage, null)));
                                } })),
                        react_1["default"].createElement("div", { className: "flex justify-between gap-4" },
                            react_1["default"].createElement(button_1.Button, { type: "reset", variant: "outline", className: "w-full" }, "Reset"),
                            react_1["default"].createElement(button_1.Button, { type: "submit", className: "w-full" }, "Submit")))))),
        react_1["default"].createElement(Section_1["default"], { className: "py-5 md:py-10", content: function () { return (react_1["default"].createElement("div", { className: "flex items-center justify-between" },
                react_1["default"].createElement("div", null,
                    react_1["default"].createElement(SectionTitle_1["default"], { title: "Top Brokers", className: "" })))); }, footer: function () { return (react_1["default"].createElement(SectionButton_1["default"], { title: "View All Top Brokers", link: "/find-broker/brokers", className: "mt-5 flex md:hidden" })); } },
            react_1["default"].createElement(CarouselBroker_1.CarouselBroker, { brokers: brokerWithListings }))));
};
exports["default"] = FindBroker;
