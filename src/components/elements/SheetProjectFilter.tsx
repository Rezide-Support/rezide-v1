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

export type SheetProjectFilterProps = {
  active?: string;
  children: React.ReactNode;
  content: () => React.ReactNode;
};

const SheetProjectFilter = ({ active, children, content }: SheetProjectFilterProps) => {
  const [isSheetOpen, setIsSheetOpen] = React.useState<boolean>(false);
  const filterData = useAppSelector((state) => state.filterData);
  const filterTab = useAppSelector((state) => state.filterTab);

  //router
  const { replace } = useRouter();
  const { push } = useRouter();

  let FilterDataURL = {
    sortBy: filterData?.sortBy,
    views: filterData?.views,
    project_names_localities_subRegions:
      filterData?.project_names_localities_subRegions,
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
    project_age: filterData?.project_age,
    project_new: filterData?.project_new,
    project_uc: filterData?.project_uc,
    project_rtm: filterData?.project_rtm,
    project_with: filterData?.project_with
  };

  const activeTab = filterTab?.activeTab ? filterTab?.activeTab : active;

  const normalizeString = (str: string): string => {
    return str.toLowerCase().replace(/\s+/g, "-");
  };

  const tabURL = activeTab ? normalizeString(activeTab) : null;

  const URL = tabURL === 'new-launch' ? 'newly-launched' : tabURL;

  const handleButtonClick = () => {
    const searchParams = new URLSearchParams();

    ////console.log(`FilterDataURL test`,FilterDataURL,filterData);
    Object.entries(FilterDataURL).forEach(([key, value]) => {
       if (key === "buttonActive" || key === "project_age") {
         return; // Skip appending these key-value pairs
       }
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

    push(`/projects/${URL}?${searchParams?.toString()}`);
    setIsSheetOpen(!isSheetOpen);
  };
  return (
    <SheetMenu
      isSheetOpen={isSheetOpen}
      setIsSheetOpen={setIsSheetOpen}
      title="Filter"
      mainClassName="p-0 w-full"
      HeaderClassName="fixed top-0 z-10 w-full border-b border-[#D4D4D4] bg-[#fff] p-4"
      contentClassName="w-full h-full p-2"
      FooterClassName="fixed bottom-0 z-10 w-full border-t border-[#D4D4D4] bg-[#fff] p-4"
      content={() => (
        <>
          <ScrollArea className="h-full">{content()}</ScrollArea>
        </>
      )}
      footer={() => (
        <div className="flex items-center justify-between gap-4">
          <Button
            type="reset"
            variant="outline"
            className="w-full text-xs uppercase"
          >
            RESET
          </Button>
          <Button
            onClick={() => handleButtonClick()}
            className="w-full text-xs uppercase"
          >
            APPLY (
            {filterData && filterData?.total_result
              ? filterData?.total_result
              : 0}
            )
          </Button>
        </div>
      )}
    >
      {children}
    </SheetMenu>
  );
};

export default SheetProjectFilter;
