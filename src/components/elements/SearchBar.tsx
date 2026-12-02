import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ScrollArea, ScrollBar } from "../ui/scroll-area";
import { ReadonlyURLSearchParams, usePathname, useRouter } from "next/navigation";
import { formatCurrency } from "../sections/home/SearchFilter";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import { FormCheckbox, FormSearch, Options } from "./FormElements";
import {
  AgeOfBuildingData,
  BalconiesData,
  BathroomData,
  BuildingTypeData,
  ListingWithData,
  MainDoorExitdirectionData,
  ParkingData,
  PreferedApartmentData,
  PropertyTypeData,
  RentData,
  RentMaxBudget,
  RentMinBudget,
  SaleMaxBudget,
  SaleMinBudget,
  SaleData,
  TimeOnRezideData,
  bhkData,
  floorRangeData,
  furnishingData,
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
import { useAppSelector } from "@/lib/hooks";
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
import { FilterModal2 } from "../modal/FilterModal2";
import { useSelector } from "react-redux";
import { useDispatch } from "react-redux";
import { setActiveTab } from "@/lib/slice/activeSlice";

export const getModalUrl = (params?: any, buttonActive?: string) => {
  switch (buttonActive) {
    case "sale":
      return `?modal=saleFilter&${params.toString()}`;
    case "rent":
      return `?modal=rentFilter&${params.toString()}`;
    case "buildings":
      return `?modal=buildingFilter&${params.toString()}`;
    case "locality":
      return `?modal=localityFilter&${params.toString()}`;
    default:
      return `${params.toString()}`;
  }
};
export const getModalType = (params?: any, buttonActive?: string) => {
  switch (buttonActive) {
    case "sale":
      return `saleFilter`;
    case "rent":
      return `rentFilter`;
    case "buildings":
      return `buildingFilter`;
    case "locality":
      return `localityFilter`;
    default:
      return `${params.toString()}`;
  }
};

interface Response {
  data?: any;
}

interface SearchBarProps {
  buttonActive?: string;
  searchParams?: ReadonlyURLSearchParams;
  className?: string;
}

const SearchBar = ({ buttonActive, searchParams,className }: SearchBarProps) => {
  const [openCity, setOpenCity] = React.useState(false);
  const [openRegion, setOpenRegion] = React.useState(false);
  const [openModelFilter, setOpenModelFilter] = React.useState(false);
  const [regiondata, setRegionData] = React.useState(
    searchParams?.get("region") || ""
  );
  const [openSubRegion, setOpenSubRegion] = React.useState(false);
  const [subRegion, setSubRegion] = React.useState(
    searchParams?.get("sub_region") || ""
  );
  const [subRegions, setSubRegions] = React.useState([]);
  const [openLocality, setOpenLocality] = React.useState(false);
  const [localition, setLocalition] = React.useState(
    searchParams?.get("locality") || ""
  );
  const [localities, setLocalities] = React.useState([]);
  const { push } = useRouter();
  const router = useRouter();

  const [popoverBudget, setPopoverBudget] = React.useState(false);
  const [city, setCity] = React.useState(searchParams?.get("city") || "Mumbai");

  const refMinBudget = React.useRef<HTMLInputElement>(null);
  const refMaxBudget = React.useRef<HTMLInputElement>(null);
  const handleBudgetWheel = (
    event: React.WheelEvent<HTMLInputElement>
  ) => {
    event.preventDefault();
    event.currentTarget.blur();
  };

  const params = new URLSearchParams(searchParams?.toString());

  let filters: Record<string, any[]> = {};

  Array.from(params.entries()).forEach(([key, value]) => {
    filters[key] = value.split(",");
  });

  const {
    searchQuery,
    availability,
    bhk,
    minBudget,
    maxBudget,
    project_type,
    furnishing,
    building_type,
    no_of_bathrooms,
    no_of_balconies,
    no_of_parkings,
    listing_with,
    building_age,
    floor_range,
    time_on_rezide,
    preffered_apartment,
    minArea,
    maxArea,
    exit_direction,
    region,
    sub_region,
    locality,
  } = filters;

  const budgetMin = minBudget?.[0];
  const budgetMax = maxBudget?.[0];

  const areaMin = minArea?.[0];
  const areaMax = maxArea?.[0];

  /** Set States */
  const [minBudgetValue, setMinBudgetValue] = React.useState<string>(
    budgetMin || ""
  );
  const [maxBudgetValue, setMaxBudgetValue] = React.useState<string>(
    budgetMax || ""
  );
  const [activeBudgetField, setActiveBudgetField] =
    React.useState<"min" | "max">("min");

  React.useEffect(()=>{
    //console.log('openModelFilter ',openModelFilter)
  },[openModelFilter]);

  React.useEffect(() => {
    setMinBudgetValue(budgetMin || "");
  }, [budgetMin]);

  React.useEffect(() => {
    setMaxBudgetValue(budgetMax || "");
  }, [budgetMax]);

  const focusBudgetInput = (field: "min" | "max") => {
    requestAnimationFrame(() => {
      if (field === "max") {
        refMaxBudget.current?.focus();
      } else {
        refMinBudget.current?.focus();
      }
    });
  };

  const autoSwitchToMaxRef = React.useRef(false);

  React.useEffect(() => {
    if (!popoverBudget) {
      autoSwitchToMaxRef.current = false;
      return;
    }

    if (
      minBudgetValue &&
      !maxBudgetValue &&
      !autoSwitchToMaxRef.current &&
      activeBudgetField === "min"
    ) {
      autoSwitchToMaxRef.current = true;
      setActiveBudgetField("max");
      focusBudgetInput("max");
      return;
    }

    focusBudgetInput(activeBudgetField);
  }, [popoverBudget, activeBudgetField, minBudgetValue, maxBudgetValue]);

  React.useEffect(() => {
    if (!minBudgetValue) {
      autoSwitchToMaxRef.current = false;
    }
  }, [minBudgetValue]);

  const { replace } = useRouter();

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

  // Search Query
  const [inputValue, setInputValue] = React.useState("");
  const [cityQuery, setCityQuery] = React.useState("");
  const [cachedCities, setCachedCities] = React.useState<any[]>([]);
  const [shouldFetchCities, setShouldFetchCities] = React.useState(false);
  const [cityPageSize, setCityPageSize] = React.useState(10);
  const [hasMoreCities, setHasMoreCities] = React.useState(true);
  const cityQueryParam = city ? `?city=${encodeURIComponent(city)}` : "";
  const {
    data: getProjects,
    isFetching: fetchingData,
    isLoading: loadingData,
  } = useGetLocalitySearchQuery(
    `${inputValue}${cityQueryParam}`,
    { skip: !inputValue }
  );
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

  React.useEffect(() => {
    if (!openCity) return;
    setCityPageSize(10);
    setHasMoreCities(true);
    setShouldFetchCities(true);
  }, [openCity]);

  React.useEffect(() => {
    if (!openCity) return;
    setCityPageSize(10);
    setCachedCities([]);
    setHasMoreCities(true);
    setShouldFetchCities(true);
  }, [cityQuery, openCity]);

  const handleCityScroll = (event: React.UIEvent<HTMLDivElement>) => {
    const target = event.currentTarget;
    const distanceFromBottom =
      target.scrollHeight - target.scrollTop - target.clientHeight;

    if (distanceFromBottom < 48 && hasMoreCities && !isCitiesFetching) {
      setCityPageSize((currentSize) => currentSize + 10);
      setShouldFetchCities(true);
    }
  };

  const {
    data: citiesRes,
    isLoading: isCitiesLoading,
    isFetching: isCitiesFetching,
  } = useGetCitiesQuery(
    {
      query: cityQuery.trim(),
      pageSize: cityPageSize,
    },
    { skip: !openCity || !shouldFetchCities }
  );

  React.useEffect(() => {
    const cityRes = citiesRes as Response;
    const data =
      citiesRes && cityRes?.data && Array.isArray(cityRes?.data)
        ? cityRes?.data
        : [];

    if (!shouldFetchCities) return;

    setCachedCities(data);
    setHasMoreCities(data.length >= cityPageSize);

    if (typeof window !== "undefined") {
      localStorage.setItem("cities_cache", JSON.stringify(data));
    }
  }, [cityPageSize, citiesRes, shouldFetchCities]);

  const sortCities = cachedCities?.toSorted((a: any, b: any) => {
    return a.label.localeCompare(b.label);
  });
  const selectedCityId = React.useMemo(() => {
    return cachedCities.find((c: any) => c?.label === city)?._id;
  }, [cachedCities, city]);

  const availabilityData = buttonActive === "rent" ? RentData : SaleData;
  // Filters
  const availabilities = availabilityData.map((item: Record<string, any>) => {
    return {
      ...item,
      checked: availability?.includes(item._id),
    };
  });

  const projectTypes = PropertyTypeData.map((item: Record<string, any>) => {
    return {
      ...item,
      checked: project_type?.includes(item._id),
    };
  });

  const furnishings = furnishingData.map((item: Record<string, any>) => {
    return {
      ...item,
      checked: furnishing?.includes(item._id),
    };
  });

  const buildingTypes = BuildingTypeData.map((item: Record<string, any>) => {
    return {
      ...item,
      checked: building_type?.includes(item._id),
    };
  });

  const bedrooms = bhkData.map((item: Record<string, any>) => {
    return {
      ...item,
      checked: bhk?.includes(item._id),
    };
  });

  const bathrooms = BathroomData.map((item: Record<string, any>) => {
    return {
      ...item,
      checked: no_of_bathrooms?.includes(item._id),
    };
  });

  const balconies = BalconiesData.map((item: Record<string, any>) => {
    return {
      ...item,
      checked: no_of_balconies?.includes(item._id),
    };
  });

  const parkings = ParkingData.map((item: Record<string, any>) => {
    return {
      ...item,
      checked: no_of_parkings?.includes(item._id),
    };
  });

  const listingWith = ListingWithData.map((item: Record<string, any>) => {
    return {
      ...item,
      checked: listing_with?.includes(item._id),
    };
  });

  const buildingAge = AgeOfBuildingData.map((item: Record<string, any>) => {
    return {
      ...item,
      checked: building_age?.includes(item._id),
    };
  });

  const floorRange = floorRangeData.map((item: Record<string, any>) => {
    return {
      ...item,
      checked: floor_range?.includes(item._id),
    };
  });

  const timeOnRezide = TimeOnRezideData.map((item: Record<string, any>) => {
    return {
      ...item,
      checked: time_on_rezide?.includes(item._id),
    };
  });

  const prefferedApartment = PreferedApartmentData.map(
    (item: Record<string, any>) => {
      return {
        ...item,
        checked: preffered_apartment?.includes(item._id),
      };
    }
  );

  const exitDirection = MainDoorExitdirectionData.map(
    (item: Record<string, any>) => {
      return {
        ...item,
        checked: exit_direction?.includes(item._id),
      };
    }
  );

  const area =
    areaMin && areaMax
      ? `${areaMin}-${areaMax} sqft.`
      : areaMin
        ? `Greater than ${areaMin} sqft.`
        : areaMax
          ? `Upto ${areaMax} sqft.`
          : undefined;

  const budget =
    budgetMin && budgetMax
      ? `${formatCurrency(budgetMin)}-${formatCurrency(budgetMax)}`
      : budgetMin
        ? `Greater than ${formatCurrency(budgetMin)}`
        : budgetMax
          ? `Upto ${formatCurrency(budgetMax)}`
          : undefined;

  const MinBudgetData = buttonActive === "rent" ? RentMinBudget : SaleMinBudget;

  const minPrices = MinBudgetData.map((item: Record<string, any>) => {
    return {
      ...item,
      checked: minBudget?.includes(item._id),
    };
  });

  const MaxBudgetData = buttonActive === "rent" ? RentMaxBudget : SaleMaxBudget;

  const maxPrices = MaxBudgetData.map((item: Record<string, any>) => {
    return {
      ...item,
      checked: maxBudget?.includes(item._id),
    };
  });

  const numericMinBudget = minBudgetValue ? Number(minBudgetValue) : 0;
  const budgetListOptions =
    activeBudgetField === "min"
      ? minPrices
      : minBudgetValue
        ? maxPrices.filter(
            (item: Record<string, any>) => Number(item._id) > numericMinBudget
          )
        : maxPrices;
  const minInputDisplay = minBudgetValue
    ? formatCurrency(Number(minBudgetValue))
    : "";
  const maxInputDisplay = maxBudgetValue
    ? formatCurrency(Number(maxBudgetValue))
    : "";

  //dropdown region data
  const { data: regions, isLoading: isRegionLoading } = useGetRegionsQuery(
    { cityId: selectedCityId },
    { skip: !(buttonActive === "buildings" || buttonActive === "locality") }
  );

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
      if(regionId){
      const dataFilter = {
        regions: [regionId],
      };
      const data: any = await getSubRegions(dataFilter);
      setSubRegions(data);}
    },
    [getSubRegions]
  );

  React.useEffect(() => {
    if(regiondata){
    fetchSubRegionData(regiondata);
    }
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
      if(subRegionId){
      const dataFilter = {
        subRegions: [subRegionId],
      };
      const data: any = await getLocalities(dataFilter);
      setLocalities(data);}
    },
    [getLocalities]
  );

  React.useEffect(() => {
    if(subRegion){
    fetchLocalityData(subRegion);}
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

  const resetPageParam = () => {
    params.delete("page");
  };

  const handleRemoveFilter = (id: string, key: string) => {
    const newFilters = filters[key]?.filter((item) => item !== id);

    if (newFilters) {
      resetPageParam();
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

  const paginationPreserveKeys = new Set(["page", "pageSize"]);

  const handleFilter = (key: string, value: string[] | number[]) => {
    if (!paginationPreserveKeys.has(key)) {
      resetPageParam();
    }
    if (Array.isArray(value) && !value.length) {
      params.delete(key);
    } else {
      if (Array.isArray(value) && value.length > 0) {
        params.set(key, value.join(","));
      } else {
        params.set(key, value.toString());
      }
    }
    push(`?${params.toString()}`);
  };

  const handleBudgetInputFocus = (field: "min" | "max") => {
    setActiveBudgetField(field);
    focusBudgetInput(field);
  };

  const handleBudgetClear = () => {
    if (activeBudgetField === "min") {
      setMinBudgetValue("");
      handleFilter("minBudget", []);
      if (maxBudgetValue) {
        setMaxBudgetValue("");
        handleFilter("maxBudget", []);
      }
      focusBudgetInput("min");
      return;
    }
    setMaxBudgetValue("");
    handleFilter("maxBudget", []);
    focusBudgetInput("max");
  };

  const handleBudgetOptionSelect = (item: Record<string, any>) => {
    if (activeBudgetField === "min") {
      setMinBudgetValue(item?._id);
      handleFilter("minBudget", item?._id);
      if (maxBudgetValue && Number(maxBudgetValue) <= Number(item?._id)) {
        setMaxBudgetValue("");
        handleFilter("maxBudget", []);
      }
      if (item?._id) {
        setActiveBudgetField("max");
        focusBudgetInput("max");
      }
      return;
    }
    setMaxBudgetValue(item?._id);
    handleFilter("maxBudget", item?._id);
    setPopoverBudget(false);
    setActiveBudgetField("min");
  };

  const filterData = useAppSelector((state) => state.filterData);

  let FilterDataURL = {
    locality: filterData?.locality,
    region: filterData?.region,
    sub_region: filterData?.sub_region,
    project_names_localities_subRegions:
      filterData?.project_names_localities_subRegions,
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
    // selected_filters_count: filterData.selected_filters_count // Now this should work without error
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
  };

  const [activeTab, setactiveTab]=useState('');
  const dispatch=useDispatch()


  // const setActiveTab=useSelector((state:any)=>state.activeTab.setActiveTab)
  useEffect(()=>{
    
    dispatch(setActiveTab(activeTab))

  },[dispatch, activeTab])

  // const [searchQueries, setSearchQueries] = useState<string[]>([]);

  return (
    <>
      {isDesktop && (
        <div className="mb-4 block">
          <div className="flex flex-wrap items-center justify-between">
            <h3 className="text-xl font-semibold text-[#6D6D6D]">
              Select to explore
            </h3>
            <div className="flex flex-wrap rounded-full border p-1 shadow-md">
              <Button
                variant={"ghost"}
                asChild
                className={`${
                  buttonActive === "sale"
                    ? "cursor-no-drop hover:bg-[#000000] hover:text-[#fff] hover:shadow-md"
                    : "hover:bg-[#FAFAF9] hover:text-[#000] hover:shadow-md"
                } rounded-full`}
                // className="rounded-full hover:bg-[#FAFAF9] hover:text-[#000] hover:shadow-md"
              >
                <Link
                  href={`/find-property/sale`}
                  className={`${
                    buttonActive === "sale"
                      ? "bg-[#000000] text-[#fff] hover:shadow-md"
                      : "text-muted-foreground"
                  }`}
                >
                  Sale Properties
                </Link>
              </Button>
              <Button
                variant={"ghost"}
                asChild
                className={`${
                  buttonActive === "rent"
                    ? "cursor-no-drop hover:bg-[#000000] hover:text-[#fff] hover:shadow-md"
                    : "hover:bg-[#FAFAF9] hover:text-[#000] hover:shadow-md"
                } rounded-full`}
              >
                <Link
                  href={`/find-property/rent`}
                  className={`${
                    buttonActive === "rent"
                      ? "bg-[#000000] text-[#fff] hover:shadow-md"
                      : "text-muted-foreground"
                  }`}
                >
                  Rental Properties
                </Link>
              </Button>
              <Button
                variant={"ghost"}
                asChild
                className={`${
                  buttonActive === "buildings"
                    ? "cursor-no-drop hover:bg-[#000000] hover:text-[#fff] hover:shadow-md"
                    : "hover:bg-[#FAFAF9] hover:text-[#000] hover:shadow-md"
                } rounded-full`}
              >
                <Link
                  href={`/find-property/buildings`}
                  className={`${
                    buttonActive === "buildings"
                      ? "bg-[#000000] text-[#fff] hover:shadow-md"
                      : "text-muted-foreground"
                  }`}
                >
                  Projects
                </Link>
              </Button>
              <Button
                variant={"ghost"}
                asChild
                className={`${
                  buttonActive === "locality"
                    ? "cursor-no-drop hover:bg-[#000000] hover:text-[#fff] hover:shadow-md"
                    : "hover:bg-[#FAFAF9] hover:text-[#000] hover:shadow-md"
                } rounded-full`}
              >
                <Link
                  href={`/find-property/locality`}
                  className={`${
                    buttonActive === "locality"
                      ? "bg-[#000000] text-[#fff] hover:shadow-md"
                      : "text-muted-foreground"
                  }`}
                >
                  Localities
                </Link>
              </Button>
            </div>
          </div>
        </div>
      )}
      {!isDesktop && (
        <>
          <div className="mb-4 grid grid-cols-4 rounded-full border p-1 shadow-md">
            <Button
              variant={"ghost"}
              asChild
              className={`${
                buttonActive === "sale"
                  ? "cursor-no-drop hover:bg-[#000000] hover:text-[#fff] hover:shadow-md"
                  : "hover:bg-[#FAFAF9] hover:text-[#000] hover:shadow-md"
              } rounded-full`}
            >
              <Link
                href={`/find-property/sale`}
                className={`${
                  buttonActive === "sale"
                    ? "bg-[#000000] text-[#fff] hover:shadow-md"
                    : "text-muted-foreground"
                }`}
              >
                Sale
              </Link>
            </Button>
            <Button
              variant={"ghost"}
              asChild
              className={`${
                buttonActive === "rent"
                  ? "cursor-no-drop hover:bg-[#000000] hover:text-[#fff] hover:shadow-md"
                  : "hover:bg-[#FAFAF9] hover:text-[#000] hover:shadow-md"
              } rounded-full`}
            >
              <Link
                href={`/find-property/rent`}
                
                className={`${
                  buttonActive === "rent"
                    ? "bg-[#000000] text-[#fff] hover:shadow-md"
                    : "text-muted-foreground"
                }`}
              >
                Rental
              </Link>
            </Button>
            <Button
              variant={"ghost"}
              // onClick={()=>{setactiveTab('buildings')}}
              asChild
              className={`${
                buttonActive === "buildings"
                  ? "cursor-no-drop hover:bg-[#000000] hover:text-[#fff] hover:shadow-md"
                  : "hover:bg-[#FAFAF9] hover:text-[#000] hover:shadow-md"
              } rounded-full`}
            >
              <Link
                href={`/find-property/buildings`}
                className={`${
                  buttonActive === "buildings"
                    ? "bg-[#000000] text-[#fff] hover:shadow-md"
                    : "text-muted-foreground"
                }`}
              >
                Projects
              </Link>
            </Button>
            <Button
              variant={"ghost"}
              asChild
              className={`${
                buttonActive === "locality"
                  ? "cursor-no-drop hover:bg-[#000000] hover:text-[#fff] hover:shadow-md"
                  : "hover:bg-[#FAFAF9] hover:text-[#000] hover:shadow-md"
              } rounded-full`}
            >
              <Link
                href={`/find-property/locality`}
                className={`${
                  buttonActive === "locality"
                    ? "bg-[#000000] text-[#fff] hover:shadow-md"
                    : "text-muted-foreground"
                }`}
              >
                Localities
              </Link>
            </Button>
          </div>
        </>
      )}
      {isDesktop && (
        <>
          <div className="flex w-full items-center gap-[0.2rem]">
            <div className="flex w-[90%] flex-1 items-center gap-[0.2rem] rounded-full border border-[#EAEAEA] p-1 shadow-md">
               {/* <Select
                defaultValue="mumbai"
                onValueChange={(value: any) => cityChange(value)}
              >
                <SelectTrigger className="flex h-12 w-60 rounded-none border-r border-none border-[#EAEAEA] text-xs shadow-none focus-within:outline-none focus:ring-0 focus-visible:ring-0">
                  <SelectValue placeholder="select" />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    <SelectItem value="mumbai">Mumbai</SelectItem>
                  </SelectGroup>
                </SelectContent>
              </Select> */}
              <Popover
                open={openCity}
                onOpenChange={(nextOpen) => {
                  setOpenCity(nextOpen);
                  if (!nextOpen) {
                    setCityQuery("");
                    setShouldFetchCities(false);
                    setCityPageSize(10);
                  }
                }}
              >
                <PopoverTrigger asChild>
                  <Button
                  variant="outline"
                  className="flex h-12 w-60 items-center justify-between rounded-none border-none border-[#EAEAEA] text-xs shadow-none hover:bg-transparent bg-transparent"
                  >
                    <span className="truncate">{city || "Select"}</span>
                    <Icon name="LuChevronsUpDown" className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-60 p-0 shadow-none" align="start">
                <Command>
                    <CommandInput
                      placeholder="Search city..."
                      onValueChange={(value) => {
                        setCityQuery(value);
                        setCityPageSize(10);
                        setShouldFetchCities(true);
                      }}
                    />
                  <CommandEmpty>No city found.</CommandEmpty>
                  <CommandGroup>
                    <div
                      className="max-h-36 overflow-y-auto"
                      onScroll={handleCityScroll}
                    >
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
                      {isCitiesFetching && (
                        <div className="px-3 py-2 text-xs text-muted-foreground">
                          Loading more...
                        </div>
                      )}
                    </div>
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
                onValueChange={(value) => {
                  handleFilter("searchQuery", value as string[]);
                }}
                className="border-r border-none border-[#EAEAEA] shadow-none outline-none w-full focus-within:outline-none focus-visible:ring-0 "
              />
              <Separator orientation="vertical" className="h-12" />
              {(buttonActive === "rent" || buttonActive === "sale") && (
                <>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        className={`flex h-12 w-[40rem] items-center justify-between rounded-none  border-none shadow-none hover:rounded-full hover:bg-[#FAFAF9] hover:shadow-md ${
                          availabilities && availabilities.length > 0
                            ? availabilities.filter((item) => item.checked)
                                .length > 0
                              ? `rounded-full bg-[#FAFAF9] shadow-md`
                              : ``
                            : ``
                        }`}
                      >
                        {availabilities && availabilities.length > 0 ? (
                          <span className="truncate">
                            {(
                              availabilities.find(
                                (item) => item.checked
                              ) as unknown as {
                                name: string;
                              }
                            )?.name || "Availability"}{" "}
                            {availabilities.filter((item) => item.checked)
                              .length > 1
                              ? `(+${availabilities.filter((item) => item.checked).length - 1})`
                              : ""}
                          </span>
                        ) : (
                          "Availability"
                        )}
                        {/* <Icon name="LuChevronsUpDown" className="ml-2" /> */}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent
                      align="start"
                      className="-ml-1 w-[calc(100%+80px)] p-0"
                    >
                      <ScrollArea className="no-scrollbar max-h-48 overflow-y-auto">
                        <div className="grid gap-4">
                          <div className="grid gap-2 pt-4">
                            <FormCheckbox
                              options={availabilities as unknown as Options[]}
                              // label="Availability"
                              name="availability"
                              checkboxType="checkbox"
                              checkboxStyle="stacked"
                              onValueChange={(value) => {
                                handleFilter(
                                  "availability",
                                  value as unknown as string[] | number[]
                                );
                              }}
                            />
                          </div>
                        </div>
                      </ScrollArea>
                    </PopoverContent>
                  </Popover>
                  <Separator orientation="vertical" className="h-12" />
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        className={`flex h-12 w-[40rem] items-center justify-between rounded-none  border-none shadow-none hover:rounded-full hover:bg-[#FAFAF9] hover:shadow-md ${
                          bedrooms && bedrooms.length > 0
                            ? bedrooms.filter((item) => item.checked).length > 0
                              ? `rounded-full bg-[#FAFAF9] shadow-md`
                              : ``
                            : ``
                        }`}
                      >
                        {bedrooms && bedrooms.length > 0 ? (
                          <span className="truncate">
                            {(
                              bedrooms.find(
                                (item) => item.checked
                              ) as unknown as {
                                name: string;
                              }
                            )?.name || "BHK"}{" "}
                            {bedrooms.filter((item) => item.checked).length > 1
                              ? `(+${bedrooms.filter((item) => item.checked).length - 1})`
                              : ""}
                          </span>
                        ) : (
                          "BHK"
                        )}
                        {/* <Icon name="LuChevronsUpDown" className="ml-2" /> */}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent
                      align="start"
                      className="-ml-1 w-[calc(100%+80px)] p-0"
                    >
                      <ScrollArea className="no-scrollbar max-h-48 overflow-y-auto">
                        <div className="grid gap-4">
                          <div className="grid gap-2 pt-4">
                            <FormCheckbox
                              options={bedrooms as unknown as Options[]}
                              // label="BHK"
                              name="bhk"
                              checkboxType="checkbox"
                              checkboxStyle="stacked"
                              onValueChange={(value) => {
                                handleFilter(
                                  "bhk",
                                  value as unknown as string[] | number[]
                                );
                              }}
                            />
                          </div>
                        </div>
                      </ScrollArea>
                    </PopoverContent>
                  </Popover>
                  <Separator orientation="vertical" className="h-12" />
                  <Popover
                    open={popoverBudget}
                    onOpenChange={() => setPopoverBudget(!popoverBudget)}
                  >
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        className={`flex h-12 w-[40rem] items-center justify-between rounded-none  border-none shadow-none hover:rounded-full hover:bg-[#FAFAF9] hover:shadow-md ${
                          budget ? `rounded-full bg-[#FAFAF9] shadow-md` : ``
                        }`}
                      >
                        <span className="truncate">
                          {budget ? budget : "Budget"}
                        </span>
                        {/* <Icon name="LuChevronsUpDown" className="ml-2" /> */}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent
                      align="start"
                      className="-ml-1 w-[calc(100%+40px)] p-0"
                    >
                      <div className="grid gap-4">
                        <div className="grid gap-2 px-4">
                          <div className="mt-4 flex justify-between gap-2">
                            <Input
                              ref={refMinBudget}
                              placeholder="Min."
                              value={minInputDisplay}
                              readOnly
                              role="button"
                              onWheel={handleBudgetWheel}
                              onClick={() => handleBudgetInputFocus("min")}
                              onFocus={() => handleBudgetInputFocus("min")}
                              className="col-span-1 w-32 cursor-pointer"
                            />
                            <Input
                              ref={refMaxBudget}
                              placeholder="Max."
                              value={maxInputDisplay}
                              readOnly
                              role="button"
                              onWheel={handleBudgetWheel}
                              onClick={() => handleBudgetInputFocus("max")}
                              onFocus={() => handleBudgetInputFocus("max")}
                              className="col-span-1 w-32 cursor-pointer"
                            />
                          </div>
                          <ScrollArea className="no-scrollbar max-h-48 overflow-y-auto">
                            <ul className="divide-y divide-[#EAEAEA]">
                              <li
                                role="button"
                                className="flex cursor-pointer items-center justify-between p-2 text-sm font-medium"
                                onClick={handleBudgetClear}
                              >
                                {activeBudgetField === "min"
                                  ? "No minimum limit"
                                  : "No maximum limit"}
                                {(activeBudgetField === "min"
                                  ? Boolean(minBudgetValue)
                                  : Boolean(maxBudgetValue)) && (
                                  <Icon name="LuX" className="h-4 w-4" />
                                )}
                              </li>
                              {budgetListOptions.length ? (
                                budgetListOptions.map(
                                  (item: Record<string, any>, index: number) => {
                                    const isSelected =
                                      activeBudgetField === "min"
                                        ? Number(minBudgetValue) ===
                                          Number(item?._id)
                                        : Number(maxBudgetValue) ===
                                          Number(item?._id);
                                    return (
                                      <li
                                        key={index}
                                        role="button"
                                        className="flex cursor-pointer items-center justify-between p-2"
                                        onClick={() =>
                                          handleBudgetOptionSelect(item)
                                        }
                                      >
                                        ₹ {item?.name}
                                        {isSelected && (
                                          <Icon
                                            name="LuCheck"
                                            className="ml-2 h-4 w-4"
                                          />
                                        )}
                                      </li>
                                    );
                                  }
                                )
                              ) : (
                                <li className="p-2 text-sm text-muted-foreground">
                                  {activeBudgetField === "min"
                                    ? "No budget options available."
                                    : minBudgetValue
                                      ? "No higher budgets available."
                                      : "No budget options available."}
                                </li>
                              )}
                            </ul>
                          </ScrollArea>
                        </div>
                      </div>
                    </PopoverContent>
                  </Popover>
                </>
              )}
              {buttonActive === "buildings" && (
                <>
                  <Popover open={openRegion} onOpenChange={setOpenRegion}>
                    <PopoverTrigger asChild>
                      <Button
                        type={"button"}
                        variant="outline"
                        role="combobox"
                        aria-expanded={openRegion}
                        className={`flex h-12 w-[40rem] items-center justify-between rounded-none  border-none shadow-none hover:rounded-full hover:bg-[#FAFAF9] hover:shadow-md`}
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
                                handleRemoveFilter(region[0], "region");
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
                    <PopoverContent className=" p-0">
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
                  </Popover>
                  <Separator orientation="vertical" className="h-12" />
                  <Popover open={openSubRegion} onOpenChange={setOpenSubRegion}>
                    <PopoverTrigger asChild>
                      <Button
                        type="button"
                        variant="outline"
                        role="combobox"
                        className={`flex h-12 w-[40rem] items-center justify-between rounded-none  border-none shadow-none hover:rounded-full hover:bg-[#FAFAF9] hover:shadow-md`}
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
                        {/* <Icon
                          name="LuChevronsUpDown"
                          className="ml-2 h-4 w-4 shrink-0 opacity-50"
                        /> */}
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
                  </Popover>
                  <Separator orientation="vertical" className="h-12" />
                  <Popover open={openLocality} onOpenChange={setOpenLocality}>
                    <PopoverTrigger asChild>
                      <Button
                        type="button"
                        variant="outline"
                        role="combobox"
                        className={`flex h-12 w-[40rem] items-center justify-between rounded-none  border-none shadow-none hover:rounded-full hover:bg-[#FAFAF9] hover:shadow-md`}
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
                        {/* <Icon
                          name="LuChevronsUpDown"
                          className="ml-2 h-4 w-4 shrink-0 opacity-50"
                        /> */}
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
                                  value={
                                    reg?.general_information?.locality_name
                                  }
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
                  </Popover>
                </>
              )}
              {buttonActive === "locality" && (
                <>
                  <Popover open={openRegion} onOpenChange={setOpenRegion}>
                    <PopoverTrigger asChild>
                      <div>
                        <Button
                          type={"button"}
                          variant="outline"
                          role="combobox"
                          aria-expanded={openRegion}
                          className={`flex h-12 w-[18rem] items-center justify-between rounded-none  border-none shadow-none hover:rounded-full hover:bg-[#FAFAF9] hover:shadow-md`}
                        >
                          {isRegionLoading
                            ? "Loading.."
                            : regiondata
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
                                  handleRemoveFilter(regiondata, "region");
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
                      </div>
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
                                    handleFilter(
                                      "region",
                                      reg?._id as unknown as string[] | number[]
                                    );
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
                  <Separator orientation="vertical" className="h-12" />
                  <Popover open={openSubRegion} onOpenChange={setOpenSubRegion}>
                    <PopoverTrigger asChild>
                      <Button
                        type="button"
                        variant="outline"
                        role="combobox"
                        className={`flex h-12 w-[40rem] items-center justify-between rounded-none  border-none shadow-none hover:rounded-full hover:bg-[#FAFAF9] hover:shadow-md`}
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
                                handleRemoveFilter(subRegion, "sub_region");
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
                                  onSelect={(currentValue) => {
                                    setSubRegion(reg?._id);
                                    handleFilter(
                                      "sub_region",
                                      reg?._id as unknown as string[] | number[]
                                    );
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
                </>
              )}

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
            {(buttonActive === "rent" || buttonActive === "sale") && (
              <div className="flex">
                <Button
                  variant="outline"
                  type="button"
                  className="flex h-12 w-[59px] rounded-full px-4"
                  onClick={()=>{
                    setOpenModelFilter(!openModelFilter);
                  }}
                  // asChild
                >
                  {/* <Link
                    href={`${getModalUrl(params, buttonActive)}`}
                    className="flex items-center gap-x-2 text-sm"
                  > */}
                    <Icon
                      name="FaSlidersH"
                      className="h-4 w-4 stroke-[#000000]"
                    />
                    {/* <span className="text-sm text-muted-foreground">
                  More Filters
                </span> */}
                  {/* </Link> */}
                </Button>
                {openModelFilter&&<FilterModal2 isModelOpen={openModelFilter} setOpenModelFilter={setOpenModelFilter} modelName={getModalType(params, buttonActive)} />}
              </div>
            )}
          </div>
        </>
      )}
      {!isDesktop && (
        <div className="flex justify-between gap-2">
          {!(buttonActive === "rent" || buttonActive === "sale") ?(
          <div className="flex-1">
              <div className="flex items-center rounded-md border border-input focus-within:outline-none focus-within:ring-1 focus-within:ring-ring">
                {/* <Button
                  type="button"
                  variant={"ghost"}
                  className="hover:bg-transparent hover:text-secondary-foreground focus:outline-none focus:ring-0 focus:ring-ring disabled:pointer-events-none disabled:opacity-50"
                >
                  <Icon name="LuSearch" />
                </Button>
                <Input
                  type="text"
                  placeholder="Search for location or building"
                  className="h-10 w-full rounded-none border-none bg-secondary bg-white p-2 px-3 py-2 text-xs  font-normal  text-[#6D6D6D] outline-none placeholder:text-muted-foreground focus-visible:ring-0 disabled:cursor-not-allowed disabled:opacity-50 lg:text-sm"
                /> */}
                 <FormSearch
                searchParams={searchParams}
                keywords={projects}
                inputValue={inputValue}
                setInputValue={setInputValue}
                isLoading={loadingData}
                prefixIcon
                onValueChange={(value) => {
                  handleFilter("searchQuery", value as string[]);
                }}
                className="border-r border-none border-[#EAEAEA] shadow-none outline-none focus-within:outline-none focus-visible:ring-0"
              />
              </div>
            </div>

          ):(
            <>
          <SheetFilter
            content={() => (
              <>
                <FiltertListAll active={buttonActive} />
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
                <Input
                  type="text"
                  placeholder="Search for location or building"
                  className="h-10 w-full rounded-none border-none bg-secondary bg-white p-2 px-3 py-2 text-xs  font-normal  text-[#6D6D6D] outline-none placeholder:text-muted-foreground focus-visible:ring-0 disabled:cursor-not-allowed disabled:opacity-50 lg:text-sm"
                />
              </div>
            </div>
          </SheetFilter>
          <SheetFilter
            content={() => (
              <>
                <FiltertListAll active={buttonActive} />
              </>
            )}
          >
            
            <Button
              variant="outline"
              className="flex h-10 rounded-md px-3"
              asChild
            >
              <Link href="#" className="flex items-center gap-x-2 text-sm">
                <Icon name="FaSlidersH" className="h-4 w-4 stroke-[#000000]" />
              </Link>
            </Button>
          </SheetFilter>
          </>
          )}
        </div>
      )}
      <div className="mt-3 flex w-full items-center gap-2 overflow-hidden pb-2">
      {/* {searchQuery && searchQuery?.length > 0 &&
        
        (
          
        )
        } */}
        <ScrollArea className="w-full flex gap-2 items-center whitespace-nowrap overflow-x-auto">
        
        <div className="flex items-center w-full">
              <span className="w-[26%] mr-2 text-xs font-medium lg:w-[7%]">
                Active Search:
              </span>
          {/* {!searchQuery && (() => {
            
            return (
            );
          })()} */}
          
            {searchQuery &&
              searchQuery?.length > 0 &&
              (
                <>
                 {/* <span className="w-[26%] text-xs font-medium lg:w-full">
                  Active Search:
                </span> */}
              
             {searchQuery.map((item: string, index: number) => (
              <>
              {/* <span className="w-[50rem] mr-2 text-2xl font-medium lg:w-[7%]">
              Active Search:
            </span> */}
                <FilterBadge
                  key={index}
                  name={item}
                  _id={item}
                  handleRemoveFilter={() =>
                    handleRemoveFilter(item, "searchQuery")
                  }
                  filterKey={"searchQuery"}
                />
                </>
              ))}
              </>
            )}
            
            {buttonActive === "buildings" &&
              region &&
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
            {buttonActive === "buildings" &&
              sub_region &&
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
            {buttonActive === "locality" &&
              regionAvaialble.map((item: any) => (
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
            {buttonActive === "locality" &&
              subRegionAvaialble?.map((item: any) => (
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

            {availabilities.map((item: any) => (
              <React.Fragment key={item._id}>
                {item.checked && (
                  <FilterBadge
                    key={item._id}
                    handleRemoveFilter={() =>
                      handleRemoveFilter(item._id, "availability")
                    }
                    {...item}
                  />
                )}
              </React.Fragment>
            ))}
            {bedrooms.map((item: any) => (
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
            {budget && (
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
                name={budget}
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
            {furnishings.map((item: any) => (
              <React.Fragment key={item._id}>
                {item.checked && (
                  <FilterBadge
                    key={item._id}
                    handleRemoveFilter={() =>
                      handleRemoveFilter(item._id, "furnishing")
                    }
                    {...item}
                  />
                )}
              </React.Fragment>
            ))}
            {buildingTypes.map((item: any) => (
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
            {bathrooms.map((item: any) => (
              <React.Fragment key={item._id}>
                {item.checked && (
                  <FilterBadge
                    label="Bathrooms"
                    key={item._id}
                    handleRemoveFilter={() =>
                      handleRemoveFilter(item._id, "no_of_bathrooms")
                    }
                    {...item}
                  />
                )}
              </React.Fragment>
            ))}
            {balconies.map((item: any) => (
              <React.Fragment key={item._id}>
                {item.checked && (
                  <FilterBadge
                    label="Balconies"
                    key={item._id}
                    handleRemoveFilter={() =>
                      handleRemoveFilter(item._id, "no_of_balconies")
                    }
                    {...item}
                  />
                )}
              </React.Fragment>
            ))}
            {parkings.map((item: any) => (
              <React.Fragment key={item._id}>
                {item.checked && (
                  <FilterBadge
                    label="Parkings"
                    key={item._id}
                    handleRemoveFilter={() =>
                      handleRemoveFilter(item._id, "no_of_parkings")
                    }
                    {...item}
                  />
                )}
              </React.Fragment>
            ))}
            {listingWith.map((item: any) => (
              <React.Fragment key={item._id}>
                {item.checked && (
                  <FilterBadge
                    key={item._id}
                    handleRemoveFilter={() =>
                      handleRemoveFilter(item._id, "listing_with")
                    }
                    {...item}
                  />
                )}
              </React.Fragment>
            ))}
            {buildingAge.map((item: any) => (
              <React.Fragment key={item._id}>
                {item.checked && (
                  <FilterBadge
                    key={item._id}
                    handleRemoveFilter={() =>
                      handleRemoveFilter(item._id, "building_age")
                    }
                    {...item}
                  />
                )}
              </React.Fragment>
            ))}
            {floorRange.map((item: any) => (
              <React.Fragment key={item._id}>
                {item.checked && (
                  <FilterBadge
                    key={item._id}
                    handleRemoveFilter={() =>
                      handleRemoveFilter(item._id, "floor_range")
                    }
                    {...item}
                  />
                )}
              </React.Fragment>
            ))}
            {timeOnRezide.map((item: any) => (
              <React.Fragment key={item._id}>
                {item.checked && (
                  <FilterBadge
                    key={item._id}
                    handleRemoveFilter={() =>
                      handleRemoveFilter(item._id, "time_on_rezide")
                    }
                    {...item}
                  />
                )}
              </React.Fragment>
            ))}
            {prefferedApartment.map((item: any) => (
              <React.Fragment key={item._id}>
                {item.checked && (
                  <FilterBadge
                    label="Apartment"
                    key={item._id}
                    handleRemoveFilter={() =>
                      handleRemoveFilter(item._id, "preffered_apartment")
                    }
                    {...item}
                  />
                )}
              </React.Fragment>
            ))}
            {exitDirection.map((item: any) => (
              <React.Fragment key={item._id}>
                {item.checked && (
                  <FilterBadge
                    key={item._id}
                    handleRemoveFilter={() =>
                      handleRemoveFilter(item._id, "exit_direction")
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
                    handleRemoveFilter(areaMin, "minBudget");
                  } else if (areaMax) {
                    handleRemoveFilter(areaMax, "maxArea");
                  }
                }}
                _id={"area"}
                name={area}
                filterKey={"area"}
              />
            )}
        </div>
            <ScrollBar orientation="horizontal" className="hidden" />
          </ScrollArea>
      </div>
    </>
  );
};

export default SearchBar;

interface FilterBadgeProps {
  label?: string;
  name: string;
  _id: string;
  handleRemoveFilter: (id: string, key: string) => void;
  filterKey: string;
  className?: string;
}

export const FilterBadge = ({
  label,
  name,
  _id,
  className,
  handleRemoveFilter,
  filterKey,
}: FilterBadgeProps) => {
  return (
    <Badge variant="outline" className={cn("cursor-pointer rounded-full",className)}>
      {`${label ? label : ``} ${name}`}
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
