import React, { useCallback, useEffect, useMemo, useState } from "react";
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
// import { useRouter } from "next/navigation"; // Corrected import path
import { FormCheckbox, FormSearch, Options } from "@/components/elements/FormElements";
import {
  useGetLocalitySearchQuery,
  useGetProjectsByFiltersCountQuery,

} from "@/lib/slice/api/projectApiSlice";
import { useAppDispatch, useAppSelector } from "@/lib/hooks";
import { updateFilterData } from "@/lib/slice/filterFormSlice";
import { FilterBadge } from "@/components/elements/SearchBar";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { Drawer, DrawerContent, DrawerTrigger } from "@/components/ui/drawer";
import { configurationType, projectOptions, projectType, readyToMove, SaleMaxBudget, SaleMinBudget, underConstruction, unitType } from "@/data/GetData";
import { useRouter, useSearchParams } from "next/navigation";
import { useGetCitiesQuery } from "@/lib/slice/api/repositoryApiSlice";

interface Response {
  data?: any;
}
interface FilterProps {
  searchParams?: any;
  className?: string;
  buttonActive?: string;
}

const SaleminArea = [
  // { _id: "100", name: "100" },
  { _id: "250", name: "250" },
  { _id: "300", name: "300" },
  { _id: "400", name: "400" },
  { _id: "500", name: "500" },
  { _id: "1000", name: "1000" },
  { _id: "1500", name: "1500" },
  { _id: "2000", name: "2000" },
  { _id: "3000", name: "3000" },
  { _id: "4000", name: "4000" },
  { _id: "5000", name: "5000" },
  // { _id: "10000", name: "10000" },
  // { _id: "25000", name: "25000" },
];

const SalemaxArea = [
  // { _id: "100", name: "100" },
  { _id: "250", name: "250" },
  { _id: "300", name: "300" },
  { _id: "400", name: "400" },
  { _id: "500", name: "500" },
  { _id: "1000", name: "1000" },
  { _id: "1500", name: "1500" },
  { _id: "2000", name: "2000" },
  { _id: "3000", name: "3000" },
  { _id: "4000", name: "4000" },
  { _id: "5000", name: "5000" },
  { _id: "10000", name: "10000" },
  // { _id: "25000", name: "25000" },
  // { _id: "50000", name: "50000" },
];

const formatAreas = (number: number): string => {
  const sqM = (number * 0.092903).toFixed(2);
  return `${number.toLocaleString('en-IN')} sq. ft`;
};

// Define the type of the merged array
type MergedArray = Element[];

