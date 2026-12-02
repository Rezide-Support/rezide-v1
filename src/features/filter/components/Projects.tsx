import React from "react";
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
  // useGetLocalitySearchQuery,
 
} from "@/lib/slice/api/regionApiSlice";
import { useRouter, useSearchParams } from "next/navigation";
import { FormSearch } from "@/components/elements/FormElements";
import { useAppDispatch } from "@/lib/hooks";
import { updateFilterData } from "@/lib/slice/filterFormSlice";
import { FilterBadge } from "@/components/elements/SearchBar";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { Drawer, DrawerContent, DrawerTrigger } from "@/components/ui/drawer";
import { useGetLocalitySearchQuery, useGetProjectsByFiltersQuery } from "@/lib/slice/api/projectApiSlice";

interface Response {
  data?: any;
}
interface RentProps {
  searchParams?: any;
  className?: string;
}

// Define the type of the merged array
type MergedArray = Element[];

const Projects = ({ className, searchParams }: RentProps) => {
  const [searchQueries, setSearchQueries] = React.useState<any[]>([]);
  const [regiondata, setRegionData] = React.useState<any[]>([]);
  const [regionName, setRegionName] = React.useState<any[]>([]);
  const [subRegion, setSubRegion] = React.useState<any[]>([]);
  const [subRegionName, setSubRegionName] = React.useState<any[]>([]);
  const [localition, setLocalition] = React.useState<any[]>([]);

  const [openRegion, setOpenRegion] = React.useState(false);
  const [openSubRegion, setOpenSubRegion] = React.useState(false);
  const [openLocality, setOpenLocality] = React.useState(false);

  const [subRegions, setSubRegions] = React.useState([]);
  const [localities, setLocalities] = React.useState([]);

  const { push } = useRouter();
  const router = useRouter();
  const dispatch = useAppDispatch();

  const params = useSearchParams();

  const filters: Record<string, any[]> = {}; // Add index signature to allow indexing with a string

  Array.from(params.entries()).forEach(([key, value]) => {
    (filters as any)[key] = value.split(",");
  });

  const { searchQuery, region, sub_region, locality } = filters;

  React.useEffect(() => {
    setSearchQueries((prevState) =>
      Array.isArray(searchQuery) ? searchQuery : prevState
    );
    setRegionName((prevState) => (Array.isArray(region) ? region : prevState));
    setSubRegionName((prevState) =>
      Array.isArray(sub_region) ? sub_region : prevState
    );
    setLocalition((prevState) =>
      Array.isArray(locality) ? locality : prevState
    );
  }, [
    searchQuery, region, sub_region, locality

  ]);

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
  const fetchSubRegionData = React.useCallback(
    async (regionId: any) => {
      const dataFilter = {
        regions: [regionId],
      };
      const data: any = await getSubRegions(dataFilter);
      setSubRegions(data);
    },
    [getSubRegions]
  );

  React.useEffect(() => {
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
  const fetchLocalityData = React.useCallback(
    async (subRegionId: any) => {
      const dataFilter = {
        subRegions: [subRegionId],
      };
      const data: any = await getLocalities(dataFilter);
      setLocalities(data);
    },
    [getLocalities]
  );

  React.useEffect(() => {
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

  const paramsNew = new URLSearchParams(params?.toString());

  const handleRemoveFilter = (id: string, key: string) => {
    if (key === "searchQuery") {
      setSearchQueries([]);
    }
    if (key === "region") {
      setRegionName([]);
    }
    if (key === "sub_region") {
      setSubRegionName([]);
    }
    if (key === "locality") {
      setLocalition([]);
    }

    const newFilters = filters[key]?.filter((item) => item !== id);
    if (newFilters) {
      if (newFilters.length === 0) {
        paramsNew.delete(key);
      } else {
        paramsNew.set(key, newFilters.join(","));
      }
      push(`?${paramsNew.toString()}`);
    }
  };

  const singleFilter =
    localition.length > 0
      ? localition
      : subRegionName.length > 0
        ? subRegionName
        : regionName;

  // Merge the arrays into one
  const mergedArray: MergedArray = React.useMemo(() => [...searchQueries, ...singleFilter], [searchQueries, singleFilter]);

  const filterDataForCount = {
    page: 1,
    pageSize: 9,
    project_names_localities_subRegions: mergedArray,
  };

  const { data: Projects, isLoading } = useGetProjectsByFiltersQuery(
    filterDataForCount,
    { refetchOnMountOrArgChange: true }
  );

  const totalResultCount = Projects !== undefined ? Projects.result_count : "";

  // Search Query
  const [inputValue, setInputValue] = React.useState("");
  const {
    data: getProjects,
    isFetching: fetchingData,
    isLoading: loadingData,
  } = useGetLocalitySearchQuery(inputValue);
  const projects = getProjects !== undefined ? getProjects.result : "";

  React.useEffect(() => {
    const filterDataStore = {
      page: 1,
      pageSize: 9,
      searchQuery: searchQueries ? searchQueries : undefined,
      locality: localition ? localition : undefined,
      region: regionName ? regionName : undefined,
      sub_region: subRegionName ? subRegionName : undefined,
      project_names_localities_subRegions: mergedArray
        ? mergedArray
        : undefined,
      total_result: totalResultCount,
    };
    dispatch(updateFilterData(filterDataStore));
  }, [dispatch, totalResultCount, localition, mergedArray, regionName, searchQueries, subRegionName]);

  const isDesktop = useMediaQuery("(min-width: 768px)");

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
            {region &&
              region?.length > 0 &&
              region.map((item: string, index: number) => (
                <FilterBadge
                  key={index}
                  name={item}
                  _id={item}
                  handleRemoveFilter={() => handleRemoveFilter(item, "region")}
                  filterKey={"region"}
                />
              ))}
            {sub_region &&
              sub_region?.length > 0 &&
              sub_region.map((item: string, index: number) => (
                <FilterBadge
                  key={index}
                  name={item}
                  _id={item}
                  handleRemoveFilter={() =>
                    handleRemoveFilter(item, "sub_region")
                  }
                  filterKey={"sub_region"}
                />
              ))}
            {locality &&
              locality?.length > 0 &&
              locality.map((item: string, index: number) => (
                <FilterBadge
                  key={index}
                  name={item}
                  _id={item}
                  handleRemoveFilter={() =>
                    handleRemoveFilter(item, "locality")
                  }
                  filterKey={"locality"}
                />
              ))}
            <ScrollBar orientation="horizontal" />
          </ScrollArea>
        </div>
      </div>
      <div className={cn("px-6 pt-2", className)}>
        <Card className="p-5">
          <h3 className="mb-4 text-sm font-semibold uppercase">Region</h3>
          <div className="flex flex-wrap gap-4">
            {
              isDesktop ? (
                <Popover open={openRegion} onOpenChange={setOpenRegion} modal={true}>
                  <PopoverTrigger asChild>
                    <Button
                      type={"button"}
                      variant="outline"
                      role="combobox"
                      aria-expanded={openRegion}
                      className={`flex h-12 w-full items-center justify-between rounded-full shadow-none hover:rounded-full hover:bg-[#FAFAF9] hover:shadow-md`}
                    >
                      {
                        console.log("regiondata", regiondata, 'region', region, 'sort regions', sortRegions)
                      }
                      {isRegionLoading
                        ? "Loading.."
                        : region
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
                              setRegionName([]);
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
                                  setRegionName([reg && reg?.name]);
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
                  </PopoverContent>
                </Popover>
              ) : (
                <Drawer open={openRegion} onOpenChange={setOpenRegion}>
                  <DrawerTrigger asChild>
                    <Button
                      type={"button"}
                      variant="outline"
                      role="combobox"
                      aria-expanded={openRegion}
                      className={`flex h-12 w-full items-center justify-between rounded-full shadow-none hover:rounded-full hover:bg-[#FAFAF9] hover:shadow-md`}
                    >
                      {isRegionLoading
                        ? "Loading.."
                        : region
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
                              setRegionName([]);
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
                        <ScrollArea className="h-96">
                          {sortRegions &&
                            sortRegions?.map((reg: any, index: number) => (
                              <CommandItem
                                key={index}
                                value={reg && reg?.name}
                                onSelect={() => {
                                  setRegionData(reg && reg?._id);
                                  setRegionName([reg && reg?.name]);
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
                              setSubRegionName([]);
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
                      <CommandInput placeholder="Search sub region..." />
                      <CommandEmpty>No sub region found.</CommandEmpty>
                      <CommandGroup>
                        <ScrollArea className="h-36">
                          {sortSubRegions &&
                            sortSubRegions?.map((reg: any) => (
                              <CommandItem
                                key={reg?._id}
                                value={reg?.name}
                                onSelect={() => {
                                  setSubRegion(reg?._id);
                                  setSubRegionName([reg?.name]);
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
                              setSubRegionName([]);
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
                                onSelect={() => {
                                  setSubRegion(reg?._id);
                                  setSubRegionName([reg?.name]);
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
        <Card className="mt-3 p-5">
          <h3 className="mb-4 text-sm font-semibold uppercase">Locality</h3>
          <div className="flex flex-wrap gap-4">
            {
              isDesktop ? (
                <Popover open={openLocality} onOpenChange={setOpenLocality} modal={true}>
                  <PopoverTrigger asChild>
                    <Button
                      type="button"
                      variant="outline"
                      role="combobox"
                      className={`flex h-12 w-full items-center justify-between rounded-full shadow-none hover:rounded-full hover:bg-[#FAFAF9] hover:shadow-md`}
                    >
                      {localition
                        ? sortLocalities &&
                        sortLocalities?.find(
                          (reg: any) =>
                            reg?.general_information?.locality_name === localition
                        )?.general_information?.locality_name
                        : "Locality..."}
                      <div className="flex items-center">
                        {localition && (
                          <Button
                            variant={"ghost"}
                            size={"icon"}
                            className="hover:bg-transparent"
                            onClick={() => {
                              setLocalition([]);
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
                      <CommandInput placeholder="Search locality..." />
                      <CommandEmpty>No locality found.</CommandEmpty>
                      <CommandGroup>
                        <ScrollArea className="h-36">
                          {sortLocalities &&
                            sortLocalities?.map((reg: any) => (
                              <CommandItem
                                key={reg?._id}
                                value={reg?.general_information?.locality_name}
                                onSelect={(currentValue) => {
                                  setLocalition([
                                    reg?.general_information?.locality_name,
                                  ]);
                                  setOpenLocality(false);
                                }}
                              >
                                <Icon
                                  name="LuCheck"
                                  className={cn(
                                    "mr-2 h-4 w-4",
                                    localition ===
                                      reg?.general_information?.locality_name
                                      ? "opacity-100"
                                      : "opacity-0"
                                  )}
                                />
                                {reg?.general_information?.locality_name}
                              </CommandItem>
                            ))}
                        </ScrollArea>
                      </CommandGroup>
                    </Command>
                  </PopoverContent>
                </Popover>
              ) : (
                <Drawer open={openLocality} onOpenChange={setOpenLocality}>
                  <DrawerTrigger asChild>
                    <Button
                      type="button"
                      variant="outline"
                      role="combobox"
                      className={`flex h-12 w-full items-center justify-between rounded-full shadow-none hover:rounded-full hover:bg-[#FAFAF9] hover:shadow-md`}
                    >
                      {localition
                        ? sortLocalities &&
                        sortLocalities?.find(
                          (reg: any) =>
                            reg?.general_information?.locality_name === localition
                        )?.general_information?.locality_name
                        : "Locality..."}
                      <div className="flex items-center">
                        {localition && (
                          <Button
                            variant={"ghost"}
                            size={"icon"}
                            className="hover:bg-transparent"
                            onClick={() => {
                              setLocalition([]);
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
                      <CommandInput placeholder="Search locality..." />
                      <CommandEmpty>No locality found.</CommandEmpty>
                      <CommandGroup>
                        <ScrollArea className="h-96">
                          {sortLocalities &&
                            sortLocalities?.map((reg: any) => (
                              <CommandItem
                                key={reg?._id}
                                value={reg?.general_information?.locality_name}
                                onSelect={(currentValue) => {
                                  setLocalition([
                                    reg?.general_information?.locality_name,
                                  ]);
                                  setOpenLocality(false);
                                }}
                              >
                                <Icon
                                  name="LuCheck"
                                  className={cn(
                                    "mr-2 h-4 w-4",
                                    localition ===
                                      reg?.general_information?.locality_name
                                      ? "opacity-100"
                                      : "opacity-0"
                                  )}
                                />
                                {reg?.general_information?.locality_name}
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

export default Projects;
