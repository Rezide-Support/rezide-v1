"use client";
import React from "react";
import {
  Card,
  CardHeader,
  CardContent,
  CardFooter,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import Rent from "./Rent";
import Sale from "./Sale";
import Building from "./Building";
import Locality from "./Locality";
import { useAppDispatch, useAppSelector } from "@/lib/hooks";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import Project from "./Project";
import { resetFilterData } from "@/lib/slice/filterFormSlice";

interface FilterFormProps {
  active?: string;
  isModelOpen?:boolean;
  setOpenModelFilter?:any;
}

export function capitalizeFirstLetter(string: any) {
  return string[0].toUpperCase() + string.slice(1);
}

export function makeUrl(item: any, name: string) {
  const urlModify = `${name}${JSON.stringify(item)}`;
  const availabilityIndex = urlModify.indexOf(name);
  const availabilityString = urlModify.substring(availabilityIndex);
  const availabilityWithoutBrackets = availabilityString.replace(
    /[\[\]"]/g,
    ""
  );

  return availabilityWithoutBrackets;
}

export const FilterForm = ({ active,isModelOpen,setOpenModelFilter }: FilterFormProps) => {
  const params = useSearchParams();
  const { push } = useRouter();
  const pathname = usePathname();
  const dispatch = useAppDispatch();
  const filterData = useAppSelector((state) => state.filterData);
  const [filters, setFilters] = React.useState({});
  const [storedCity, setStoredCity] = React.useState<string | null>(null);

  React.useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      const value = localStorage.getItem("selected_city");
      if (value) {
        setStoredCity(value);
      }
    } catch {
      // ignore read errors
    }
  }, []);

  params.forEach((value, key) => {
    Object.assign(filters, {
      [key]: value.includes(",") ? value.split(",") : value,
    });
  });

  console.log('filterform data',filterData);

  const cityParam = params.get("city") || storedCity || undefined;
 let FilterDataURL = {
    locality: filterData?.locality,
    region: filterData?.region,
    project_age: filterData?.project_age,
    project_new: filterData?.project_new,
    project_uc: filterData?.project_uc,
    project_rtm: filterData?.project_rtm,
    sub_region: filterData?.sub_region,
    views: filterData?.views,
    project_names_localities_subRegions:
      filterData?.project_names_localities_subRegions,
    searchQuery: filterData?.searchQuery,
    availability: filterData?.availability,
    project_type: filterData?.project_type,
    // project_age: filterData?.project_age,
    selectedBudget: filterData?.selectedBudget,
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
    project_with: filterData?.project_with,
    city: filterData?.city ?? (cityParam ? [cityParam] : undefined)
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if(setOpenModelFilter){
    setOpenModelFilter(false);}
    const searchParams = new URLSearchParams();
    console.log('Old searchParams',searchParams);
    Object.entries(FilterDataURL).forEach(([key, value]) => {
      if (key === "buttonActive") {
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
    console.log('New searchParams',searchParams);
    push(`?${searchParams?.toString()}`);
  };

  const handleResetFilters = () => {
    dispatch(resetFilterData());
    if (setOpenModelFilter) {
      setOpenModelFilter(false);
    }
    push(pathname);
  };

  let cardTitle = "";
  let CardContents;

  if (active === "all") {
    cardTitle = `Project Filters`;
    CardContents = <Project searchParams={filters} active="all" />;
  }
   else if (active === "Ready to Move") {
    cardTitle = `Ready to Move Project Filters`;
    CardContents = <Project searchParams={filters} active="Ready to Move" />;
  } else if (active === "Under construction") {
    cardTitle = `Under construction Project Filters`;
    CardContents = (
      <Project searchParams={filters} active="Under construction" />
    );
  } else if (active === "New Launch") {
    cardTitle = `Newly Launched Project Filters`;
    CardContents = <Project searchParams={filters} active="New Launch" />;
  }  
  else if (active === "sale") {
    cardTitle = `Sale Filters`;
  }  else if (active === "rent") {
    cardTitle = `Rental Filters`;
  } else {
    cardTitle = `Project Filters`;
  }

  return (
    <>
      <form onSubmit={handleSubmit} className="space-y-4">
        <Card className="border-0 p-0 shadow-none outline-none">
          <CardHeader className="p-4">
            <CardTitle className="text-center text-xl">{cardTitle}</CardTitle>
          </CardHeader>
          <Separator className="my-2" />
          <CardContent className="p-0 pt-0">
            <div className="h-[500px] overflow-y-auto overflow-x-hidden">
              {CardContents && CardContents}
              {active === "sale" && <Sale searchParams={filters} />}
              {active === "rent" && <Rent searchParams={filters} />}
              {active === "building" && <Building searchParams={filters} />}
              {active === "locality" && <Locality searchParams={filters} />}
            </div>
          </CardContent>
          <Separator className="my-2" />
          <CardFooter className="justify-between gap-2 pt-2">
            <Button
              variant={"outline"}
              type="button"
              className=""
              onClick={handleResetFilters}
            >
              RESET
            </Button>
            <Button type="submit" className="">
              APPLY (
              {filterData && filterData?.total_result
                ? filterData?.total_result
                : 0}
              )
            </Button>
          </CardFooter>
        </Card>
      </form>
    </>
  );
};