const ProjectFilters = ({
  className,
  searchParams,
  buttonActive,
}: FilterProps) => {
  const [searchQueries, setSearchQueries] = useState<any[]>([]);
  const [regiondata, setRegionData] = useState<any[]>([]);
  const [regionName, setRegionName] = useState<any[]>([]);
  const [subRegion, setSubRegion] = useState<any[]>([]);
  const [subRegionName, setSubRegionName] = useState<any[]>([]);
  const [localition, setLocalition] = useState<any[]>([]);

  const [openRegion, setOpenRegion] = useState(false);
  const [openSubRegion, setOpenSubRegion] = useState(false);
  const [openLocality, setOpenLocality] = useState(false);

  const [subRegions, setSubRegions] = useState([]);
  const [localities, setLocalities] = useState([]);

  const [projectAge, setProjectAge] = useState<string[]>();
  const [newP, setNewP] = useState<string[]>([]);
  const [uc, setUC] = useState<string[]>([]);
  const [rtm, setRTM] = useState<string[]>([]);
  const [projectTypess, setProjectTypess] = useState<string[]>([]);
  const [unitTypes, setUnitTypes] = useState<string[]>([]);
  const [bhks, setBhks] = React.useState<string[]>([]);
  const [minBudgets, setMinBudget] = useState<string>("");
  const [maxBudgets, setMaxBudget] = useState<string>("");
  const [minAreas, setMinArea] = useState<string>("");
  const [maxAreas, setMaxArea] = useState<string>("");
  const [projectWithOption, setProjectWithOption]=useState<string[]>([])
  const [Views, setViews] = useState<string[]>([]);
  const [projectNamesLocalitiesSubRegions, setProjectNamesLocalitiesSubRegions]=React.useState<string[]>([])
  const [city, setCity] = useState(() => {
    if (typeof window === "undefined") return "Mumbai";
    try {
      return localStorage.getItem("selected_city") || "Mumbai";
    } catch {
      return "Mumbai";
    }
  });
  const [cachedCities, setCachedCities] = useState<any[]>([]);
  const [shouldFetchCities, setShouldFetchCities] = useState(false);


  const { push } = useRouter();
  // const router = useRouter();
  const dispatch = useAppDispatch();

  const params = useSearchParams();

  const filters: Record<string, any[]> = {}; // Add index signature to allow indexing with a string

  Array.from(params.entries()).forEach(([key, value]) => {
    (filters as any)[key] = value.split(",");
  });

  const filterData = useAppSelector((state) => state.filterData);

  const project_age =filterData?.project_age ? filterData?.project_age : [];
  const sort_by = filterData?.sortBy ? filterData?.sortBy : undefined;

  const {
    
    searchQuery,
    project_names_localities_subRegions,
    region,
    views,
    selectedBudget,
    sub_region,
    locality,
    page,
    pageSize,
    bhk,
    project_new,
    project_uc,
    project_rtm,
    project_type,
    unit_type,
    minBudget,
    maxBudget,
    minArea,
    maxArea,
    project_with,
    city: cityFilter
  } = filters;

  const cityParam = params.get("city");
  useEffect(() => {
    if (!cityParam) return;
    setCity(cityParam);
  }, [cityParam]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const handler = () => {
      try {
        const storedCity = localStorage.getItem("selected_city");
        if (storedCity) {
          setCity(storedCity);
        }
      } catch {
        // ignore read errors
      }
    };
    window.addEventListener("selected_city", handler);
    window.addEventListener("storage", handler);
    return () => {
      window.removeEventListener("selected_city", handler);
      window.removeEventListener("storage", handler);
    };
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      const raw = localStorage.getItem("cities_cache");
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          setCachedCities(parsed);
        }
      }
    } catch {
      // ignore parse errors
    }
  }, []);

  useEffect(() => {
    if (cachedCities.length === 0) {
      setShouldFetchCities(true);
    }
  }, [cachedCities.length]);

  const { data: citiesRes } = useGetCitiesQuery({}, {
    skip: !shouldFetchCities,
  });

  useEffect(() => {
    const data =
      citiesRes && (citiesRes as any)?.data && (citiesRes as any)?.data?.length > 0
        ? (citiesRes as any)?.data
        : [];
    if (data.length > 0) {
      setCachedCities(data);
      setShouldFetchCities(false);
      if (typeof window !== "undefined") {
        localStorage.setItem("cities_cache", JSON.stringify(data));
      }
    }
  }, [citiesRes]);

  const sortedCities = useMemo(() => {
    return cachedCities?.toSorted((a: any, b: any) => {
      return a.label.localeCompare(b.label);
    });
  }, [cachedCities]);

  const pageNo = searchQuery ? 1 : Number(page ? page : 1); //default 1
  const pageSizes = Number(pageSize ? pageSize : 9); //default 9

  // Initialize the arrays
  let searchQueryArray: Element[] = [];
  if (searchQuery) {
    if (page) {
      const pageParam = new URLSearchParams();
      pageParam.delete("page");
    }

    // Check if searchQuery is an object and convert it to an array of its values if it is
    if (typeof searchQuery === "object") {
      searchQueryArray = Object.values(searchQuery);
    } else {
      // Handle other cases accordingly
      // For example, if searchQuery is not an object, you might want to handle it differently
    }
  }
  const budgetMin = minBudget?.[0];
  const budgetMax = maxBudget?.[0];

  const areaMin = minArea?.[0];
  const areaMax = maxArea?.[0];

  useEffect(() => {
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

    setNewP((prevState) =>
      Array.isArray(project_new) ? project_new : prevState
    );
    setUC((prevState) =>
      Array.isArray(project_uc) ? project_uc : prevState
    );
    setRTM((prevState) =>
      Array.isArray(project_rtm) ? project_rtm : prevState
    );
    setBhks((prevState) => (Array.isArray(bhk) ? bhk : prevState));
    setMinBudget((prevState) => (budgetMin ? budgetMin : prevState));
    setMaxBudget((prevState) => (budgetMax ? budgetMax : prevState));
    setProjectTypess((prevState) =>
      Array.isArray(project_type) ? project_type : prevState
    );
    setMinArea(areaMin || "");
    setMaxArea(areaMax || "");
    setProjectWithOption((prevState) => (project_with ? project_with : prevState))
    if (cityFilter && cityFilter.length > 0) {
      setCity(cityFilter[0]);
    }
  }, [
    searchQuery,
    region,
    sub_region,
    locality,
    project_new,
    project_uc,
    project_rtm,
    bhk,
    budgetMin,
    budgetMax,
    project_type,
    areaMin,
    areaMax,
    project_with,
    cityFilter
  ]);

  //dropdown region data
  const { data: regions, isLoading: isRegionLoading } = useGetRegionsQuery({});

  const res = regions as Response;
  const regionsData =
    isRegionLoading
      ? []
      : regions && res?.data && res?.data?.length > 0
        ? res?.data
        : [];

  const sortRegions = useMemo(() => {
    if (!regionsData) return [];
    return [...regionsData].sort((a: any, b: any) => {
      return a.name.localeCompare(b.name);
    });
  }, [regionsData]);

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
  const subRegionsData = useMemo(() => (
    subRegions && subRes?.data && subRes?.data?.length > 0 ? subRes?.data : []
  ), [subRegions, subRes]);

  const sortSubRegions = useMemo(() => subRegionsData?.sort((a: any, b: any) => {
    return a.name.localeCompare(b.name);
  }), [subRegionsData]);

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

  const localitiesData = useMemo(() => (
    localities && localityRes?.data && localityRes?.data?.length > 0
      ? localityRes?.data
      : []
  ), [localities, localityRes]);

  const sortLocalities = useMemo(() => localitiesData?.sort((a: any, b: any) => {
    return a?.general_information?.locality_name.localeCompare(
      b?.general_information?.locality_name
    );
  }), [localitiesData]);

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
      console.log('Old paramsNew',paramsNew);
    if (newFilters) {
      if (newFilters.length === 0) {
        paramsNew.delete(key);
      } else {
        paramsNew.set(key, newFilters.join(","));
      }
      console.log('paramsNew',paramsNew);
      push(`?${paramsNew.toString()}`);
    }
  };

  const handleCityChange = (value: string) => {
    setCity(value);
    dispatch(updateFilterData({ city: [value] }));
    if (typeof window !== "undefined") {
      try {
        localStorage.setItem("selected_city", value);
        window.dispatchEvent(new Event("selected_city"));
      } catch {
        // ignore write errors
      }
    }
  };

  const singleFilter =
    localition.length > 0
      ? localition
      : subRegionName.length > 0
        ? subRegionName
        : regionName;

  // Merge the arrays into one
    const mergedArray: Element[] = [
    ...searchQueryArray,
    ...project_names_localities_subRegions||[],
    // ...locality,
    // ...region,
    // ...sub_region,
  ];


  
  // Filters
    const projectTypes = projectType.map((item: Record<string, any>) => {
      return {
        ...item,
        checked: project_type?.includes(item._id),
      };
    });

    const ucs = underConstruction.map((item: Record<string, any>) => {
      return {
        ...item,
        checked: project_uc?.includes(item._id),
      };
    });

    const rtms = readyToMove.map((item: Record<string, any>) => {
      return {
        ...item,
        checked: project_rtm?.includes(item._id),
      };
    });

    const unit_types = unitType.map((item: Record<string, any>) => {
      return {
        ...item,
        checked: unit_type?.includes(item._id),
      };
    });

    const bedrooms = configurationType.map((item: Record<string, any>) => {
      return {
        ...item,
        checked: bhk?.includes(item._id),
      };
    });
    const projectWithOptions = projectOptions.map((item: Record<string, any>) => {
      return {
        ...item,
        checked: project_with?.includes(item._id),
      };
    });


  const filterDataForCount = {
     page: pageNo,
    pageSize: pageSizes,
    ...(city && { city: [city] }),
    // regions: regions,
    project_names_localities_subRegions:mergedArray,
    views,
    selectedBudget,
    project_age, //Type String Array //["New Launch","Under construction","Ready to Move"]
    under_construction: uc, //Type String Array //Options ["< 1 Year","1 Year","2 Years","3 Years","> 3 Years"]
    ready_to_move: rtm, //Type String Array //Options ["< 1 Year","1 to 3 Years","3 to 5 Years","5 to 10 Years","10 to 20 Years","> 20 Years"]
    project_type: projectTypess, //Type String Array //Options ["650c671ba3021fab1835c038"//Gated Amenities,"650c6732a3021fab1835c045"//Standalone,"65320fb5d47054bedb0a9c28"//Gated No Amenities,"655ca24bce88a45e413f05bc"//Standalone Amenities]
    bhks: bhks, //Type String Array //["1 BHK", "1.5 BHK", "2 BHK", "2.5 BHK", "3 BHK", "3.5 BHK", "4 BHK", "4.5 BHK", "5 BHK", "5+ BHK", "Studio"]
    building_type: unitTypes,
      ...(minBudgets !==null && minBudgets !=="" && { budget_min: minBudgets }),
      ...(maxBudgets !==null && maxBudgets !=="" && { budget_max: maxBudgets }),
      ...(minAreas !==null && minAreas !=="" && { area_min: minAreas }),
      ...(maxAreas !==null && maxAreas !=="" && { area_max: maxAreas }),
    sortBy: sort_by?.toString(),
    ids: [], // for specific project ids
    project_with:projectWithOption,
  };

  console.log('filterDataForCount',filterDataForCount)

  const { data: Projects, isLoading } = useGetProjectsByFiltersCountQuery(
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
  // Update filter data in Redux store whenever relevant state changes
  // console.log('totalResultCount',totalResultCount);
  useEffect(() => {
    dispatch(updateFilterData({
      page: 1,
      pageSize: 9,
      views,
      selectedBudget,
      searchQuery: searchQueries ? searchQueries : undefined,
      locality: localition ? localition : undefined,
      region: regionName ? regionName : undefined,
      sub_region: subRegionName ? subRegionName : undefined,
      project_names_localities_subRegions: mergedArray
        ? mergedArray
        : undefined,
      total_result: totalResultCount,
      project_age: project_age,
      project_names_localities: searchQueries ? searchQueries : undefined,
      project_new: newP.length > 0 ? newP : undefined,
      project_uc: uc.length > 0 ? uc : undefined,
      project_rtm: rtm.length > 0 ? rtm : undefined,
      project_type: projectTypess.length > 0 ? projectTypess : undefined,
      bhk: bhks.length > 0 ? bhks : undefined,
      building_type: unitTypes.length > 0 ? unitTypes : undefined,
       minBudget: minBudgets ? minBudgets.replace(/,/g, "") : undefined,
      maxBudget: maxBudgets ? maxBudgets.replace(/,/g, "") : undefined,
      ...(minAreas !==null && { minArea: minAreas }),
      ...(maxAreas !==null && { maxArea: maxAreas }),
      buttonActive: buttonActive,
      project_with: projectWithOption,
      city: city ? [city] : undefined
    }));
    // console.log('filterData',{
    //   page: 1,
    //   pageSize: 9,
    //   searchQuery: searchQueries ? searchQueries : undefined,
    //   locality: localition ? localition : undefined,
    //   region: regionName ? regionName : undefined,
    //   sub_region: subRegionName ? subRegionName : undefined,
    //   project_names_localities_subRegions: mergedArray
    //     ? mergedArray
    //     : undefined,
    //   total_result: totalResultCount,
    //   project_age: project_age,
    //   project_names_localities: searchQueries ? searchQueries : undefined,
    //   project_new: newP.length > 0 ? newP : undefined,
    //   project_uc: uc.length > 0 ? uc : undefined,
    //   project_rtm: rtm.length > 0 ? rtm : undefined,
    //   project_type: projectTypess.length > 0 ? projectTypess : undefined,
    //   bhk: bhks.length > 0 ? bhks : undefined,
    //   building_type: unitTypes.length > 0 ? unitTypes : undefined,
    //   minBudget: minBudgets ? minBudgets.replace(/,/g, "") : undefined,
    //   maxBudget: maxBudgets ? maxBudgets.replace(/,/g, "") : undefined,
    //   minArea: minAreas ? minAreas : null,
    //   maxArea: maxAreas ? maxAreas : null,
    //   buttonActive: buttonActive,

    // })
  }, [dispatch,buttonActive,totalResultCount,bhks,projectTypess, uc, rtm, project_age, searchQueries, localition, regionName, subRegionName,  unitTypes, newP, minBudgets, maxBudgets, minAreas, maxAreas, projectWithOption, city]);
  const isDesktop = useMediaQuery("(min-width: 768px)");
// console.log('filterData',filterDataForCount)
  return (
    <>
      {/* <div className="">
        <FormSearch
          searchParams={searchParams}
          keywords={projects}
          inputValue={inputValue}
          setInputValue={setInputValue}
          isLoading={loadingData}
          prefixIcon
          onValueChange={(value) => setSearchQueries(value as string[])}
        />
      </div> */}
      <div className=" flex w-full items-center gap-2 overflow-hidden pb-2">
        {/* <div className="flex w-full"> */}
          {/* <ScrollArea className="max-w-xs whitespace-nowrap">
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
          </ScrollArea> */}
        {/* </div> */}
      </div>
      <div className={cn("px-6", className)}>
        {isDesktop && (
          <Card className="p-5">
            <h3 className="mb-4 text-sm font-semibold uppercase">Region</h3>
            <div className="flex flex-wrap gap-4">
            {isDesktop ? (
              <Popover
                open={openRegion}
                onOpenChange={setOpenRegion}
                modal={true}
              >
                <PopoverTrigger asChild>
                  <Button
                    type={"button"}
                    variant="outline"
                    role="combobox"
                    aria-expanded={openRegion}
                    className={`flex h-12 w-full items-center justify-between rounded-full shadow-none hover:rounded-full hover:bg-[#FAFAF9] hover:shadow-md`}
                  >
                    {/* {console.log(
                      "regiondata",
                      regiondata,
                      "region",
                      region,
                      "sort regions",
                      sortRegions
                    )} */}
                    {isRegionLoading
                      ? "Loading.."
                      : region
                        ? sortRegions &&
                          sortRegions?.find(
                            (reg: any) => reg?._id === regiondata
                          )?.name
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
                          sortRegions?.find(
                            (reg: any) => reg?._id === regiondata
                          )?.name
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
            )}
          </div>
        </Card>
)}

        {isDesktop && (
          <Card className="mt-3 p-5">
            <h3 className="mb-4 text-sm font-semibold uppercase">Sub region</h3>
            <div className="flex flex-wrap gap-4">
            {isDesktop ? (
              <Popover
                open={openSubRegion}
                onOpenChange={setOpenSubRegion}
                modal={true}
              >
                <PopoverTrigger asChild>
                  <Button
                    type="button"
                    variant="outline"
                    role="combobox"
                    className={`flex h-12 w-full items-center justify-between rounded-full shadow-none hover:rounded-full hover:bg-[#FAFAF9] hover:shadow-md`}
                  >
                    {subRegion
                      ? sortSubRegions?.find(
                          (reg: any) => reg?._id === subRegion
                        )?.name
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
                      ? sortSubRegions?.find(
                          (reg: any) => reg?._id === subRegion
                        )?.name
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
            )}
          </div>
        </Card>
        )}

        {isDesktop && (
        <Card className="mt-3 p-5">
          <h3 className="mb-4 text-sm font-semibold uppercase">Locality</h3>
          <div className="flex flex-wrap gap-4">
            {isDesktop ? (
              <Popover
                open={openLocality}
                onOpenChange={setOpenLocality}
                modal={true}
              >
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
                            reg?.general_information?.locality_name ===
                            localition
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
                            reg?.general_information?.locality_name ===
                            localition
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
            )}
          </div>
        </Card>
        )}
        {(buttonActive === "Under construction" ||
          buttonActive === "New Launch") && (
          <Card className="mt-4 p-5">
            <h3 className="mb-4 text-sm font-semibold uppercase">
              Possession Timeline
            </h3>
            <FormCheckbox
              options={ucs as unknown as Options[]}
              name="uc"
              checkboxType="checkbox"
              checkboxStyle="button"
              onValueChange={(value) => {
                setUC(value);
              }}
            />
          </Card>
        )}
        {buttonActive === "Ready to Move" && (
          <Card className="mt-4 p-5">
            <h3 className="mb-4 text-sm font-semibold uppercase">
              Project Age
            </h3>
            <FormCheckbox
              options={rtms as unknown as Options[]}
              name="rtm"
              checkboxType="checkbox"
              checkboxStyle="button"
              onValueChange={(value) => {
                setRTM(value);
              }}
            />
          </Card>
        )}
        <Card className="mt-4 p-5">
          <h3 className="mb-4 text-sm font-semibold uppercase">City</h3>
          <Select value={city} onValueChange={handleCityChange}>
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Select city" />
            </SelectTrigger>
            <SelectContent>
              {sortedCities?.map((c: any) => (
                <SelectItem key={c?._id || c?.label} value={c?.label}>
                  {c?.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </Card>
        <Card className="mt-4 p-5">
          <h3 className="mb-4 text-sm font-semibold uppercase">Project type</h3>
          <FormCheckbox
            options={projectTypes as unknown as Options[]}
            name="project_type"
            checkboxType="checkbox"
            checkboxStyle="button"
            onValueChange={(value) => {
              setProjectTypess(value);
            }}
          />
        </Card>
        <Card className="mt-4 p-5">
          <h3 className="mb-4 text-sm font-semibold uppercase">Unit Type</h3>
          <FormCheckbox
            options={unit_types as unknown as Options[]}
            name="unit_type"
            checkboxType="checkbox"
            checkboxStyle="button"
            onValueChange={(value) => {
              setUnitTypes(value);
            }}
          />
        </Card>
        <Card className="mt-4 p-5">
          <h3 className="mb-4 text-sm font-semibold uppercase">BHK</h3>
          <FormCheckbox
            options={bedrooms as unknown as Options[]}
            name="bhk"
            checkboxType="checkbox"
            checkboxStyle="button"
            onValueChange={(value) => {
              setBhks(value);
            }}
          />
        </Card>
        {/* <Card className="mt-4 p-5">
          <h3 className="mb-4 text-sm font-semibold uppercase">Price Range</h3>
           <div className="grid grid-cols-2 gap-4">
            <select
              value={minBudgets}
              onChange={(e) => {
                setMinBudget(e.target.value)

                if((Number(maxBudgets) < Number(e.target.value))||(Number(maxBudgets) === Number(e.target.value))){
                  setMaxBudget('')
                }
                
              }}
              className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
            >
              <option value="">Min Budget</option>
              {SaleMinBudget.map((item) => (
                <option key={item._id} value={item._id} >
                  ₹ {item.name}
                </option>
              ))}
            </select>
            <select
              value={maxBudgets}
              onChange={(e) => {
                // console.log(e.target.value)
                setMaxBudget(e.target.value)
              }}
              className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
            >
              <option value="">Max Budget</option>
              {SaleMaxBudget.map((item) => (
                Number(item._id) > Number(minBudgets) && (
                  <option key={item._id} value={item._id}>
                    ₹ {item.name}
                  </option>
                )
              ))}
            </select>
          </div>
        </Card> */}
        <Card className="mt-4 p-5">
          <h3 className="mb-4 text-sm font-semibold uppercase">
            Area Range (250 - 10000 sqft)
          </h3>
          <div className="grid grid-cols-2 gap-4">
            <select
              value={minAreas}
              onChange={(e) => {
             
                setMinArea(e.target.value)

                if(Number(maxAreas) <= Number(e.target.value)){
                  setMaxArea('')
                }

              }}
              className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
            >
              <option value="">Min.</option>
                {SaleminArea.map((item) => (
                <option key={item._id} value={item._id}>
                  {formatAreas(Number(item.name))}
                </option>
              ))}
            </select>
            <select
              value={maxAreas}
              onChange={(e) => {
                // console.log(e.target.value)
                setMaxArea(e.target.value)
              }}
              className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
            >
              <option value="">Max.</option>
              {SalemaxArea.map((item) => (
                Number(item._id) > Number(minAreas) && (
                  <option key={item._id} value={item._id}>
                    {formatAreas(Number(item.name))}
                  </option>
                )
              ))}
            </select>
          </div>
        </Card>
        <Card className="mt-4 p-5 mb-2">
        <h3 className="mb-4 text-sm font-semibold uppercase">
            Project With Video / VR
          </h3>
          <div>
          {/* <Select onValueChange={(value)=>{
            setProjectWithOption(value)
          }} value={projectWithOption}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Project with..." />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="video">Video</SelectItem>
              <SelectItem value="vr">VR</SelectItem>
            </SelectContent>
          </Select> */}
          <FormCheckbox
              options={projectWithOptions as unknown as Options[]}
              name="project_with"
              checkboxType="checkbox"
              checkboxStyle="button"
              onValueChange={(value) => {
                setProjectWithOption(value);
              }}
            />

          </div>

        </Card>
      </div>
    </>
  );
};

export default ProjectFilters;
