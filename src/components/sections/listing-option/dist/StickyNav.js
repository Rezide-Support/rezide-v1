"use client";
"use strict";
exports.__esModule = true;
var react_1 = require("react");
var StickyNav_module_css_1 = require("@/assets/css/StickyNav.module.css");
var utils_1 = require("@/lib/utils");
var hooks_1 = require("@/lib/hooks");
var sections = [
    { id: "overview", title: "Overview" },
    { id: "key", title: "Key features" },
    { id: "visit", title: "Visit details" },
    { id: "brokers", title: "Listing broker" },
    { id: "property", title: "Property" },
    { id: "dimensions", title: "Dimensions" },
    { id: "amenities", title: "Amenities" },
    { id: "project", title: "Project" },
    { id: "neighborhood", title: "Locality" },
    { id: "recent", title: "Transactions" },
    { id: "similar", title: "Similar apartments" },
    { id: "compare", title: "Compare apartments" },
];
var StickyNav = function () {
    var _a = react_1.useState(""), activeSection = _a[0], setActiveSection = _a[1];
    var userInfo = hooks_1.useAppSelector(function (state) { return state.auth; }).userInfo;
    react_1.useEffect(function () {
        var handleScroll = function () {
            var currentSection = "";
            sections.forEach(function (section) {
                var sectionElement = document.getElementById(section.id);
                if (sectionElement &&
                    window.pageYOffset >= sectionElement.offsetTop - 64) {
                    currentSection = section.id;
                }
            });
            setActiveSection(currentSection);
        };
        window.addEventListener("scroll", handleScroll);
        return function () {
            window.removeEventListener("scroll", handleScroll);
        };
    }, []);
    // const [activeSection, setActiveSection] = useState("");
    // const [isScrolling, setIsScrolling] = useState(false);
    // const { userInfo } = useAppSelector((state) => state.auth);
    // useEffect(() => {
    //   const handleScroll = () => {
    //     if (isScrolling) return;
    //     let currentSection = "";
    //     sections.forEach((section) => {
    //       const sectionElement = document.getElementById(section.id);
    //       if (
    //         sectionElement &&
    //         window.pageYOffset >= sectionElement.offsetTop - 64
    //       ) {
    //         currentSection = section.id;
    //       }
    //     });
    //     setActiveSection(currentSection);
    //   };
    //   window.addEventListener("scroll", handleScroll);
    //   return () => {
    //     window.removeEventListener("scroll", handleScroll);
    //   };
    // }, [isScrolling]);
    // const handleClick = (id: string) => {
    //   const sectionElement = document.getElementById(id);
    //   if (sectionElement) {
    //     sectionElement.scrollIntoView({
    //       behavior: "smooth",
    //     });
    //   }
    // };
    // useEffect(() => {
    //   const activeMenuItem = document.getElementById(`#nav-${activeSection}`);
    //   if (activeMenuItem) {
    //     activeMenuItem.scrollIntoView({
    //       behavior: "smooth",
    //       block: "nearest",
    //       inline: "center",
    //     });
    //   }
    // }, [activeSection]);
    var scrollToSection = function (id) {
        var sectionElement = document.getElementById(id);
        if (sectionElement) {
            window.scrollTo({
                top: sectionElement.offsetTop - 60,
                behavior: "smooth"
            });
        }
    };
    return (React.createElement("nav", { className: utils_1.cn("border-b bg-black shadow-sm", "" + StickyNav_module_css_1["default"].navbar) },
        React.createElement("ul", { className: utils_1.cn("flex w-full gap-4 px-1 py-2.5", StickyNav_module_css_1["default"].menu) }, sections.map(function (section) {
            if (!userInfo
                ? section.id !== "recent" && section.id !== "compare"
                : section.id !== "") {
                return (React.createElement("li", { key: section.id, id: "nav-" + section.id, className: utils_1.cn("", StickyNav_module_css_1["default"].menuItem + " " + (activeSection === section.id ? StickyNav_module_css_1["default"].active : "")) },
                    React.createElement("a", { href: "#" + section.id, className: utils_1.cn("text-xs", StickyNav_module_css_1["default"].menuLink), onClick: function (e) {
                            e.preventDefault();
                            // handleClick(section.id);
                            scrollToSection(section.id);
                        } }, section.title)));
            }
        }))));
};
exports["default"] = StickyNav;
