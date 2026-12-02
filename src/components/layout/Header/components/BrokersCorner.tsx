import React from "react";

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

import { NavItem } from "./NavBar";
import { brokerLink } from "./NavLink";
import { cn } from "@/lib/utils";
import Link from "next/link";

export const BrokersCorner = () => {
  return (
    <Link href={'https://brokers.rezide.in/'} target="_blank" className="bg-transparent text-sm font-medium uppercase">Realtor Corner</Link>
    // <NavigationMenu>
    //   <NavigationMenuList>
    //     <NavigationMenuItem>
    //       <NavigationMenuTrigger onClick={()=>{}} className="bg-transparent text-sm font-medium uppercase">
    //         Brokers Corner
    //       </NavigationMenuTrigger>
    //       {/* <NavigationMenuContent>
    //         <ul className="grid gap-2 md:w-[200px]">
    //           <li>
    //             {brokerLink.map((item, index) => (
    //               <ListItem
    //                 key={item.title}
    //                 title={item.title}
    //                 href={item.path}
    //                 target="_blank"
    //               ></ListItem>
    //             ))}
    //           </li>
    //         </ul>
    //       </NavigationMenuContent> */}
    //     </NavigationMenuItem>
    //   </NavigationMenuList>
    // </NavigationMenu>
  );
};

export const ListItem = React.forwardRef<
  React.ElementRef<"a">,
  React.ComponentPropsWithoutRef<"a">
>(({ className, title, href, ...props }, ref) => {
  return (
    <NavigationMenuLink asChild>
      <a
        ref={ref}
        className={cn(
          "block select-none space-y-1 rounded-md p-3 uppercase leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground",
          className
        )}
        href={href}
        {...props}
      >
        <div className="text-sm font-medium leading-none">{title}</div>
      </a>
    </NavigationMenuLink>
  );
});
ListItem.displayName = "ListItem";
