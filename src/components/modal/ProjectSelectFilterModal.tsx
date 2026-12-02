"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogClose,
  DialogFooter,
} from "@/components/ui/dialog";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { Separator } from "@/components/ui/separator";
import { Input } from "../ui/input";
import { SheetMenu } from "../elements/SheetMenu";
import { Divide } from "lucide-react";
import { ScrollArea } from "../ui/scroll-area";
// import { Icon } from "./Icon"; 
// import { Icon } from '@/data/icon';
import { LuSearch } from "react-icons/lu";
import { icons } from 'lucide-react';
import { useAppDispatch, useAppSelector } from "@/lib/hooks";
import { useDispatch } from "react-redux";
import { updateFilterData } from "@/lib/slice/filterFormSlice";
import { useGetListingFilterCounterQuery } from "@/lib/slice/api/listingApiSlice";
import { useGetProjectsByFiltersCountQuery } from "@/lib/slice/api/projectApiSlice";
import { useSearchParams } from "next/navigation";
import { useGetLocalitiesByRegionQuery, useGetLocalitiesFilterQuery } from "@/lib/slice/api/localityApiSlice";
import Locality from "../sections/locality/Locality";
import LocalityProjectFilter from "@/features/filter/LocalityProjectFilter";
import ViewsFilter from "@/features/filter/ViewsFilter";
import { SheetFooter } from "../ui/sheet";
import { ProjectsParamsData } from "@/types/Projects";

