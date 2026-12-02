import React from "react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { updateFilterData } from "@/lib/slice/filterFormSlice";
import { useAppDispatch } from "@/lib/hooks";
import { useGetListingFilterCounterQuery } from "@/lib/slice/api/listingApiSlice";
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
  SaleData,
  SaleMaxBudget,
  SaleMinBudget,
  TimeOnRezideData,
  bhkData,
  floorRangeData,
  furnishingData,
} from "@/data/GetData";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import {
  FormCheckbox,
  FormSearch,
  Options,
} from "@/components/elements/FormElements";
import { useGetLocalitySearchQuery } from "@/lib/slice/api/projectApiSlice";
import { useRouter, useSearchParams } from "next/navigation";
import { Icon } from "@/components/elements/Icon";
import { Button } from "@/components/ui/button";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { FilterBadge } from "@/components/elements/SearchBar";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useGetCitiesQuery } from "@/lib/slice/api/repositoryApiSlice";
export const formatPrice = (num: any) => {
  const formattedValue = num.replace(/,/g, "");
  return formattedValue.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
};

interface RentProps {
  searchParams?: any;
  className?: string;
}

const SaleminArea = [
  { _id: "100", name: "100" },
  { _id: "200", name: "200" },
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
  { _id: "25000", name: "25000" },
];

const SalemaxArea = [
  { _id: "100", name: "100" },
  { _id: "200", name: "200" },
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
  { _id: "25000", name: "25000" },
  { _id: "50000", name: "50000" },
];

const formatAreas = (number: number): string => {
  const sqM = (number * 0.092903).toFixed(2);
  return `${number.toLocaleString('en-IN')} sq. ft`;
};

