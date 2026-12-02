"use client";
import React from "react";
import { Icon } from "@/components/elements/Icon";
import { cn } from "@/lib/utils";
import { useScrollDirection } from "@/hooks/useScrollDirection";
import Link from "next/link";
import { DrawerMenu } from "@/components/elements/DrawerMenu";
import { Button } from "@/components/ui/button";
import { CompareCard } from "@/components/elements/CompareCard";
import { AccountList } from "@/components/elements/AccountList";
import { SheetMenu } from "@/components/elements/SheetMenu";
import { ScrollArea } from "@/components/ui/scroll-area";
import { FiltertList } from "@/components/elements/FilterList";
import { useAppDispatch, useAppSelector, useAppStore } from "@/lib/hooks";
import { useRouter } from "next/navigation";

export type SheetSignUpProps = {
  children: React.ReactNode;
  content: () => React.ReactNode;
};

const SheetSignUp = ({ children, content }: SheetSignUpProps) => {
  const [isSheetOpen, setIsSheetOpen] = React.useState<boolean>(false);
  const filterData = useAppSelector((state) => state.filterData);
  //router
  const { replace } = useRouter();
  const { push } = useRouter();

  let FilterDataURL = {
    region: filterData?.region,
    sub_region: filterData?.sub_region,
    locality: filterData?.locality,
    searchQuery: filterData?.searchQuery,
    availability: filterData?.availability,
    project_type: filterData?.project_type,
    bhk: filterData?.bhk,
    furnishing: filterData?.furnishing,
    building_type: filterData?.building_type,
    no_of_bathrooms: filterData?.no_of_bathrooms,
    no_of_balconies: filterData?.no_of_balconies,
    no_of_parkings: filterData?.no_of_parkings,
    listing_with: filterData?.listing_with,
    building_age: filterData?.building_age,
    floor_range: filterData?.floor_range,
    time_on_rezide: filterData?.time_on_rezide,
    preffered_apartment: filterData?.preffered_apartment,
    minBudget: filterData?.minBudget,
    maxBudget: filterData?.maxBudget,
    maxArea: filterData?.maxArea,
    minArea: filterData?.minArea,
    exit_direction: filterData?.exit_direction,
  };

  const handleButtonClick = () => {
    const searchParams = new URLSearchParams();

    Object.entries(FilterDataURL).forEach(([key, value]) => {
      if (
        value !== "undefined" &&
        value !== undefined &&
        value !== null &&
        value !== "" &&
        (Array.isArray(value) ? value.length > 0 : true)
      ) {
        if (Array.isArray(value)) {
          searchParams.append(key, value.join(","));
        } else {
          searchParams.append(key, value);
        }
      }
    });

    push(`?${searchParams?.toString()}`);
    setIsSheetOpen(!isSheetOpen);
  };
  return (
    <SheetMenu
      isSheetOpen={isSheetOpen}
      setIsSheetOpen={setIsSheetOpen}
      title="Sign up to your Rezide account here!"
      mainClassName="p-0 w-full"
      HeaderClassName="fixed top-0 z-10 w-full border-b border-[#D4D4D4] bg-[#fff] p-4"
      contentClassName="w-full h-full p-2"
      FooterClassName="fixed bottom-0 z-10 w-full border-t border-[#D4D4D4] bg-[#fff] p-4"
      content={() => (
        <>
          <ScrollArea className="h-full">{content()}</ScrollArea>
        </>
      )}
    >
      {children}
    </SheetMenu>
  );
};

export default SheetSignUp;