export default function ProjectSelectFilterModal({
  open,
  onOpenChange,
  title,
  tabs,
  icon,
  options = [],
  showSearch = false,
  handleClick,
  customBody,
  filterkey,
  defaultAllSelected = false,
}: {
  open: boolean;
  onOpenChange: React.Dispatch<React.SetStateAction<boolean>>;
  title: string;
  tabs?: string[];
  icon?: string[];
  options: {
    label: string;
    value: string | { min: number; max: number };
    icon?: string;
  }[];
  showSearch?: boolean;
  customBody?: React.ReactNode;
  handleClick: (filterkey: string, value: any) => void;
  filterkey: string;
  defaultAllSelected?: boolean;
}) {
  const [selected, setSelected] = useState<string[]>([]);
  const [isSheetOpen, setIsSheetOpen] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState(tabs?.[0] || "");
  const [isDesktop, setIsDesktop] = useState<boolean>(true);
  const isStatusFilter = filterkey === "project_age";
  const shouldDefaultAll = isStatusFilter && defaultAllSelected;

  useEffect(() => {
    const handleResize = () => setIsDesktop(window.innerWidth >= 768); // You can customize the breakpoint
    handleResize(); // Set initial
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);
  const dispatch=useAppDispatch();
  let query=useSearchParams();
  // console.log('searchQuery',searchQuery);
  // let filters=new URLSearchParams(searchQuery).get(filterkey)
    const filterData = useAppSelector((state) => state.filterData);
    // console.log('filterData',filterData)
    const filters: Record<string, any[]> = {};
     Array.from(query.entries()).forEach(([key, value]) => {
    (filters as any)[key] = value.split(",");
  });


let { total_result,searchQuery, ...restFilterData } = filterData || {};
console.log("serachQuery2",searchQuery);
const mergedArray = [...searchQuery||[],...filters.project_names_localities_subRegions||[], ...( filterkey === 'project_names_localities_subRegions' ? selected:[])];
console.log("mergedArray",mergedArray, searchQuery, selected);
const normalizedSelected =
  isStatusFilter && selected.includes("All") ? [] : selected;
let updatedFilterData = {
  ...restFilterData,
  bhks: filters.bhk || [],
  [filterkey]: normalizedSelected,
  project_names_localities_subRegions: searchQuery || []
};

console.log("updatedFilterData in",updatedFilterData);

  const { data } = useGetProjectsByFiltersCountQuery(updatedFilterData,
    { refetchOnMountOrArgChange: true }
  );

let total=data ? data?.result_count:""
// console.log('totalCount',data?.result_count);
  const handleToggle = (value: string) => {
    setSelected((prev) => {
      if (isStatusFilter && value === "All") {
        if (prev.length === 1 && prev[0] === "All" && !defaultAllSelected) {
          return [];
        }
        return ["All"];
      }

      const withoutAll = isStatusFilter
        ? prev.filter((item) => item !== "All")
        : prev;

      if (withoutAll.includes(value)) {
        const next = withoutAll.filter((item) => item !== value);
        if (isStatusFilter && shouldDefaultAll && next.length === 0) {
          return ["All"];
        }
        return next;
      }

      return [...withoutAll, value];
    });
  };

  const params = useSearchParams();

  const filtersURL = useMemo(() => {
    const urlValue = params.get(`${filterkey}`);
    return urlValue ? urlValue.split(",") : [];
  }, [params, filterkey]);

  console.log('filtersURL',filtersURL);

  useEffect(() => {
    if (filtersURL && filtersURL.length > 0) {
      setSelected(filtersURL);
    } else if (shouldDefaultAll) {
      setSelected(["All"]);
    } else {
      setSelected([]);
    }
  }, [filtersURL, shouldDefaultAll]);

  console.log('selected',selected);

console.log('filters in   ',filters)
// console.log('query',query.entries());
  useEffect(() => {
   let _filterData = {
    ...filters,
    ...restFilterData, // Use existing filter data (excluding searchQuery)
    // searchQuery:restFilterData.
    [filterkey]: normalizedSelected, // Always use selected values (or 'all' if empty)
    total_result: total
  };
    // handleClick(filterkey,selected);
    dispatch(updateFilterData(_filterData));
  }, [selected, dispatch,total]);
  // console.log('updatedFilterData',filterData);
  console.log("filterKey", filterkey, filterkey == 'subRegions')
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        {isDesktop ? (
          // ========================== DESKTOP VIEW ==========================
          <>
            <DialogHeader>
              <DialogTitle className="mb-2 text-center text-2xl">
                {title}
              </DialogTitle>
            </DialogHeader>
            <Separator />

            {filterkey == 'subRegions'?(
          <div className="max-w-md">
          {/* {customBody} */}
          <LocalityProjectFilter selected={selected} setSelected={setSelected}/>
          </div>
        ):filterkey === 'views'?(
          <div className="max-w-md">
          {/* {customBody} */}
          <ViewsFilter selected={selected} setSelected={setSelected}/>
          </div>
        ):(
          <>
          <div className="grid gap-6">
          {options.map((opt, index) => (
            <label
              key={index}
              className="flex cursor-pointer items-center justify-between gap-2"
            >
              <div className="flex items-center gap-1">
                {opt.icon && (
                  <img
                    src={opt.icon}
                    alt={opt.label}
                    className="h-5 w-5 object-contain text-gray-500"
                  />
                )}
                <span className="text-sm">{opt.label}</span>
              </div>
              <Checkbox
              // className="data-[state=checked]:bg-white data-[state=checked]:text-black border-black"
                checked={
                  typeof opt.value == "string"
                    ? selected.includes(opt.value)
                    : selected.includes(JSON.stringify(opt.value))
                }
                onCheckedChange={() => {
                  if(typeof opt.value=="string"){

                    handleToggle(opt.value)
                  }
                  else{
                    handleToggle(JSON.stringify(opt.value))
                  }
                
                }}
              />
            </label>
          ))}
        </div>
          </>
        )}

        {/* Options */}
        

        <div className="mt-4 flex gap-2">
          <DialogFooter className="w-full">
            <Button
              className="w-full"
              onClick={() => handleClick(filterkey, normalizedSelected)}
            >
              Apply ({filterData && filterData?.total_result
                ? filterData?.total_result
                : 0} Projects) 
            </Button>
          </DialogFooter>                       
        </div>
          </>
        ) : (
          // ========================== MOBILE VIEW ==========================
          <>
            <SheetMenu
              isSheetOpen={open}
              setIsSheetOpen={onOpenChange}
              title={title}
              // children={null}
              mainClassName="p-0 w-full"
              HeaderClassName="fixed top-0 z-10 w-full border-b border-[#D4D4D4] bg-[#fff] p-4"
              contentClassName="w-full h-full pt-[60px] pb-[55px]"
              FooterClassName="fixed bottom-0 z-10 w-full border-t border-[#D4D4D4] bg-[#fff] p-4"
              content={() => (
                <>
                  <div className="flex h-full flex-col px-4 pt-4">
                    <div className="">
                        {filterkey === 'subRegions'?(
          <div className="max-w-md">
          {/* {customBody} */}
          <LocalityProjectFilter selected={selected} setSelected={setSelected}/>
          </div>
        ):filterkey === 'views'?(
          <div className="max-w-md">
          {/* {customBody} */}
          <ViewsFilter selected={selected} setSelected={setSelected}/>
          </div>
        ):(
          <>
          <div className="grid gap-6">
          {options.map((opt, index) => (
            <label
              key={index}
              className="flex cursor-pointer items-center justify-between gap-2"
            >
              <div className="flex items-center gap-1">
                {opt.icon && (
                  <img
                    src={opt.icon}
                    alt={opt.label}
                    className="h-5 w-5 object-contain text-gray-500"
                  />
                )}
                <span className="text-sm">{opt.label}</span>
              </div>
              <Checkbox
                checked={ typeof opt.value=="string" ? selected.includes(opt.value) : selected.includes(JSON.stringify(opt.value))}
                onCheckedChange={() => {
                  if(typeof opt.value=="string"){

                    handleToggle(opt.value)
                  }
                  else{
                    handleToggle(JSON.stringify(opt.value))
                  }
                
                }}
              />
            </label>
          ))}
        </div>
          </>
        )}
                      </div>
                    </div>

                    <Separator className="mb-2" />

                    <div className="flex gap-2 px-4">
                      {/* <DialogClose asChild /> */}
                      <SheetFooter className="w-full">
                        <Button
                          className="w-full"
                          onClick={() =>
                            handleClick(filterkey, normalizedSelected)
                          }
                        >
                          Apply (
                          {filterData && filterData?.total_result
                            ? filterData?.total_result
                            : 0}
                          Projects)
                        </Button>
                      </SheetFooter>
                    </div>
                  {/* </div> */}
                </>
              )}
              // children
            />
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