const Sale = ({ className, searchParams }: RentProps) => {
  const [Availabilities, setAvailabilities] = React.useState<string[]>([]);
  const [searchQueries, setSearchQueries] = React.useState<any[]>([]);
  const [propertyTypes, setPropertyTypes] = React.useState<string[]>([]);
  const [bhks, setBhks] = React.useState<string[]>([]);
  const [furnishings, setFurnishings] = React.useState<string[]>([]);
  const [buildingTypes, setBuildingTypes] = React.useState<string[]>([]);
  const [bathrooms, setBathrooms] = React.useState<string[]>([]);
  const [balconies, setBalconies] = React.useState<string[]>([]);
  const [buildings, setBuildings] = React.useState<string[]>([]);
  const [parkings, setParkings] = React.useState<string[]>([]);
  const [listingsWith, setListingWith] = React.useState<string[]>([]);
  const [preffered, setPreffered] = React.useState<string[]>([]);
  const [floorRanges, setFloorRanges] = React.useState<string[]>([]);
  const [exitDirections, setExitDirections] = React.useState<string[]>([]);
  const [timeOn, setTimeOn] = React.useState<string[]>([]);
  const [minBudgets, setMinBudget] = React.useState<string>("");
  const [maxBudgets, setMaxBudget] = React.useState<string>("");
  const [minAreas, setMinArea] = React.useState<string>("");
  const [maxAreas, setMaxArea] = React.useState<string>("");
  const [city, setCity] = React.useState(() => {
    if (typeof window === "undefined") return "Mumbai";
    try {
      return localStorage.getItem("selected_city") || "Mumbai";
    } catch {
      return "Mumbai";
    }
  });
  const [cachedCities, setCachedCities] = React.useState<any[]>([]);
  const [shouldFetchCities, setShouldFetchCities] = React.useState(false);

  const dispatch = useAppDispatch();
  const { push } = useRouter();
  const isDesktop = useMediaQuery("(min-width: 992px)");
  const params = useSearchParams();

  const filters: Record<string, any[]> = {};

  Array.from(params.entries()).forEach(([key, value]) => {
    (filters as any)[key] = value.split(",");
  });

  const {
    searchQuery,
    availability,
    bhk,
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
    exit_direction,
    minBudget,
    maxBudget,
    minArea,
    maxArea,
  } = filters;

  const budgetMin = minBudget?.[0];
  const budgetMax = maxBudget?.[0];
  const areaMin = minArea?.[0];
  const areaMax = maxArea?.[0];

  // Filters
  const availabilities = SaleData.map((item: Record<string, any>) => ({
    ...item,
    checked: availability?.includes(item._id),
  }));

  const projectTypes = PropertyTypeData.map((item: Record<string, any>) => ({
    ...item,
    checked: project_type?.includes(item._id),
  }));

  const Furnishings = furnishingData.map((item: Record<string, any>) => ({
    ...item,
    checked: furnishing?.includes(item._id),
  }));

  const BuildingTypes = BuildingTypeData.map((item: Record<string, any>) => ({
    ...item,
    checked: building_type?.includes(item._id),
  }));

  const bedrooms = bhkData.map((item: Record<string, any>) => ({
    ...item,
    checked: bhk?.includes(item._id),
  }));

  const Bathrooms = BathroomData.map((item: Record<string, any>) => ({
    ...item,
    label: "Bathrooms",
    checked: no_of_bathrooms?.includes(item._id),
  }));

  const Balconies = BalconiesData.map((item: Record<string, any>) => ({
    ...item,
    label: "Balconies",
    checked: no_of_balconies?.includes(item._id),
  }));

  const Parkings = ParkingData.map((item: Record<string, any>) => ({
    ...item,
    label: "Parkings",
    checked: no_of_parkings?.includes(item._id),
  }));

  const listingWith = ListingWithData.map((item: Record<string, any>) => ({
    ...item,
    checked: listing_with?.includes(item._id),
  }));

  const buildingAge = AgeOfBuildingData.map((item: Record<string, any>) => ({
    ...item,
    checked: building_age?.includes(item._id),
  }));

  const floorRange = floorRangeData.map((item: Record<string, any>) => ({
    ...item,
    checked: floor_range?.includes(item._id),
  }));

  const timeOnRezide = TimeOnRezideData.map((item: Record<string, any>) => ({
    ...item,
    checked: time_on_rezide?.includes(item._id),
  }));

  const prefferedApartment = PreferedApartmentData.map((item: Record<string, any>) => ({
    ...item,
    checked: preffered_apartment?.includes(item._id),
  }));

  const exitDirection = MainDoorExitdirectionData.map((item: Record<string, any>) => ({
    ...item,
    checked: exit_direction?.includes(item._id),
  }));

  const paramsNew = new URLSearchParams(params?.toString());

  const handleRemoveFilter = (id: string, key: string) => {
    if (key === "searchQuery") {
      setSearchQueries([]);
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

  React.useEffect(() => {
    setSearchQueries(Array.isArray(searchQuery) ? searchQuery : []);
    setAvailabilities(Array.isArray(availability) ? availability : []);
    setBhks(Array.isArray(bhk) ? bhk : []);
    setMinBudget(budgetMin || "");
    setMaxBudget(budgetMax || "");
    setPropertyTypes(Array.isArray(project_type) ? project_type : []);
    setFurnishings(Array.isArray(furnishing) ? furnishing : []);
    setBuildingTypes(Array.isArray(building_type) ? building_type : []);
    setBathrooms(Array.isArray(no_of_bathrooms) ? no_of_bathrooms : []);
    setBalconies(Array.isArray(no_of_balconies) ? no_of_balconies : []);
    setBuildings(Array.isArray(building_age) ? building_age : []);
    setParkings(Array.isArray(no_of_parkings) ? no_of_parkings : []);
    setListingWith(Array.isArray(listing_with) ? listing_with : []);
    setPreffered(Array.isArray(preffered_apartment) ? preffered_apartment : []);
    setFloorRanges(Array.isArray(floor_range) ? floor_range : []);
    setExitDirections(Array.isArray(exit_direction) ? exit_direction : []);
    setTimeOn(Array.isArray(time_on_rezide) ? time_on_rezide : []);
    setMinArea(areaMin || "");
    setMaxArea(areaMax || "");
  }, [
  ]);

  React.useEffect(() => {
    if (cachedCities.length === 0) {
      setShouldFetchCities(true);
    }
  }, [cachedCities.length]);

  const { data: citiesRes } = useGetCitiesQuery({}, {
    skip: !shouldFetchCities,
  });

  React.useEffect(() => {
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

  React.useEffect(() => {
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

  const sortedCities = React.useMemo(() => {
    return cachedCities?.toSorted((a: any, b: any) => {
      return a.label.localeCompare(b.label);
    });
  }, [cachedCities]);

  const filterDataForCount = {
    property_purpose: "sale",
    project_names_localities: searchQueries.length > 0 ? searchQueries : undefined,
    availability: Availabilities.length > 0 ? Availabilities : undefined,
    project_type: propertyTypes.length > 0 ? propertyTypes : undefined,
    bhk: bhks.length > 0 ? bhks : undefined,
    furnishing: furnishings.length > 0 ? furnishings : undefined,
    minBudget: minBudgets || undefined,
    maxBudget: maxBudgets || undefined,
    minArea: minAreas || undefined,
    maxArea: maxAreas || undefined,
    building_type: buildingTypes.length > 0 ? buildingTypes : undefined,
    no_of_bathrooms: bathrooms.length > 0 ? bathrooms : undefined,
    no_of_balconies: balconies.length > 0 ? balconies : undefined,
    no_of_parkings: parkings.length > 0 ? parkings : undefined,
    listing_with: listingsWith.length > 0 ? listingsWith : undefined,
    building_age: buildings.length > 0 ? buildings : undefined,
    floor_range: floorRanges.length > 0 ? floorRanges : undefined,
    time_on_rezide: timeOn.length > 0 ? timeOn : undefined,
    exit_direction: exitDirections.length > 0 ? exitDirections : undefined,
    preffered_apartment: preffered.length > 0 ? preffered : undefined,
    city: city ? [city] : undefined,
  };

  const { data: totalCount } = useGetListingFilterCounterQuery(filterDataForCount);
  const totalResultCount = totalCount !== undefined ? totalCount.result_sale : 0;

  const [inputValue, setInputValue] = React.useState("");
  const { data: getProjects, isFetching: fetchingData, isLoading: loadingData } = useGetLocalitySearchQuery(inputValue);
  const projects = getProjects !== undefined ? getProjects.result : "";

  React.useEffect(() => {
    const filterDataStore = {
      page: 1,
      pageSize: 9,
      property_purpose: "sale",
      searchQuery: searchQueries.length > 0 ? searchQueries : undefined,
      project_names_localities: searchQueries.length > 0 ? searchQueries : undefined,
      availability: Availabilities.length > 0 ? Availabilities : undefined,
      project_type: propertyTypes.length > 0 ? propertyTypes : undefined,
      bhk: bhks.length > 0 ? bhks : undefined,
      furnishing: furnishings.length > 0 ? furnishings : undefined,
      minBudget: minBudgets ? minBudgets.replace(/,/g, "") : undefined,
      maxBudget: maxBudgets ? maxBudgets.replace(/,/g, "") : undefined,
      minArea: minAreas || undefined,
      maxArea: maxAreas || undefined,
      building_type: buildingTypes.length > 0 ? buildingTypes : undefined,
      no_of_bathrooms: bathrooms.length > 0 ? bathrooms : undefined,
      no_of_balconies: balconies.length > 0 ? balconies : undefined,
      no_of_parkings: parkings.length > 0 ? parkings : undefined,
      listing_with: listingsWith.length > 0 ? listingsWith : undefined,
      building_age: buildings.length > 0 ? buildings : undefined,
      floor_range: floorRanges.length > 0 ? floorRanges : undefined,
      time_on_rezide: timeOn.length > 0 ? timeOn : undefined,
      exit_direction: exitDirections.length > 0 ? exitDirections : undefined,
      preffered_apartment: preffered.length > 0 ? preffered : undefined,
      total_result: totalResultCount,
    };
    dispatch(updateFilterData(filterDataStore));
  }, [
    dispatch,
    Availabilities,
    bhks,
    furnishings,
    minBudgets,
    maxBudgets,
    minAreas,
    maxAreas,
    buildingTypes,
    propertyTypes,
    bathrooms,
    balconies,
    exitDirections,
    buildings,
    floorRanges,
    listingsWith,
    parkings,
    preffered,
    timeOn,
    searchQueries,
    totalResultCount,
  ]);

  // console.log('property searchwueries',searchQueries);


  const handleFilter = (key: string, value: string[] | number[]) => {
    const newParams = new URLSearchParams(params.toString());

    if (Array.isArray(value) && !value.length) {
      newParams.delete(key);
    } else {
      if (Array.isArray(value) && value.length > 0) {
        newParams.set(key, value.join(","));
      } else {
        newParams.set(key, value.toString());
      }
    }
    push(`?${newParams.toString()}`);
    setSearchQueries(value as string[])
  };

  const handleCityChange = (value: string) => {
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

  return (
    <>
      <div className={cn("px-6 pt-2", className)}>
        {!isDesktop && (
          <>
            {/* <div className=" w-full rounded"> */}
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
              className="border-none focus:outline-none"
            />
            {/* </div> */}
            <div className="mt-3 flex w-full items-center gap-2 overflow-hidden pb-2">
              <div className="flex w-full">
                <ScrollArea className="w-full whitespace-nowrap">
                  {searchQuery &&
                    searchQuery?.length > 0 &&
                    searchQuery.map((item: string, index: number) => (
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
                  <ScrollBar orientation="horizontal" />
                </ScrollArea>
              </div>
            </div>
          </>
        )}
        {!isDesktop && (
          <Card className="p-5">
            <h3 className="mb-4 text-sm font-semibold uppercase">
              City
            </h3>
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
        )}

        {!isDesktop && (
          <Card className="mb-4 mt-4 p-5">
            <h3 className="mb-4 text-sm font-semibold uppercase">
              Availability
            </h3>
            <FormCheckbox
              options={availabilities as unknown as Options[]}
              name="Availability"
              checkboxType="checkbox"
              checkboxStyle="button"
              onValueChange={(value) => {
                setAvailabilities(value);
              }}
            />
          </Card>
        )}
        <Card className="p-5">
          <h3 className="mb-4 text-sm font-semibold uppercase">
            Property type
          </h3>
          <FormCheckbox
            options={projectTypes as unknown as Options[]}
            name="project_type"
            checkboxType="checkbox"
            checkboxStyle="button"
            onValueChange={(value) => {
              setPropertyTypes(value);
            }}
          />
        </Card>
        {!isDesktop && (
          <Card className="mt-4 p-5">
            <h3 className="mb-4 text-sm font-semibold uppercase">bhk</h3>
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
        )}
        <Card className="mt-4 p-5">
          <h3 className="mb-4 text-sm font-semibold uppercase">furnishing</h3>
          <FormCheckbox
            options={Furnishings as unknown as Options[]}
            name="furnishing"
            checkboxType="checkbox"
            checkboxStyle="button"
            onValueChange={(value) => {
              setFurnishings(value);
            }}
          />
        </Card>
        <Card className="mt-4 p-5">
          <h3 className="mb-4 text-sm font-semibold uppercase">BUDGET</h3>
          <div className="grid grid-cols-2 gap-4">
            <select
              value={minBudgets}
              onChange={(e) => {
                setMinBudget(e.target.value)

                if ((Number(maxBudgets) < Number(e.target.value)) || (Number(maxBudgets) === Number(e.target.value))) {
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
        </Card>
        <Card className="mt-4 p-5">
          <h3 className="mb-4 text-sm font-semibold uppercase">
            Building type
          </h3>
          <FormCheckbox
            options={BuildingTypes as unknown as Options[]}
            name="building_type"
            checkboxType="checkbox"
            checkboxStyle="button"
            onValueChange={(value) => {
              setBuildingTypes(value);
            }}
          />
        </Card>
        <Card className="mt-4 p-5">
          <h3 className="mb-4 text-sm font-semibold uppercase">Bathroom</h3>
          <FormCheckbox
            options={Bathrooms as unknown as Options[]}
            name="no_of_bathrooms"
            checkboxType="checkbox"
            checkboxStyle="button"
            onValueChange={(value) => {
              setBathrooms(value);
            }}
          />
        </Card>
        <Card className="mt-4 p-5">
          <h3 className="mb-4 text-sm font-semibold uppercase">
            No. of balconies
          </h3>
          <FormCheckbox
            options={Balconies as unknown as Options[]}
            name="no_of_balconies"
            checkboxType="checkbox"
            checkboxStyle="button"
            onValueChange={(value) => {
              setBalconies(value);
            }}
          />
        </Card>
        <Card className="mt-4 p-5">
          <h3 className="mb-4 text-sm font-semibold uppercase">
            No. of parkings
          </h3>
          <FormCheckbox
            options={Parkings as unknown as Options[]}
            name="no_of_parkings"
            checkboxType="checkbox"
            checkboxStyle="button"
            onValueChange={(value) => {
              setParkings(value);
            }}
          />
        </Card>
        <Card className="mt-4 p-5">
          <h3 className="mb-4 text-sm font-semibold uppercase">AREA</h3>
          <div className="grid grid-cols-2 gap-4">
            <select
              value={minAreas}
              onChange={(e) => {
                // console.log(e.target.value)
                setMinArea(e.target.value)

                if (Number(maxAreas) <= Number(e.target.value)) {
                  setMaxArea('')
                }
                // console.log(maxArea)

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
        <Card className="mt-4 p-5">
          <h3 className="mb-4 text-sm font-semibold uppercase">
            Age of building
          </h3>
          <FormCheckbox
            options={buildingAge as unknown as Options[]}
            name="building_age"
            checkboxType="checkbox"
            checkboxStyle="button"
            onValueChange={(value) => {
              setBuildings(value);
            }}
          />
        </Card>
        <Card className="mt-4 p-5">
          <h3 className="mb-4 text-sm font-semibold uppercase">Listing With</h3>
          <FormCheckbox
            options={listingWith as unknown as Options[]}
            name="listing_with"
            checkboxType="checkbox"
            checkboxStyle="button"
            onValueChange={(value) => {
              setListingWith(value);
            }}
          />
        </Card>
        <Card className="mt-4 p-5">
          <h3 className="mb-2 text-sm font-semibold uppercase">
            Prefered Apartment number total
          </h3>
          <p className="mb-4 text-sm text-[#6D6D6D]">
            For ex: Unit no 1402, total = 1+4+0+2 = 7
          </p>
          <FormCheckbox
            options={prefferedApartment as unknown as Options[]}
            name="preffered_apartment"
            checkboxType="checkbox"
            checkboxStyle="button"
            onValueChange={(value) => {
              setPreffered(value);
            }}
          />
        </Card>
        <Card className="mt-4 p-5">
          <h3 className="mb-4 text-sm font-semibold uppercase">
            Main door Exit direction
          </h3>
          <FormCheckbox
            options={exitDirection as unknown as Options[]}
            name="exit_direction"
            checkboxType="checkbox"
            checkboxStyle="button"
            onValueChange={(value) => {
              setExitDirections(value);
            }}
          />
        </Card>
        <Card className="mt-4 p-5">
          <h3 className="mb-4 text-sm font-semibold uppercase">Floor range</h3>
          <FormCheckbox
            options={floorRange as unknown as Options[]}
            name="floor_range"
            checkboxType="checkbox"
            checkboxStyle="button"
            onValueChange={(value) => {
              setFloorRanges(value);
            }}
          />
        </Card>
        <Card className="mt-4 p-5">
          <h3 className="mb-4 text-sm font-semibold uppercase">
            Time on Rezide
          </h3>
          <FormCheckbox
            options={timeOnRezide as unknown as Options[]}
            name="time_on_rezide"
            checkboxType="checkbox"
            checkboxStyle="button"
            onValueChange={(value) => {
              setTimeOn(value);
            }}
          />
        </Card>
      </div>
    </>
  );
};

export default Sale;
