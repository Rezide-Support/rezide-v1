"use client";
import React, { useEffect } from "react";
import Pagination from "@/components/elements/Pagination";
import Section from "@/components/elements/Section";
import SearchBar from "@/components/elements/SearchBar";
import { NeighborhoodCard } from "@/components/elements/NeighborhoodCard";
import SearchResult from "@/components/elements/SearchResult";
import { localitydata, filterData } from "@/data/Data"; //dummy data
import {
  useGetLocalitiesFilterQuery,
  useGetLocalitiesQuery,
} from "@/lib/slice/api/localityApiSlice";
import { useGetCitiesQuery } from "@/lib/slice/api/repositoryApiSlice";
import Loader from "@/components/elements/Loader";
import { usePathname, useSearchParams } from "next/navigation";
import { Skeleton } from "@/components/ui/skeleton";
import { useDispatch } from "react-redux";
import { setisFocused } from "@/lib/slice/filterSlice";

interface ParamsData {
  page?: number;
  pageSize?: number;
  searchQuery?: string;
  city?: string;
  locality?: any;
  region?: any;
  sub_region?: any;
}

interface ParamsData {
  page?: number;
  pageSize?: number;
  property_purpose?: string;
  project_id?: string;
  availability?: string;
  project_type?: string;
  bhk?: string;
  furnishing?: string;
  building_type?: string;
  minBudget?: string;
  maxBudget?: string;
  minArea?: string;
  maxArea?: string;
  no_of_bathrooms?: string;
  no_of_balconies?: string;
  no_of_parkings?: string;
  listing_with?: string;
  building_age?: string;
  floor_range?: string;
  time_on_rezide?: string;
  exit_direction?: string;
  preffered_apartment?: string;
  project?: string;
  searchQuery?: string;
  city?: string;
}

interface LocalityProps {
  params?: any;
  searchParams?: any;
}
const Locality = ({ searchParams }: LocalityProps) => {
  const params = useSearchParams();

  const filters: ParamsData = {}; // Add index signature to allow indexing with a string

  Array.from(params.entries()).forEach(([key, value]) => {
    (filters as any)[key] = value.split(",");
  });

  const param = filters as ParamsData;

  const pageNo = Number(param.page ? param.page : 1); //default 1
  const pageSize = Number(param.pageSize ? param.pageSize : 12); //default 9
  const cityLabel = Array.isArray(param.city) ? param.city[0] : param.city;
  const [cachedCities, setCachedCities] = React.useState<any[]>([]);
  const [shouldFetchCities, setShouldFetchCities] = React.useState(false);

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

  const selectedCityId = React.useMemo(() => {
    if (!cityLabel) return undefined;
    const match = cachedCities.find(
      (c: any) =>
        c?.label === cityLabel || c?.name === cityLabel || c?.value === cityLabel
    );
    return match?._id;
  }, [cachedCities, cityLabel]);

  // Initialize the arrays
  let searchQueryArray = null;

  if (param.searchQuery) {
    // Check if searchQuery is an object and convert it to an array of its values if it is
    if (typeof param.searchQuery === "object") {
      searchQueryArray = Object.values(param.searchQuery);
    } else {
      // Handle other cases accordingly
      // For example, if searchQuery is not an object, you might want to handle it differently
    }
  }

  const region: Element[] = param.region ? param.region : null;
  const sub_region: Element[] = param.sub_region ? param.sub_region : null;

  const args = new URLSearchParams();
  args.set("page", `${pageNo}`);
  args.set("pageSize", `${pageSize}`);
  const url = `${args.toString()}`;

  const filterDataSearch = {
    sub_regions: sub_region,
    regions: region,
    searchQuery: searchQueryArray,
    ...(selectedCityId && { city: selectedCityId }),
  };

  const { data: getLocalities, isLoading } = useGetLocalitiesFilterQuery({
    url,
    filterDataSearch,
  });

  const localities = getLocalities !== undefined ? getLocalities.data : "";
  const total =
    getLocalities !== undefined
      ? getLocalities?.result_count
        ? getLocalities?.result_count
        : ""
      : ""; //default 108

  const filterData = {
    total: total,
    pageSize: pageSize,
    pageNo: pageNo,
    url: url,
    searchParams: searchParams,
  };



  return (
    <>
        <>
          <Section className="pt-4">
            <SearchBar buttonActive="locality" searchParams={params} />
          </Section>
          {!isLoading&&(<Section>
            <SearchResult data={filterData} isSortVisible={false} />
          </Section>)}
          <Section className="py-4">
          {isLoading ? (
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">{[1,2,3,4].map((item: any, index: number) => (
           <div key={index} className="flex flex-col space-y-3 overflow-hidden lg:max-w-screen-sm">
                       <Skeleton className="h-[150px] w-full rounded-xl" />
                       <div className="space-y-2">
                         <Skeleton className="h-4 w-full" />
                         <Skeleton className="h-4 w-full" />
                       </div>
                     </div>
        ))}
        </div>
      ) : (
            <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {localities &&
                localities.map((item: any, index: number) => (
                  <NeighborhoodCard
                    key={index}
                    localityID={item?._id}
                    data={item}
                    isLoading={isLoading}
                    show={true}
                  />
                ))}
            </div>
        )}
          </Section>
          <Section className="py-4">
            <Pagination data={filterData} />
          </Section>
        </>
    </>
  );
};

export default Locality;
