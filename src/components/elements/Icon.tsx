"use client";
import React from "react";
import { IconContext } from "react-icons/lib";
import * as LuIcons from "react-icons/lu";
import * as FaIcons from "react-icons/fa";
import * as TablerIcons from "react-icons/tb";
import * as MdIcons from "react-icons/md"
import * as GoIcons from "react-icons/go";

import { cn } from "@/lib/utils";

type IconProps = {
  name: keyof typeof LuIcons | keyof typeof FaIcons | keyof typeof TablerIcons | keyof typeof MdIcons;
  className?: string;
};

export const Icon = ({ name, className }: IconProps) => {
  const mergeIcons = { ...LuIcons, ...FaIcons, ...TablerIcons, ...MdIcons, ...GoIcons };
  const IconComponent = mergeIcons[name];

  if (!IconComponent) {
    throw new Error(`Icon ${name} does not exist`);
  }

  return (
    <IconContext.Provider
      value={{ className: cn("h-4 w-4 text-muted-foreground", className) }}
    >
      <IconComponent />
    </IconContext.Provider>
  );
};
