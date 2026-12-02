import React from "react";
import Link from "next/link";
import { Icon } from "./Icon";

interface BreadcrumbItem {
  text: string;
  href: string;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
}

const Breadcrumb = ({ items }: BreadcrumbProps) => {
  return (
    <>
      <nav aria-label="">
        <ol className="flex flex-wrap items-center gap-1">
          {items.map((item, index) => (
            <li
              key={index}
              className={`${index === items.length - 1 ? "text-[#000000]" : ""}`}
            >
              {index === items.length - 1 ? (
                <span className="text-sm font-semibold text-[#000000]">
                  {item.text}
                </span>
              ) : (
                <Link
                  href={item.href}
                  className="flex items-center gap-1 text-sm font-semibold text-[#1A73E8]"
                >
                  {item.text}
                  <Icon
                    name="LuChevronRight"
                    className="stroke-[#000000]"
                  ></Icon>
                </Link>
              )}
            </li>
          ))}
        </ol>
      </nav>
    </>
  );
};

export default Breadcrumb;
