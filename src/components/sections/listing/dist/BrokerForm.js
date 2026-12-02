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
var react_hook_form_1 = require("react-hook-form");
var zod_1 = require("@hookform/resolvers/zod");
var z = require("zod");
var select_1 = require("@/components/ui/select");
var input_1 = require("@/components/ui/input");
var card_1 = require("@/components/ui/card");
var button_1 = require("@/components/ui/button");
var form_1 = require("@/components/ui/form");
var PhoneInput_1 = require("@/components/elements/PhoneInput");
var BrokerFormSchema = z.object({
    firstname: z.string(),
    lastname: z.string(),
    phone: z.string(),
    agent_email: z.string(),
    interest: z.string()
});
var BrokerForm = function (_a) {
    var firstname = _a.firstname, lastname = _a.lastname, phone = _a.phone, agentEmail = _a.agentEmail;
    var defaultValues = {
        firstname: firstname,
        lastname: lastname,
        phone: phone,
        agent_email: agentEmail,
        interest: ""
    };
    var form = react_hook_form_1.useForm({
        resolver: zod_1.zodResolver(BrokerFormSchema),
        defaultValues: defaultValues,
        mode: "onChange"
    });
    var onSubmit = function (data) { return __awaiter(void 0, void 0, void 0, function () {
        var firstname, lastname, phone;
        return __generator(this, function (_a) {
            firstname = data.firstname, lastname = data.lastname, phone = data.phone;
            return [2 /*return*/];
        });
    }); };
    return (react_1["default"].createElement(react_1["default"].Fragment, null,
        react_1["default"].createElement(form_1.Form, __assign({}, form),
            react_1["default"].createElement("form", { onSubmit: form.handleSubmit(onSubmit) },
                react_1["default"].createElement(card_1.CardContent, { className: "px-3 pb-3 pt-0" },
                    react_1["default"].createElement("div", { className: "mt-4" },
                        react_1["default"].createElement(form_1.FormField, { control: form.control, name: "firstname", render: function (_a) {
                                var field = _a.field;
                                return (react_1["default"].createElement(form_1.FormItem, null,
                                    react_1["default"].createElement(form_1.FormControl, null,
                                        react_1["default"].createElement(input_1.Input, __assign({ type: "text", placeholder: "First Name" }, field, { className: "bg-transaprent flex h-10 w-full flex-1 rounded-md border border-input px-3 py-2 text-sm shadow-none outline-none placeholder:text-muted-foreground focus-within:outline-none focus-within:ring-1 focus-within:ring-ring" }))),
                                    react_1["default"].createElement(form_1.FormMessage, { className: "ml-1" })));
                            } })),
                    react_1["default"].createElement("div", { className: "mt-4" },
                        react_1["default"].createElement(form_1.FormField, { control: form.control, name: "lastname", render: function (_a) {
                                var field = _a.field;
                                return (react_1["default"].createElement(form_1.FormItem, null,
                                    react_1["default"].createElement(form_1.FormControl, null,
                                        react_1["default"].createElement(input_1.Input, __assign({ type: "text", placeholder: "Last Name" }, field, { className: "bg-transaprent flex h-10 w-full flex-1 rounded-md border border-input px-3 py-2 text-sm shadow-none outline-none placeholder:text-muted-foreground focus-within:outline-none focus-within:ring-1 focus-within:ring-ring" }))),
                                    react_1["default"].createElement(form_1.FormMessage, { className: "ml-1" })));
                            } })),
                    react_1["default"].createElement("div", { className: "mt-4" },
                        react_1["default"].createElement(form_1.FormField, { control: form.control, name: "phone", render: function (_a) {
                                var field = _a.field;
                                return (react_1["default"].createElement(form_1.FormItem, null,
                                    react_1["default"].createElement(form_1.FormControl, null,
                                        react_1["default"].createElement(PhoneInput_1.PhoneInput, { value: field.value, onValueChange: field.onChange })),
                                    react_1["default"].createElement(form_1.FormMessage, { className: "ml-1" })));
                            } }),
                        react_1["default"].createElement(form_1.FormField, { control: form.control, name: "agent_email", render: function (_a) {
                                var field = _a.field;
                                return (react_1["default"].createElement(form_1.FormItem, null,
                                    react_1["default"].createElement(form_1.FormControl, null,
                                        react_1["default"].createElement(input_1.Input, __assign({ type: "hidden" }, field, { placeholder: "Email Address", className: "bg-transaprent flex h-10 w-full flex-1 rounded-md border border-input px-3 py-2 text-sm shadow-none outline-none placeholder:text-muted-foreground focus-within:outline-none focus-within:ring-1 focus-within:ring-ring" }))),
                                    react_1["default"].createElement(form_1.FormMessage, { className: "ml-1" })));
                            } })),
                    react_1["default"].createElement("div", { className: "mt-4" },
                        react_1["default"].createElement(form_1.FormField, { control: form.control, name: "interest", render: function (_a) {
                                var field = _a.field;
                                return (react_1["default"].createElement(form_1.FormItem, null,
                                    react_1["default"].createElement(form_1.FormControl, null,
                                        react_1["default"].createElement(select_1.Select, { onValueChange: field.onChange, defaultValue: field.value },
                                            react_1["default"].createElement(form_1.FormControl, null,
                                                react_1["default"].createElement(select_1.SelectTrigger, { className: "bg-transaprent flex h-10 w-full flex-1 rounded-md border border-input px-3 py-2 text-sm shadow-none outline-none placeholder:text-muted-foreground focus-within:outline-none focus-within:ring-1 focus-within:ring-ring" },
                                                    react_1["default"].createElement(select_1.SelectValue, { placeholder: "Select" }))),
                                            react_1["default"].createElement(select_1.SelectContent, null,
                                                react_1["default"].createElement(select_1.SelectGroup, null,
                                                    react_1["default"].createElement(select_1.SelectLabel, null, "Select option"),
                                                    react_1["default"].createElement(select_1.SelectItem, { value: "I'm interested" }, "I'm interested"),
                                                    react_1["default"].createElement(select_1.SelectItem, { value: "Please contact me" }, "Please contact me"),
                                                    react_1["default"].createElement(select_1.SelectItem, { value: " I want to visit the property" }, "I want to visit the property"),
                                                    react_1["default"].createElement(select_1.SelectItem, { value: "I want to make an offer" }, "I want to make an offer"))))),
                                    react_1["default"].createElement(form_1.FormMessage, { className: "ml-1" })));
                            } }))),
                react_1["default"].createElement(card_1.CardFooter, { className: "mt-1 flex items-center justify-center p-3" },
                    react_1["default"].createElement(button_1.Button, { type: "submit", variant: "outline", className: " bg-[#fff] text-xs" }, "SUBMIT"))))));
};
exports["default"] = BrokerForm;
