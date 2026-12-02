"use client";
import React from "react";
import { CompareAction } from "./CompareAction";
import { UserAction } from "./UserAction";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { Icon } from "@/components/elements/Icon";
import { MobileNavBar } from "./MobileNavBar";
import { cn } from "@/lib/utils";
import { LocationSelector } from "@/components/elements/LocationSelector";
import { usePathname } from "next/navigation";

export const NavActions = () => {
  const isDesktop = useMediaQuery("(min-width: 992px)");
  const  pathname=usePathname()

  return (
    <div className={cn("flex items-center gap-3", isDesktop && "space-x-2")}>
      <div className="hidden lg:block">
        <CompareAction />
      </div>

      <div className={"hidden lg:block"}>
        <UserAction />
      </div>
      <div className="flex items-center gap-2 lg:hidden">
        {/* {pathname==='/v2'&&(

        <LocationSelector />
        )} */}
        <MobileNavBar />
      </div>
    </div>
  );
};
