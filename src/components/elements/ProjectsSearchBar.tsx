import React from "react";
import Link from "next/link";
import { ScrollArea, ScrollBar } from "../ui/scroll-area";
import { ReadonlyURLSearchParams, useRouter } from "next/navigation";
import { formatCurrency } from "../sections/home/SearchFilter";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import { FormCheckbox, FormSearch, Options } from "./FormElements";
import {
  configurationType,
  projectType,
  unitType,
  AllProjectsOptions,
  readyToMove,
  underConstruction,
} from "@/data/GetData";
import { Button } from "../ui/button";
import { Icon } from "./Icon";
import { Badge } from "../ui/badge";
import { Input } from "../ui/input";
import { useGetLocalitySearchQuery } from "@/lib/slice/api/projectApiSlice";
import { useGetCitiesQuery } from "@/lib/slice/api/repositoryApiSlice";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { SheetMenu } from "./SheetMenu";
import { FiltertList } from "./FilterList";
import { FiltertListAll } from "./FilterListAll";
import { useAppDispatch, useAppSelector } from "@/lib/hooks";
import { makeUrl } from "@/features/filter/components/FilterForm";
import SheetFilter from "./SheetFilter";
import { Separator } from "../ui/separator";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
} from "@/components/ui/command";
import {
  useGetLocalityBySubRegionMutation,
  useGetRegionsQuery,
  useGetSubRegionsByRegionMutation,
  useGetSubRegionsQuery,
} from "@/lib/slice/api/regionApiSlice";
import Localities from "../sections/locality/Localities";
import { FormControl } from "../ui/form";
import { ProjectsSearchTabs } from "@/constants/ProjectsSearchBar";
import Projects from "@/features/filter/components/Projects";
import { FiltertListProjects } from "./FilterListProjects";
import ProjectFilters from "@/features/filter/components/ProjectFilters";
import SheetProjectFilter from "./SheetProjectFilter";
import { FilterModal2 } from "../modal/FilterModal2";
import ProjectFilterButtons from "./ProjectFilterButtons";
import ProjectSelectFilterModal from "../modal/ProjectSelectFilterModal";
import { updateFilterData } from "@/lib/slice/filterFormSlice";
import LocalityProjectFilter from "@/features/filter/LocalityProjectFilter";
import ViewsFilter from "@/features/filter/ViewsFilter";
import { toast } from "sonner";
import { Filter } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
} from "../ui/dropdown-menu";
import { DropdownMenuTrigger } from "@radix-ui/react-dropdown-menu";

export const getModalUrl = (params?: any, buttonActive?: string) => {
  if (buttonActive) {
    return `?modal=projectFilter&${params.toString()}`;
  } else {
    return `${params.toString()}`;
  }
  // switch (buttonActive) {
  //   case "all":
  //     return `?modal=saleFilter&${params.toString()}`;
  //   case "ready-to-move":
  //     return `?modal=rentFilter&${params.toString()}`;
  //   case "under-construction":
  //     return `?modal=buildingFilter&${params.toString()}`;
  //   case "newly-launched":
  //     return `?modal=localityFilter&${params.toString()}`;
  //   default:
  //     return `${params.toString()}`;
  // }
};

interface Response {
  data?: any;
}

interface SearchBarProps {
  buttonActive?: string;
  searchParams?: ReadonlyURLSearchParams;
}

type SearchBarTab = {
  name: string;
  mobileName: string;
  key: string;
  link: string;
  param: string;
};

