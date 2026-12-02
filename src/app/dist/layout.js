"use strict";
exports.__esModule = true;
exports.metadata = exports.inter = void 0;
var google_1 = require("next/font/google");
var sonner_1 = require("sonner");
var StoreProvider_1 = require("@/components/providers/StoreProvider");
var ThemeProvider_1 = require("@/components/providers/ThemeProvider");
var ModalProvider_1 = require("@/components/providers/ModalProvider");
require("./globals.css");
exports.inter = google_1.Inter({ subsets: ["latin"] });
exports.metadata = {
    title: {
        "default": "Dashboard | Rezide",
        template: "%s | Rezide"
    },
    description: "",
    icons: [
        {
            rel: "icon",
            type: "image/png",
            // media: "(prefers-color-scheme: light)",
            url: "/favicon.png",
            href: "/favicon.png",
            origin: "image"
        },
        // {
        //     rel: "icon",
        //     type: "image/png",
        //     media: "(prefers-color-scheme: dark)",
        //     url: "/favicon.png",
        //     href: "/favicon.png",
        //     origin: "image"
        // },
    ]
};
function RootLayout(_a) {
    var children = _a.children;
    return (React.createElement("html", { lang: "en", suppressHydrationWarning: true },
        React.createElement("body", { className: exports.inter.className + " overflow-y-auto overflow-x-hidden" },
            React.createElement(StoreProvider_1["default"], null,
                React.createElement(ThemeProvider_1.ThemeProvider, { attribute: "class", defaultTheme: "light", enableSystem: true, disableTransitionOnChange: true },
                    children,
                    React.createElement(ModalProvider_1.ModalProvider, null))),
            React.createElement(sonner_1.Toaster, { duration: 1000, closeButton: true }))));
}
exports["default"] = RootLayout;
