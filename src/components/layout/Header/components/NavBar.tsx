"use client";
import React from "react";
import Link from "next/link";

import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuIndicator,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  NavigationMenuViewport,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";

import { ListItem } from "./BrokersCorner";
import { navLink } from "./NavLink";

export const NavBar = () => {
  return (
    <NavigationMenu>
      <NavigationMenuList>
        {navLink.map((item, index) => {
          const { children, path, title } = item;
          return (
            <NavigationMenuItem key={index}>
              <ListItem href={path} title={title} />
            </NavigationMenuItem>
          );
        })}
        
      </NavigationMenuList>
    </NavigationMenu>
  );
};

export const NavItem = ({ title, path }: { title: string; path: string }) => {
  return (
    <NavigationMenuLink asChild>
      <Link href={path} className="text-sm font-medium uppercase">
        {title}
      </Link>
    </NavigationMenuLink>
  );
};