const ProjectsSearchBar = ({ buttonActive, searchParams }: SearchBarProps) => {
  // console.log(`searchParams ${searchParams?.get("region")}`);
  const filterOptions = {
    Status: {
      showsearch: false,
      tabs: [],
      options: [
        { label: "All project", value: "All" },
        { label: "Ready to Move", value: "Ready To Move" },
        { label: "Under Construction", value: "Under Construction" },
        { label: "Newly Launched", value: "New Launch" },
        // { label: "Partly Ready", value: "Partly Ready" },
      ],
      content: undefined,
    },
    Budget: {
      showsearch: false,
      tabs: [],
      options: [
        { label: "Above 25 Cr.", value: "Above 25 Cr" },
        { label: "10 to 25 Cr.", value: "10 to 25 Cr" },
        { label: "5 to 10 Cr.", value: "5 to 10 Cr" },
        { label: "3 to 5 Cr.", value: "3 to 5 Cr" },
        { label: "1 to 3 Cr.", value: "1 to 3 Cr" },
        { label: "Up to 1 Cr.", value: "Up to 1 Cr" },
      ],
      content: undefined,
    },

    Locality: {
      showsearch: false,
      content: undefined,
      tabs: [
        "Western Suburbs",
        "Eastern Suburbs",
        "South Mumbai",
        "Harbour Suburbs",
        "Thane",
        "Navi Mumbai",
      ],
      options: [
        { label: "Anderi", value: "anderi" },
        { label: "Andheri", value: "andheri" },
        { label: "Andheri East", value: "andheri-east" },
        { label: "Andheri West", value: "andheri-west" },
        { label: "Bandra", value: "bandra" },
        { label: "Bandra East", value: "bandra-east" },
        { label: "Bandra West", value: "bandra-west" },
        { label: "Borivali", value: "borivali" },
        { label: "Dahisar", value: "dahisar" },
      ],
    },

    Views: {
      showsearch: false,
      content: undefined,
      tabs: [
        "SCENIC VIEWS",
        "PREMINUM VIEWS",
        "URBAN & CITY VIEWS",
        "AMENITIES",
      ],
      options: [
        {
          label: "Park",
          value: "park",
          icon: "/assets/icons/ProjectLocality.png",
        },
        {
          label: "Lake",
          value: "lake",
          icon: "/assets/icons/ProjectLocality.png",
        },
        {
          label: "City",
          value: "city",
          icon: "/assets/icons/ProjectLocality.png",
        },
        {
          label: "Skyline",
          value: "skyline",
          icon: "/assets/icons/ProjectLocality.png",
        },
      ],
      // content: undefined,
    },
    // Add more filters here
  };
  const [open, setOpen] = React.useState(false);
  //  const [activeFilter, setActiveFilter] = React.useState<null | string>(null);

  //  const handleFilterClick = (label: string) => {
  //    setActiveFilter(label);
  //    setOpen(true);
  //  };

  type FilterKey = keyof typeof filterOptions; // "Budget" | "Views"
  const [activeFilter, setActiveFilter] = React.useState<FilterKey | "">("");

  const modalData = activeFilter ? filterOptions[activeFilter] : null;
  const [openCity, setOpenCity] = React.useState(false);
  const [openRegion, setOpenRegion] = React.useState(false);
  const [regiondata, setRegionData] = React.useState(
    searchParams?.get("region") || ""
  );
  const [openSubRegion, setOpenSubRegion] = React.useState(false);
  const [subRegion, setSubRegion] = React.useState(
    searchParams?.get("sub_region") || ""
  );
  // const [subRegions, setSubRegions] = React.useState([]);
  const [openLocality, setOpenLocality] = React.useState(false);
  const [localition, setLocalition] = React.useState(
    searchParams?.get("locality") || ""
  );
  const [filterKey, setFilterKey] = React.useState("");
  const [localities, setLocalities] = React.useState([]);
  const { push } = useRouter();
  const router = useRouter();

  const [city, setCity] = React.useState(searchParams?.get("city") || "Mumbai");
  const [cityQuery, setCityQuery] = React.useState("");
  const [cachedCities, setCachedCities] = React.useState<any[]>([]);
  const [shouldFetchCities, setShouldFetchCities] = React.useState(false);

  const refMinBudget = React.useRef<HTMLInputElement>(null);
  const refMaxBudget = React.useRef<HTMLInputElement>(null);

  const params = new URLSearchParams(searchParams?.toString());
  // console.log()
  let filters: Record<string, any[]> = {};

  Array.from(params.entries()).forEach(([key, value]) => {
    filters[key] = value.split(",");
  });

  const {
    searchQuery,
    bhk,
    project_uc,
    project_rtm,
    minBudget,
    maxBudget,
    project_type,
    project_age,
    selectedBudget,
    project_names_localities_subRegions,
    views,
    subRegions,
    building_type,
    minArea,
    maxArea,
    region,
    sub_region,
    locality,
    sortBy,
    project_with,
  } = filters;
  const cityFilter = filters.city;
  // console.log("filters age", project_age);
  const budgetMin = minBudget?.[0];
  const budgetMax = maxBudget?.[0];

  const areaMin = minArea?.[0];
  const areaMax = maxArea?.[0];

  const { replace } = useRouter();

  // Search Query
  const [inputValue, setInputValue] = React.useState("");
  const cityQueryParam = city ? `?city=${encodeURIComponent(city)}` : "";
  const {
    data: getProjects,
    isFetching: fetchingData,
    isLoading: loadingData,
  } = useGetLocalitySearchQuery(`${inputValue}/developer${cityQueryParam}`);
  const projects = getProjects !== undefined ? getProjects.result : "";

  React.useEffect(() => {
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

  React.useEffect(() => {
    if (typeof window === "undefined") return;
    if (searchParams?.get("city")) return;
    try {
      const storedCity = localStorage.getItem("selected_city");
      if (storedCity) {
        setCity(storedCity);
      }
    } catch {
      // ignore read errors
    }
  }, [searchParams]);

  const { data: citiesRes, isLoading: isCitiesLoading } = useGetCitiesQuery(
    {},
    { skip: !shouldFetchCities }
  );

  React.useEffect(() => {
    const cityRes = citiesRes as Response;
    const data =
      citiesRes && cityRes?.data && cityRes?.data?.length > 0
        ? cityRes?.data
        : [];
    if (data.length > 0) {
      setCachedCities(data);
      setShouldFetchCities(false);
      if (typeof window !== "undefined") {
        localStorage.setItem("cities_cache", JSON.stringify(data));
      }
    }
  }, [citiesRes]);

  const filteredCities = React.useMemo(() => {
    if (!cityQuery) return cachedCities;
    const q = cityQuery.toLowerCase();
    return cachedCities.filter((c: any) =>
      String(c?.label ?? "").toLowerCase().includes(q)
    );
  }, [cachedCities, cityQuery]);

  const sortCities = filteredCities?.toSorted((a: any, b: any) => {
    return a.label.localeCompare(b.label);
  });

  const projectTypes = projectType.map((item: Record<string, any>) => {
    return {
      ...item,
      checked: project_type?.includes(item._id),
    };
  });

  const sorts = AllProjectsOptions.map((item: Record<string, any>) => {
    return {
      ...item,
      checked: sortBy?.includes(item._id),
    };
  });

  const unitTypes = unitType.map((item: Record<string, any>) => {
    return {
      ...item,
      checked: building_type?.includes(item._id),
    };
  });

  const bkhs = configurationType.map((item: Record<string, any>) => {
    return {
      ...item,
      checked: bhk?.includes(item._id),
    };
  });

  const rtms = readyToMove.map((item: Record<string, any>) => {
    return {
      ...item,
      checked: project_rtm?.includes(item._id),
    };
  });

  const ucs = underConstruction.map((item: Record<string, any>) => {
    return {
      ...item,
      checked: project_uc?.includes(item._id),
    };
  });

  const area =
    areaMin && areaMax
      ? `${areaMin}-${areaMax} sqft.`
      : areaMin
        ? `Greater than ${areaMin} sqft.`
        : areaMax
          ? `Upto ${areaMax} sqft.`
          : undefined;

  const formattedbudget =
    budgetMin && budgetMax
      ? `${formatCurrency(budgetMin)}-${formatCurrency(budgetMax)}`
      : budgetMin
        ? `Greater than ${formatCurrency(budgetMin)}`
        : budgetMax
          ? `Upto ${formatCurrency(budgetMax)}`
          : undefined;

  //dropdown region data
  const { data: regions, isLoading: isRegionLoading } = useGetRegionsQuery({});

  const res = regions as Response;

  const regionsData = isRegionLoading
    ? []
    : regions && res?.data && res?.data?.length > 0
      ? res?.data
      : [];

  // const sortRegions = regionsData?.toSorted((a: any, b: any) => {
  //   return a.name.localeCompare(b.name);
  // });
  // console.log('sortRegions',sortRegions);
  // React.useEffect(()=>{
  //   if(isRegionLoading){
  //     return;
  //   }
  //   setRegionData();
  // },[isRegionLoading]);
  const [getSubRegions] = useGetSubRegionsByRegionMutation();
  // Function to fetch listing data based on project ID
  // const fetchSubRegionData = React.useCallback(
  //   async (regionId: any) => {
  //     const dataFilter = {
  //       regions: [regionId],
  //     };
  //     const data: any = await getSubRegions(dataFilter);
  //     setSubRegions(data);
  //   },
  //   [getSubRegions]
  // );

  // React.useEffect(() => {
  //   ////console.log(`regiondata ${regiondata}`)
  //   fetchSubRegionData(regiondata);
  // }, [regiondata, fetchSubRegionData]);

  const subRes = subRegions as Response;

  const subRegionsData =
    subRegions && subRes?.data && subRes?.data?.length > 0 ? subRes?.data : [];

  // const sortSubRegions = subRegionsData?.toSorted((a: any, b: any) => {
  //   return a.name.localeCompare(b.name);
  // });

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

  //console.log('sortLocalities',localitiesData);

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

  React.useEffect(() => {
    if (params.has("searchQuery")) {
      if (params.has("page")) {
        params.delete("page");
      }
    }
  }, []);

  React.useEffect(() => {
    if (typeof window === "undefined") return;
    const urlCity = searchParams?.get("city");
    if (!urlCity) return;
    try {
      localStorage.setItem("selected_city", urlCity);
    } catch {
      // ignore write errors
    }
    const nextParams = new URLSearchParams(searchParams?.toString());
    nextParams.delete("city");
    replace(`?${nextParams.toString()}`);
  }, [replace, searchParams]);

  // Keep city in local storage; avoid auto-adding it back into the URL.

  const handleRemoveFilter = (id: string, key: string) => {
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

  const cityChange = (value: string) => {
    setCity(value);
    if (typeof window !== "undefined") {
      try {
        localStorage.setItem("selected_city", value);
        window.dispatchEvent(new Event("selected_city"));
      } catch {
        // ignore write errors
      }
    }
  };

  const isDesktop = useMediaQuery("(min-width: 992px)");
  const [openModelFilter, setOpenModelFilter] = React.useState(false);

  const handleFilter = (key: string, value: string[] | number[] | string) => {
    if (key === "searchQuery") {
      params.delete("page");
    }
    if (Array.isArray(value) && !value.length) {
      params.delete(key);
    } else {
      if (Array.isArray(value) && value.length > 0) {
        params.set(key, value.join(","));
        //console.log('filterparams',params?.toString());
      } else {
        params.set(key, value.toString());
      }
    }
    push(`?${params.toString()}`);
  };

  const filterData = useAppSelector((state) => state.filterData);

  let FilterDataURL = {
    locality: filterData?.locality,
    region: filterData?.region,
    project_new: filterData?.project_new,
    project_uc: filterData?.project_uc,
    project_rtm: filterData?.project_rtm,
    sub_region: filterData?.sub_region,
    views: filterData?.views,
    // project_names_localities_subRegions:
    //   filterData?.project_names_localities_subRegions,
    subRegions: filterData?.subRegions,
    searchQuery: filterData?.searchQuery,
    availability: filterData?.availability,
    project_type: filterData?.project_type,
    project_age: filterData?.project_age,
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
  };

  const handleButtonClick = () => {
    const searchParams = new URLSearchParams();
    console.log(FilterDataURL);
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
  };

  // const
  // const dispatch=useAppDispatch();

  const handleModalFilter = (filterkey: string, value: any) => {
    console.log("filterUrl", FilterDataURL);
    if (open) {
      setOpen(false);
    }
    if (activeFilter) {
      // setModalData

      const searchParams = new URLSearchParams();
      // console.log('filterData',FilterDataURL);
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
    } else {
      console.warn("activeFilter is null, cannot create payload.");
    }
  };

  const tabs = ProjectsSearchTabs &&
    [...Object.values(ProjectsSearchTabs)].length > 0 && [
      ...Object.values(ProjectsSearchTabs),
    ];

  //console.log('filterData',filterData);
  //console.log('filterDataURL',FilterDataURL);
  //console.log('searchParams',searchParams?.toString());
  //console.log('params',params?.toString());
  // console.log('searchQuery',searchQuery);

  const handleFilterClick = (value: any) => {
    console.log("Clicked Filter:", value);
    setActiveFilter(value);
    if (value == "Landmark") {
      toast.warning("Coming soon");
      return;
    }
    let filterKey =
      value == "Status"
        ? "project_age"
        : value == "Locality"
          ? "subRegions"
          : value === "Views"
            ? "views"
            : value === "Budget"
              ? "selectedBudget"
              : value;

    // router.push(`[${value}]`)
    setFilterKey(filterKey!);
    setOpen(true);
    // open modal logic etc.
  };

  // console.log('activeFilter',filterData);

  return (
    <>
      {/* Search bar */}
      {/* {isDesktop && ( */}
      <div className="mb-4 hidden sm:block">
        <div className="flex flex-wrap items-center justify-between">
          <h3 className="text-xl font-semibold text-[#6D6D6D]">
            Select to explore
          </h3>
          <ProjectFilterButtons onFilterClick={handleFilterClick} />
          {modalData && open && (
            <ProjectSelectFilterModal
              open={open}
              onOpenChange={setOpen}
              title={activeFilter!}
              tabs={modalData.tabs}
              options={modalData.options}
              // customBody={modalData.content}
              showSearch={modalData.showsearch}
              handleClick={handleModalFilter}
              filterkey={filterKey}
              defaultAllSelected={buttonActive === ProjectsSearchTabs.all.param}
            />
          )}
        </div>
      </div>
      {/* )} */}
      {/* {!isDesktop && ( */}
      <div className="block sm:hidden">
        <ProjectFilterButtons onFilterClick={handleFilterClick} />
        {!isDesktop && modalData && open && (
          <ProjectSelectFilterModal
            open={open}
            onOpenChange={setOpen}
            title={activeFilter!}
            filterkey={filterKey}
            handleClick={handleModalFilter}
            defaultAllSelected={buttonActive === ProjectsSearchTabs.all.param}
            // customBody={modalData.content}
            tabs={modalData.tabs}
            options={modalData.options}
            showSearch={modalData.showsearch}
          />
        )}

        {/* <div className="mb-4 grid grid-cols-4 rounded-full border p-1 shadow-md">
            {tabs &&
              tabs.map((tab: SearchBarTab, index: number) => (
                <Button
                  key={index}
                  variant={"ghost"}
                  asChild
                  className={`${
                    buttonActive === tab.param
                      ? "cursor-no-drop hover:bg-[#000000] hover:text-[#fff] hover:shadow-md"
                      : "hover:bg-[#FAFAF9] hover:text-[#000] hover:shadow-md"
                  } rounded-full`}
                >
                  <Link
                    href={tab.link}
                    className={`${
                      buttonActive === tab.param
                        ? "bg-[#000000] text-[#fff] hover:shadow-md"
                        : "text-muted-foreground"
                    } px-2 text-xs`}
                  >
                    {tab.mobileName}
                  </Link>
                </Button>
              ))}
          </div> */}
      </div>
      {/* )} */}

      {/* Filters */}
      {/* {isDesktop && ( */}
      <>
        <div className="hidden w-full items-center gap-[0.2rem] sm:flex">
          <div className="flex w-[90%] flex-1 items-center gap-[0.2rem] rounded-full border border-[#EAEAEA] p-1 shadow-md">
            <Popover
              open={openCity}
              onOpenChange={(nextOpen) => {
                setOpenCity(nextOpen);
                if (nextOpen && cachedCities.length === 0) {
                  setShouldFetchCities(true);
                }
              }}
            >
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  className="flex h-12 w-60 items-center justify-between rounded-none border-none border-[#EAEAEA] text-xs shadow-none hover:bg-transparent bg-transparent"
                >
                  <span className="truncate">{city || "Select"}</span>
                  <Icon
                    name="LuChevronsUpDown"
                    className="ml-2 h-4 w-4 shrink-0 opacity-50"
                  />
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-60 p-0" align="start">
                <Command>
                  <CommandInput
                    placeholder="Search city..."
                    onValueChange={(value) => setCityQuery(value)}
                  />
                  <CommandEmpty>No city found.</CommandEmpty>
                  <CommandGroup>
                    <ScrollArea className="h-36">
                      {sortCities?.map((c: any) => (
                        <CommandItem
                          key={c?._id}
                          value={c?.label}
                          onSelect={(currentValue) => {
                            cityChange(currentValue);
                            setOpenCity(false);
                          }}
                        >
                          <Icon
                            name="LuCheck"
                            className={cn(
                              "mr-2 h-4 w-4",
                              city === c?.label ? "opacity-100" : "opacity-0"
                            )}
                          />
                          {c?.label}
                        </CommandItem>
                      ))}
                    </ScrollArea>
                  </CommandGroup>
                </Command>
              </PopoverContent>
            </Popover>
            <Separator orientation="vertical" className="h-12" />
            <FormSearch
              searchParams={searchParams}
              keywords={projects}
              inputValue={inputValue}
              setInputValue={setInputValue}
              isLoading={loadingData}
              developer={true}
              onValueChange={(value) => {
                handleFilter("searchQuery", value as string[]);
              }}
              className="border-r border-none border-[#EAEAEA] shadow-none outline-none focus-within:outline-none focus-visible:ring-0"
            />
            {/* <Separator orientation="vertical" className="h-12" /> */}
            <>
              {/* <Popover open={openRegion} onOpenChange={setOpenRegion}>
                  <PopoverTrigger asChild>
                    <Button
                      type={"button"}
                      variant="outline"
                      role="combobox"
                      aria-expanded={openRegion}
                      className={`flex h-12 w-[40rem] items-center justify-between rounded-none border-none shadow-none hover:rounded-full hover:bg-[#FAFAF9] hover:shadow-md`}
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
                              setRegionData("");
                              handleRemoveFilter(region?.[0], "region");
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
                  <PopoverContent className="w-[245px] p-0">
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
                                  handleFilter("region", reg?.name);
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
                </Popover> */}
              {/* <Separator orientation="vertical" className="h-12" /> */}

              {/* <Popover open={openSubRegion} onOpenChange={setOpenSubRegion}>
                  <PopoverTrigger asChild>
                    <Button
                      type="button"
                      variant="outline"
                      role="combobox"
                      className={`flex h-12 w-[40rem] items-center justify-between rounded-none border-none shadow-none hover:rounded-full hover:bg-[#FAFAF9] hover:shadow-md`}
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
                              setSubRegion("");
                              handleRemoveFilter(sub_region[0], "sub_region");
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
                  <PopoverContent className="w-[245px] p-0">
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
                                  handleFilter("sub_region", reg?.name);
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
                </Popover> */}
              {/* <Separator orientation="vertical" className="h-12" /> */}
              {/* <Popover open={openLocality} onOpenChange={setOpenLocality}>
                  <PopoverTrigger asChild>
                    <Button
                      type="button"
                      variant="outline"
                      role="combobox"
                      className={`flex h-12 w-[40rem] items-center justify-between rounded-none border-none shadow-none hover:rounded-full hover:bg-[#FAFAF9] hover:shadow-md`}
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
                              setLocalition("");
                              handleRemoveFilter(locality[0], "locality");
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
                  <PopoverContent className="w-[245px] p-0">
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
                                  setLocalition(
                                    reg?.general_information?.locality_name
                                  );
                                  handleFilter(
                                    "locality",
                                    reg?.general_information?.locality_name
                                  );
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
                </Popover> */}
            </>
            <div>
              <Button
                type="submit"
                variant={"default"}
                className="flex h-12 w-[59px] rounded-full"
              >
                <Icon name="LuSearch" className="h-4 w-4 stroke-[#fff]" />
              </Button>
            </div>
          </div>
          {/* <div className="flex">
              <Button
                variant="outline"
                className="flex h-12 w-[59px] rounded-full px-4"
                asChild
              >
                <Link
                  href={`${getModalUrl(params, buttonActive)}`}
                  className="flex items-center gap-x-2 text-sm"
                >
                  <Icon
                    name="FaSlidersH"
                    className="h-4 w-4 stroke-[#000000]"
                  />
                </Link>
              </Button>
            </div> */}
          <div className="flex">
            <Button
              variant="outline"
              type="button"
              className="flex h-12 w-[59px] rounded-full px-4"
              onClick={() => {
                setOpenModelFilter(!openModelFilter);
              }}
              // asChild
            >
              {/* <Link
                    href={`${getModalUrl(params, buttonActive)}`}
                    className="flex items-center gap-x-2 text-sm"
                  > */}
              <Icon name="FaSlidersH" className="h-4 w-4 stroke-[#000000]" />
              {/* <span className="text-sm text-muted-foreground">
                  More Filters
                </span> */}
              {/* </Link> */}
            </Button>
            {openModelFilter && (
              <FilterModal2
                isModelOpen={openModelFilter}
                setOpenModelFilter={setOpenModelFilter}
                modelName={"projectFilter"}
              />
            )}
          </div>
        </div>
      </>
      {/* )} */}

      {/* Mobile layout */}
      {/* {!isDesktop && ( */}
      <div className="flex justify-between gap-2 sm:hidden">
        {/* <div className="flex-1"> */}
        <div className="flex w-full items-center rounded-md border border-input focus-within:outline-none focus-within:ring-1 focus-within:ring-ring">
          {/* <Button
                  type="button"
                  variant={"ghost"}
                  className="hover:bg-transparent hover:text-secondary-foreground focus:outline-none focus:ring-0 focus:ring-ring disabled:pointer-events-none disabled:opacity-50"
                >
                  <Icon name="LuSearch" />
                </Button> */}

          <FormSearch
            searchParams={searchParams}
            prefixIcon={true}
            keywords={projects}
            inputValue={inputValue}
            setInputValue={setInputValue}
            isLoading={loadingData}
            developer={true}
            onValueChange={(value) => {
              handleFilter("searchQuery", value as string[]);
            }}
            className="border-r border-none border-[#EAEAEA] shadow-none outline-none focus-within:outline-none focus-visible:ring-0"
          />
        </div>
        {/* <SheetProjectFilter
            content={() => (
              <>
                <FiltertListProjects active={buttonActive} />
              </>
            )}
          >
            <div className="flex-1">
              <div className="flex items-center rounded-md border border-input focus-within:outline-none focus-within:ring-1 focus-within:ring-ring">
                <Button
                  type="button"
                  variant={"ghost"}
                  className="hover:bg-transparent hover:text-secondary-foreground focus:outline-none focus:ring-0 focus:ring-ring disabled:pointer-events-none disabled:opacity-50"
                >
                  <Icon name="LuSearch" />
                </Button>
                
              </div>
            </div>
          </SheetProjectFilter> */}
        <SheetProjectFilter
          content={() => (
            <>
              {/* <ProjectFilters
                  className="mb-20 px-0"
                  buttonActive={buttonActive}
                /> */}
              <FiltertListProjects active={buttonActive} />
            </>
          )}
        >
          <Button
            variant="outline"
            className="flex h-10 rounded-md px-3"
            // asChild
          >
            <div className="flex items-center gap-x-2 text-sm">
              <Icon name="FaSlidersH" className="h-4 w-4 stroke-[#000000]" />
            </div>
          </Button>
        </SheetProjectFilter>

        <div>
          <DropdownMenu
          // value={String(sortBy)}
          // onValueChange={(value) => handleFilter("sortBy", value as string)}
          >
            <DropdownMenuTrigger className="w-fit">
              <Button variant="outline" size={"icon"} className="h-10 px-3">
                <Filter />
              </Button>

              {/* <SelectValue placeholder={is ? 'Sort By' : AllProjectsOptions[0].name} /> */}
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              {/* <SelectGroup> */}
              {AllProjectsOptions.map((item, index: number) => {
                return (
                  <DropdownMenuItem
                    key={index}
                    onClick={() => handleFilter("sortBy", item._id)}
                  >
                    {item.name}
                  </DropdownMenuItem>
                );
              })}
              {/* </SelectGroup> */}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
      {/* )} */}

      {/* Active search */}
      <div className="mt-3 flex w-full items-center gap-2 overflow-hidden pb-2">
        <span className="w-[26%] text-xs font-medium lg:w-[7%]">
          Active Search:
        </span>
        <div className="flex w-[74%] lg:w-[93%]">
          <ScrollArea className="w-full whitespace-nowrap">
            {/* {sorts.map((item: any) => (
              <React.Fragment key={item._id}>
                {item.checked && (
                  <FilterBadge
                    label="sortBy"
                    key={item._id}
                    handleRemoveFilter={() =>
                      handleRemoveFilter(item._id, "sortBy")
                    }
                    {...item}
                  />
                )}
              </React.Fragment>
            ))} */}
            {searchQuery &&
              searchQuery?.length > 0 &&
              searchQuery.map((item: string, index: number) => {
                console.log("searchQuery in", searchQuery);
                return (
                  <FilterBadge
                    key={index}
                    name={item}
                    _id={item}
                    handleRemoveFilter={() =>
                      handleRemoveFilter(item, "searchQuery")
                    }
                    filterKey={"searchQuery"}
                  />
                );
              })}
            {subRegions &&
              subRegions?.length > 0 &&
              subRegions.map((item: string, index: number) => (
                <FilterBadge
                  key={index}
                  name={item}
                  _id={item}
                  handleRemoveFilter={() =>
                    handleRemoveFilter(item, "subRegions")
                  }
                  filterKey={"subRegions"}
                />
              ))}

            {/* } */}
            {project_age &&
              project_age?.length > 0 &&
              project_age.map((item: string, index: number) => (
                <FilterBadge
                  key={index}
                  name={item}
                  _id={item}
                  handleRemoveFilter={() =>
                    handleRemoveFilter(item, "project_age")
                  }
                  filterKey={"project_age"}
                />
              ))}
            {project_names_localities_subRegions &&
              project_names_localities_subRegions?.length > 0 &&
              project_names_localities_subRegions.map(
                (item: string, index: number) => (
                  <FilterBadge
                    key={index}
                    name={item}
                    _id={item}
                    handleRemoveFilter={() =>
                      handleRemoveFilter(
                        item,
                        "project_names_localities_subRegions"
                      )
                    }
                    filterKey={"project_names_localities_subRegions"}
                  />
                )
              )}
            {selectedBudget &&
              selectedBudget?.length > 0 &&
              selectedBudget.map((item: string, index: number) => (
                <FilterBadge
                  key={index}
                  name={item}
                  _id={item}
                  handleRemoveFilter={() =>
                    handleRemoveFilter(item, "selectedBudget")
                  }
                  filterKey={"selectedBudget"}
                />
              ))}
            {views &&
              views?.length > 0 &&
              views.map((item: string, index: number) => (
                <FilterBadge
                  key={index}
                  name={item}
                  _id={item}
                  handleRemoveFilter={() => handleRemoveFilter(item, "views")}
                  filterKey={"views"}
                />
              ))}
            {cityFilter &&
              cityFilter?.length > 0 &&
              cityFilter.map((item: string, index: number) => (
                <FilterBadge
                  key={`city-${index}`}
                  name={item}
                  _id={item}
                  handleRemoveFilter={() => handleRemoveFilter(item, "city")}
                  filterKey={"city"}
                />
              ))}
            {project_with &&
              project_with.length > 0 &&
              project_with.map((item: string, index: number) => {
                console.log("projectWith", item);
                return (
                  <FilterBadge
                    key={index}
                    name={item}
                    _id={item}
                    handleRemoveFilter={() =>
                      handleRemoveFilter(item, "project_with")
                    }
                    filterKey={"projectWith"}
                  />
                );
              })}
            {/* <div className="lg:hidden flex"> */}

            {!isDesktop &&
              sortBy &&
              sortBy?.length > 0 &&
              sortBy.map((item: string, index: number) => (
                <FilterBadge
                  key={index}
                  name={item}
                  _id={item}
                  handleRemoveFilter={() => handleRemoveFilter(item, "sortBy")}
                  filterKey={"sortBy"}
                />
              ))}
            {/* </div> */}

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
            {ucs.map((item: any) => (
              <React.Fragment key={item._id}>
                {item.checked && (
                  <FilterBadge
                    key={item._id}
                    handleRemoveFilter={() =>
                      handleRemoveFilter(item._id, "project_uc")
                    }
                    {...item}
                  />
                )}
              </React.Fragment>
            ))}
            {rtms.map((item: any) => (
              <React.Fragment key={item._id}>
                {item.checked && (
                  <FilterBadge
                    key={item._id}
                    handleRemoveFilter={() =>
                      handleRemoveFilter(item._id, "project_rtm")
                    }
                    {...item}
                  />
                )}
              </React.Fragment>
            ))}
            {formattedbudget && (
              <FilterBadge
                key={"budget"}
                handleRemoveFilter={() => {
                  if (budgetMin && budgetMax) {
                    handleRemoveFilter(budgetMin, "minBudget");
                    handleRemoveFilter(budgetMax, "maxBudget");
                  } else if (budgetMin) {
                    handleRemoveFilter(budgetMin, "minBudget");
                  } else if (budgetMax) {
                    handleRemoveFilter(budgetMax, "maxBudget");
                  }
                }}
                _id={"budget"}
                name={formattedbudget}
                filterKey={"budget"}
              />
            )}
            {projectTypes.map((item: any) => (
              <React.Fragment key={item._id}>
                {item.checked && (
                  <FilterBadge
                    key={item._id}
                    handleRemoveFilter={() =>
                      handleRemoveFilter(item._id, "project_type")
                    }
                    {...item}
                  />
                )}
              </React.Fragment>
            ))}
            {/* {projectAge.map((item: any) => (
              <React.Fragment key={item._id}>
                {item.checked && (
                  <FilterBadge
                    key={item._id}
                    handleRemoveFilter={() =>
                      handleRemoveFilter(item._id, "project_age")
                    }
                    {...item}
                  />
                )}
              </React.Fragment>
            ))} */}
            {unitTypes.map((item: any) => (
              <React.Fragment key={item._id}>
                {item.checked && (
                  <FilterBadge
                    key={item._id}
                    handleRemoveFilter={() =>
                      handleRemoveFilter(item._id, "building_type")
                    }
                    {...item}
                  />
                )}
              </React.Fragment>
            ))}
            {bkhs.map((item: any) => (
              <React.Fragment key={item._id}>
                {item.checked && (
                  <FilterBadge
                    key={item._id}
                    handleRemoveFilter={() =>
                      handleRemoveFilter(item._id, "bhk")
                    }
                    {...item}
                  />
                )}
              </React.Fragment>
            ))}
            {area && (
              <FilterBadge
                label="Area"
                key={"area"}
                handleRemoveFilter={() => {
                  if (areaMin && areaMax) {
                    handleRemoveFilter(areaMin, "minArea");
                    handleRemoveFilter(areaMax, "maxArea");
                  } else if (areaMin) {
                    handleRemoveFilter(areaMin, "minArea");
                  } else if (areaMax) {
                    handleRemoveFilter(areaMax, "maxArea");
                  }
                }}
                _id={"area"}
                name={area}
                filterKey={"area"}
              />
            )}
            <ScrollBar orientation="horizontal" className="hidden" />
          </ScrollArea>
        </div>
      </div>
    </>
  );
};

export default ProjectsSearchBar;

interface FilterBadgeProps {
  label?: string;
  name: string;
  _id: string;
  handleRemoveFilter: (id: string, key: string) => void;
  filterKey: string;
}

export const FilterBadge = ({
  label,
  name,
  _id,
  handleRemoveFilter,
  filterKey,
}: FilterBadgeProps) => {
  const transformStatusLabel = (value?: string) => {
    if (filterKey === "project_age" && value === "New Launch") {
      return "Newly Launched";
    }
    return value;
  };

  const displayLabel = transformStatusLabel(label);
  const displayName = transformStatusLabel(name);

  return (
    <Badge
      variant="outline"
      className={`cursor-pointer rounded-full ${filterKey === "projectWith" && "uppercase"}`}
    >
      {`${displayLabel ? displayLabel : ``} ${displayName}`}
      <span
        role="button"
        onClick={() => handleRemoveFilter(_id, filterKey)}
        className="ml-2"
      >
        <Icon name="LuX" />
      </span>
    </Badge>
  );
};
