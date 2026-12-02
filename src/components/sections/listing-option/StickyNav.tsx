"use client";
import { useEffect, useMemo, useState } from "react";
import styles from "@/assets/css/StickyNav.module.css";
import { cn } from "@/lib/utils";
import SectionTitle from "@/components/elements/SectionTitle";
import { useAppDispatch, useAppSelector } from "@/lib/hooks";
import { updateFilterTab } from "@/lib/slice/filterTabSlice";

const sections = [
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

const StickyNav = () => {
  const [activeSection, setActiveSection] = useState<string>("");
  const [mounted, setMounted] = useState(false);
  const { userInfo } = useAppSelector((state) => state.auth);

  useEffect(() => {
    setMounted(true);
  }, []);

  const visibleSections = useMemo(() => {
    if (!mounted) {
      return sections.filter(
        (section) => section.id !== "recent" && section.id !== "compare"
      );
    }

    return userInfo
      ? sections
      : sections.filter(
          (section) => section.id !== "recent" && section.id !== "compare"
        );
  }, [mounted, userInfo]);

  useEffect(() => {
    const handleScroll = () => {
      let currentSection = "";

      sections.forEach((section) => {
        const sectionElement = document.getElementById(section.id);
        if (
          sectionElement &&
          window.pageYOffset >= sectionElement.offsetTop - 64
        ) {
          currentSection = section.id;
        }
      });

      setActiveSection(currentSection);
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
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

  const scrollToSection = (id: string) => {
    const sectionElement = document.getElementById(id);
    if (sectionElement) {
      window.scrollTo({
        top: sectionElement.offsetTop - 60, // Adjust for the padding
        behavior: "smooth",
      });
    }
  };

  return (
    <nav className={cn("border-b bg-black shadow-sm", `${styles.navbar}`)}>
      <ul className={cn("flex w-full gap-4 px-1 py-2.5", styles.menu)}>
        {visibleSections.map((section) => (
          <li
            key={section.id}
            id={`nav-${section.id}`}
            className={cn(
              "",
              `${styles.menuItem} ${activeSection === section.id ? styles.active : ""}`
            )}
          >
            <a
              href={`#${section.id}`}
              className={cn("text-xs", styles.menuLink)}
              onClick={(e) => {
                e.preventDefault();
                scrollToSection(section.id);
              }}
            >
              {section.title}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default StickyNav;
