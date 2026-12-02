import React, { useCallback, useEffect, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import Link from "next/link";
import { Separator } from "@/components/ui/separator";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Icon } from "@/components/elements/Icon";
import { cn } from "@/lib/utils";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Button } from "@/components/ui/button";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
} from "@/components/ui/command";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import {
  useGetLocalityBySubRegionMutation,
  useGetRegionsQuery,
  useGetSubRegionsByRegionMutation,
  useGetSubRegionsQuery,
} from "@/lib/slice/api/regionApiSlice";
import { useRouter, useSearchParams } from "next/navigation";
import { FilterBadge } from "@/components/elements/SearchBar";
import { FormSearch } from "@/components/elements/FormElements";
import { useGetLocalitySearchQuery } from "@/lib/slice/api/projectApiSlice";
import { useGetLocalitiesFilterQuery } from "@/lib/slice/api/localityApiSlice";
import { updateFilterData } from "@/lib/slice/filterFormSlice";
import { useAppDispatch } from "@/lib/hooks";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { Drawer, DrawerContent, DrawerTrigger } from "@/components/ui/drawer";

interface Response {
  data?: any;
}
interface RentProps {
  searchParams?: any;
  className?: string;
}

const Locality = ({ className, searchParams }: RentProps) => {
  const [searchQueries, setSearchQueries] = useState<any[]>([]);
  const [regiondata, setRegionData] = useState<any[]>([]);
  const [subRegion, setSubRegion] = useState<any[]>([]);

  const [openRegion, setOpenRegion] = useState(false);
  const [openSubRegion, setOpenSubRegion] = useState(false);
  const [subRegions, setSubRegions] = useState([]);
  const [openLocality, setOpenLocality] = useState(false);
  const [localition, setLocalition] = useState<any[]>([]);
  const [localities, setLocalities] = useState([]);
  const { push } = useRouter();
  const router = useRouter();
  const dispatch = useAppDispatch();

  const isDesktop = useMediaQuery("(min-width: 768px)");

  const param = useSearchParams();

  const params = new URLSearchParams(param?.toString());

  const filters: Record<string, any[]> = {}; // Add index signature to allow indexing with a string

  Array.from(param.entries()).forEach(([key, value]) => {
    (filters as any)[key] = value.split(",");
  });

  const { searchQuery, region, sub_region } = filters;

  useEffect(() => {
    setSearchQueries((prevState) =>
      Array.isArray(searchQuery) ? searchQuery : prevState
    );
    setRegionData((prevState) => (Array.isArray(region) ? region : prevState));
    setSubRegion((prevState) =>
      Array.isArray(sub_region) ? sub_region : prevState
    );
  }, [searchQuery, region, sub_region]);

  //dropdown region data
  const { data: regions, isLoading: isRegionLoading } = useGetRegionsQuery({});

  const res = regions as Response;

  const regionsData = isRegionLoading
    ? []
    : regions && res?.data && res?.data?.length > 0
      ? res?.data
      : [];

  const sortRegions = regionsData?.toSorted((a: any, b: any) => {
    return a.name.localeCompare(b.name);
  });

  const [getSubRegions] = useGetSubRegionsByRegionMutation();
  // Function to fetch listing data based on project ID
  const fetchSubRegionData = useCallback(
    async (regionId: any) => {
      const dataFilter = {
        regions: [regionId],
      };
      const data: any = await getSubRegions(dataFilter);
      setSubRegions(data);
    },
    [getSubRegions]
  );

  useEffect(() => {
    fetchSubRegionData(regiondata);
  }, [regiondata, fetchSubRegionData]);

  const subRes = subRegions as Response;

  const subRegionsData =
    subRegions && subRes?.data && subRes?.data?.length > 0 ? subRes?.data : [];

  const sortSubRegions = subRegionsData?.toSorted((a: any, b: any) => {
    return a.name.localeCompare(b.name);
  });

  const [getLocalities] = useGetLocalityBySubRegionMutation();
  // Function to fetch listing data based on project ID
  const fetchLocalityData = useCallback(
    async (subRegionId: any) => {
      const dataFilter = {
        subRegions: [subRegionId],
      };
      const data: any = await getLocalities(dataFilter);
      setLocalities(data);
    },
    [getLocalities]
  );

  useEffect(() => {
    fetchLocalityData(subRegion);
  }, [subRegion, fetchLocalityData]);

  const localityRes = localities as Response;

  const localitiesData =
    localities && localityRes?.data && localityRes?.data?.length > 0
      ? localityRes?.data
      : [];

  const sortLocalities = localitiesData?.toSorted((a: any, b: any) => {
    return a?.general_information?.locality_name.localeCompare(
      b?.general_information?.locality_name
    );
  });

  const regionAvaialble = regionsData.map((item: Record<string, any>) => {
    return {
      ...item,
      checked: region?.includes(item._id),
    };
  });

  const { data: getSubregions } = useGetSubRegionsQuery({});

  const subRegionAvaialble =
    getSubregions &&
    getSubregions?.map((item: Record<string, any>) => {
      return {
        ...item,
        checked: sub_region?.includes(item._id),
      };
    });

  const handleRemoveFilter = (id: string, key: string) => {
    if (key === "searchQuery") {
      setSearchQueries([]);
    }
    const newFilters = filters[key]?.filter((item) => item !== id);

    if (newFilters) {
      if (newFilters.length === 0) {
        params.delete(key);
      } else {
        params.set(key, newFilters.join(","));
      }
      push(`?${params.toString()}`);
    }
  };

  const args = new URLSearchParams();
  args.set("page", `1`);
  args.set("pageSize", `12`);
  const url = `${args.toString()}`;

  const filterDataSearch = {
    sub_regions: subRegion && subRegion.length > 0 ? subRegion : undefined,
    regions: regiondata && regiondata.length > 0 ? regiondata : undefined,
    searchQuery:
      searchQueries && searchQueries.length > 0 ? searchQueries : undefined,
  };

  const { data: Localities, isLoading } = useGetLocalitiesFilterQuery({
    url,
    filterDataSearch,
  });

  const totalResultCount =
    Localities !== undefined
      ? Localities?.result_count
        ? Localities?.result_count
        : ""
      : "";

  // Search Query
  const [inputValue, setInputValue] = useState("");
  const {
    data: getProjects,
    isFetching: fetchingData,
    isLoading: loadingData,
  } = useGetLocalitySearchQuery(inputValue);
  const projects = getProjects !== undefined ? getProjects.result : "";

  useEffect(() => {
    const filterDataStore = {
      page: 1,
      pageSize: 9,
      sub_region: subRegion ? subRegion : undefined,
      region: regiondata ? regiondata : undefined,
      searchQuery: searchQueries ? searchQueries : undefined,
      total_result: totalResultCount,
    };
    dispatch(updateFilterData(filterDataStore));
  }, [dispatch, totalResultCount, regiondata, searchQueries, subRegion]);

  return (
    <>
      <div className="mb-4 flex items-center">
        <FormSearch
          searchParams={searchParams}
          keywords={projects}
          inputValue={inputValue}
          setInputValue={setInputValue}
          isLoading={loadingData}
          prefixIcon
          onValueChange={(value) => setSearchQueries(value as string[])}
        />
      </div>
      <div className="mt-3 flex w-full items-center gap-2 overflow-hidden pb-2">
        <div className="flex w-full">
          <ScrollArea className="max-w-xs whitespace-nowrap">
            {searchQueries &&
              searchQueries?.length > 0 &&
              searchQueries.map((item: string, index: number) => (
                <FilterBadge
                  key={index}
                  name={item}
                  _id={item}
                  handleRemoveFilter={() =>
                    handleRemoveFilter(item, "searchQuery")
                  }
                  filterKey={"searchQuery"}
                />
              ))}
            {regionAvaialble.map((item: any) => (
              <React.Fragment key={item._id}>
                {item.checked && (
                  <FilterBadge
                    key={item._id}
                    handleRemoveFilter={() =>
                      handleRemoveFilter(item._id, "region")
                    }
                    {...item}
                  />
                )}
              </React.Fragment>
            ))}
            {subRegionAvaialble?.map((item: any) => (
              <React.Fragment key={item._id}>
                {item.checked && (
                  <FilterBadge
                    key={item._id}
                    handleRemoveFilter={() =>
                      handleRemoveFilter(item._id, "sub_region")
                    }
                    {...item}
                  />
                )}
              </React.Fragment>
            ))}
            <ScrollBar orientation="horizontal" />
          </ScrollArea>
        </div>
      </div>
      <div className={cn("px-6 pt-2", className)}>
        <Card className="mt-3 p-5">
          <h3 className="mb-4 text-sm font-semibold uppercase">Region</h3>
          <div className="flex flex-wrap gap-4">
            {
              isDesktop ? (
                <Popover open={openRegion} onOpenChange={setOpenRegion} modal={true}>
                  <PopoverTrigger asChild>
                    <Button
                      type="button"
                      variant="outline"
                      role="combobox"
                      className={`flex h-12 w-full items-center justify-between rounded-full shadow-none hover:rounded-full hover:bg-[#FAFAF9] hover:shadow-md`}
                    >
                      {isRegionLoading
                        ? "Loading.."
                        : regiondata
                          ? sortRegions &&
                          sortRegions?.find((reg: any) => reg?._id === regiondata)
                            ?.name
                          : "Region..."}
                      <div className="flex items-center">
                        {regiondata && (
                          <Button
                            variant={"ghost"}
                            size={"icon"}
                            className="hover:bg-transparent"
                            onClick={() => {
                              setRegionData([]);
                              handleRemoveFilter(regiondata[0], "region");
                            }}
                          >
                            <Icon
                              name="LuX"
                              className="ml-2 h-4 w-4 shrink-0 opacity-50 hover:opacity-100"
                            />
                          </Button>
                        )}
                        <Icon
                          name="LuChevronsUpDown"
                          className="ml-2 h-4 w-4 shrink-0 opacity-50"
                        />
                      </div>
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-full p-0">
                    <Command>
                      <CommandInput placeholder="Search region..." />
                      <CommandEmpty>No region found.</CommandEmpty>
                      <CommandGroup>
                        <ScrollArea className="h-36">
                          {sortRegions &&
                            sortRegions?.map((reg: any, index: number) => (
                              <CommandItem
                                key={index}
                                value={reg && reg?.name}
                                onSelect={() => {
                                  setRegionData(reg && reg?._id);
                                  // handleFilter(
                                  //   "region",
                                  //   reg?._id as unknown as string[] | number[]
                                  // );
                                  setOpenRegion(false);
                                }}
                              >
                                <Icon
                                  name="LuCheck"
                                  className={cn(
                                    "mr-2 h-4 w-4",
                                    regiondata !== reg?._id
                                      ? "opacity-100"
                                      : "opacity-0"
                                  )}
                                />
                                {reg && reg?.name}
                              </CommandItem>
                            ))}
                        </ScrollArea>
                      </CommandGroup>
                    </Command>
                  </PopoverContent>
                </Popover>
              ) : (
                <Drawer open={openRegion} onOpenChange={setOpenRegion}>
                  <DrawerTrigger asChild>
                    <Button
                      type="button"
                      variant="outline"
                      role="combobox"
                      className={`flex h-12 w-full items-center justify-between rounded-full shadow-none hover:rounded-full hover:bg-[#FAFAF9] hover:shadow-md`}
                    >
                      {isRegionLoading
                        ? "Loading.."
                        : regiondata
                          ? sortRegions &&
                          sortRegions?.find((reg: any) => reg?._id === regiondata)
                            ?.name
                          : "Region..."}
                      <div className="flex items-center">
                        {regiondata && (
                          <Button
                            variant={"ghost"}
                            size={"icon"}
                            className="hover:bg-transparent"
                            onClick={() => {
                              setRegionData([]);
                              handleRemoveFilter(regiondata[0], "region");
                            }}
                          >
                            <Icon
                              name="LuX"
                              className="ml-2 h-4 w-4 shrink-0 opacity-50 hover:opacity-100"
                            />
                          </Button>
                        )}
                        <Icon
                          name="LuChevronsUpDown"
                          className="ml-2 h-4 w-4 shrink-0 opacity-50"
                        />
                      </div>
                    </Button>
                  </DrawerTrigger>
                  <DrawerContent className="w-full p-0">
                    <Command>
                      <CommandInput placeholder="Search region..." />
                      <CommandEmpty>No region found.</CommandEmpty>
                      <CommandGroup>
                        <ScrollArea className="h-36">
                          {sortRegions &&
                            sortRegions?.map((reg: any, index: number) => (
                              <CommandItem
                                key={index}
                                value={reg && reg?.name}
                                onSelect={() => {
                                  setRegionData(reg && reg?._id);
                                  setOpenRegion(false);
                                }}
                              >
                                <Icon
                                  name="LuCheck"
                                  className={cn(
                                    "mr-2 h-4 w-4",
                                    regiondata === reg?._id
                                      ? "opacity-100"
                                      : "opacity-0"
                                  )}
                                />
                                {reg && reg?.name}
                              </CommandItem>
                            ))}
                        </ScrollArea>
                      </CommandGroup>
                    </Command>
                  </DrawerContent>
                </Drawer>
              )
            }
          </div>
        </Card>
        <Card className="mt-3 p-5">
          <h3 className="mb-4 text-sm font-semibold uppercase">Sub region</h3>
          <div className="flex flex-wrap gap-4">
            {
              isDesktop ? (
                <Popover open={openSubRegion} onOpenChange={setOpenSubRegion} modal={true}>
                  <PopoverTrigger asChild>
                    <Button
                      type="button"
                      variant="outline"
                      role="combobox"
                      className={`flex h-12 w-full items-center justify-between rounded-full shadow-none hover:rounded-full hover:bg-[#FAFAF9] hover:shadow-md`}
                    >
                      {subRegion
                        ? sortSubRegions?.find((reg: any) => reg?._id === subRegion)
                          ?.name
                        : "Sub-region..."}
                      <div className="flex items-center">
                        {subRegion && (
                          <Button
                            variant={"ghost"}
                            size={"icon"}
                            className="hover:bg-transparent"
                            onClick={() => {
                              setSubRegion([]);
                              handleRemoveFilter(subRegion[0], "sub_region");
                            }}
                          >
                            <Icon
                              name="LuX"
                              className="ml-2 h-4 w-4 shrink-0 opacity-50 hover:opacity-100"
                            />
                          </Button>
                        )}
                        <Icon
                          name="LuChevronsUpDown"
                          className="ml-2 h-4 w-4 shrink-0 opacity-50"
                        />
                      </div>
                      {/* <Icon
                          name="LuChevronsUpDown"
                          className="ml-2 h-4 w-4 shrink-0 opacity-50"
                        /> */}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-full p-0">
                    <Command>
                      <CommandInput placeholder="Search sub region..." />
                      <CommandEmpty>No sub region found.</CommandEmpty>
                      <CommandGroup>
                        <ScrollArea className="h-36">
                          {sortSubRegions &&
                            sortSubRegions?.map((reg: any) => (
                              <CommandItem
                                key={reg?._id}
                                value={reg?.name}
                                onSelect={(currentValue) => {
                                  setSubRegion(reg?._id);
                                  // handleFilter(
                                  //   "sub_region",
                                  //   reg?._id as unknown as string[] | number[]
                                  // );
                                  setOpenSubRegion(false);
                                }}
                              >
                                <Icon
                                  name="LuCheck"
                                  className={cn(
                                    "mr-2 h-4 w-4",
                                    subRegion === reg?._id
                                      ? "opacity-100"
                                      : "opacity-0"
                                  )}
                                />
                                {reg?.name}
                              </CommandItem>
                            ))}
                        </ScrollArea>
                      </CommandGroup>
                    </Command>
                  </PopoverContent>
                </Popover>
              ) : (
                <Drawer open={openSubRegion} onOpenChange={setOpenSubRegion}>
                  <DrawerTrigger asChild>
                    <Button
                      type="button"
                      variant="outline"
                      role="combobox"
                      className={`flex h-12 w-full items-center justify-between rounded-full shadow-none hover:rounded-full hover:bg-[#FAFAF9] hover:shadow-md`}
                    >
                      {subRegion
                        ? sortSubRegions?.find((reg: any) => reg?._id === subRegion)
                          ?.name
                        : "Sub-region..."}
                      <div className="flex items-center">
                        {subRegion && (
                          <Button
                            variant={"ghost"}
                            size={"icon"}
                            className="hover:bg-transparent"
                            onClick={() => {
                              setSubRegion([]);
                              handleRemoveFilter(subRegion[0], "sub_region");
                            }}
                          >
                            <Icon
                              name="LuX"
                              className="ml-2 h-4 w-4 shrink-0 opacity-50 hover:opacity-100"
                            />
                          </Button>
                        )}
                        <Icon
                          name="LuChevronsUpDown"
                          className="ml-2 h-4 w-4 shrink-0 opacity-50"
                        />
                      </div>
                    </Button>
                  </DrawerTrigger>
                  <DrawerContent className="w-full p-0">
                    <Command>
                      <CommandInput placeholder="Search sub region..." />
                      <CommandEmpty>No sub region found.</CommandEmpty>
                      <CommandGroup>
                        <ScrollArea className="h-96">
                          {sortSubRegions &&
                            sortSubRegions?.map((reg: any) => (
                              <CommandItem
                                key={reg?._id}
                                value={reg?.name}
                                onSelect={(currentValue) => {
                                  setSubRegion(reg?._id);
                                  setOpenSubRegion(false);
                                }}
                              >
                                <Icon
                                  name="LuCheck"
                                  className={cn(
                                    "mr-2 h-4 w-4",
                                    subRegion === reg?._id
                                      ? "opacity-100"
                                      : "opacity-0"
                                  )}
                                />
                                {reg?.name}
                              </CommandItem>
                            ))}
                        </ScrollArea>
                      </CommandGroup>
                    </Command>
                  </DrawerContent>
                </Drawer>
              )
            }
          </div>
        </Card>
      </div>
    </>
  );
};

export default Locality;
