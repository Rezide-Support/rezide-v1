"use client"

import React, { useState, useEffect, Suspense, lazy, useRef } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { ListingCard } from "@/components/elements/ListingCard";
import SearchBar from "@/components/elements/SearchBar";
import SearchResult from "@/components/elements/SearchResult";
import Section from "@/components/elements/Section";
import Pagination from "@/components/elements/Pagination";
import { useGetListingsNewQuery, useGetShortlistedQuery } from "@/lib/slice/api/listingApiSlice";
import Loader from "@/components/elements/Loader";
import { AllSaleListingOptions } from "@/data/GetData";
import {QueryClient, QueryClientProvider, useInfiniteQuery} from "@tanstack/react-query";
import { Skeleton } from "@/components/ui/skeleton";
import { ListingCard2 } from "@/components/elements/ListingCard2";
import { useAppDispatch, useAppSelector } from "@/lib/hooks";
import { Toaster } from "sonner";
import { updateFilterData } from "@/lib/slice/filterFormSlice";
interface SaleProps {
  params?: any;
  searchParams?: any;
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
  sortBy?: string;
}

const Sale = ({ searchParams }: SaleProps) => {
  const params = useSearchParams();
const pathName=usePathname()
const dispatch=useAppDispatch();
    const { userInfo } = useAppSelector((state) => state.auth);
const queryClient = new QueryClient();
  

  const filters: ParamsData = {}; // Add index signature to allow indexing with a string

  Array.from(params.entries()).forEach(([key, value]) => {
    (filters as any)[key] = value.split(",");
  });



  const param = filters as ParamsData;
  //get url data
  const pageNo = Number(param.page ? param.page : 1); //default 1
  const pageSize = Number(param.pageSize ? param.pageSize : 9); //default 9
  const sortBy = param.sortBy ? param.sortBy : undefined;
  const property_purpose = param.property_purpose
    ? param.property_purpose
    : "sale";
  const project_id = param.project_id ? param.project_id : undefined;
  const availability = param.availability ? param.availability : undefined;
  const project_type = param.project_type ? param.project_type : undefined;
  const bhk = param.bhk ? param.bhk : undefined;
  const furnishing = param.furnishing ? param.furnishing : undefined;
  const building_type = param.building_type ? param.building_type : undefined;
  const minBudget = param.minBudget ? param.minBudget : undefined;
  const maxBudget = param.maxBudget ? param.maxBudget : undefined;
  const minArea = param.minArea ? param.minArea : undefined;
  const maxArea = param.maxArea ? param.maxArea : undefined;
  const no_of_bathrooms = param.no_of_bathrooms
    ? param.no_of_bathrooms
    : undefined;
  const no_of_balconies = param.no_of_balconies
    ? param.no_of_balconies
    : undefined;
  const no_of_parkings = param.no_of_parkings
    ? param.no_of_parkings
    : undefined;
  const listing_with = param.listing_with ? param.listing_with : undefined;
  const building_age = param.building_age ? param.building_age : undefined;
  const floor_range = param.floor_range ? param.floor_range : undefined;
  const time_on_rezide = param.time_on_rezide
    ? param.time_on_rezide
    : undefined;
  const exit_direction = param.exit_direction
    ? param.exit_direction
    : undefined;
  const preffered_apartment = param.preffered_apartment
    ? param.preffered_apartment
    : undefined;
  const project = param.project ? param.project : undefined;
  const searchQuery = param.searchQuery ? param.searchQuery : undefined;
  const cityParam = param.city ? param.city : undefined;
  const [city, setCity] = React.useState<string | undefined>(cityParam?.[0]);

  const filterListingData = {
    ...(city && { city: [city] }),
    page: pageNo,
    pageSize: pageSize,
    project: project,
    project_id: project_id,
    project_names_localities: searchQuery,
    property_purpose: property_purpose,
    availability: availability,
    project_type: project_type,
    bhk: bhk,
    furnishing: furnishing,
    minBudget: minBudget,
    maxBudget: maxBudget,
    minArea: minArea,
    maxArea: maxArea,
    building_type: building_type,
    no_of_bathrooms: no_of_bathrooms,
    no_of_balconies: no_of_balconies,
    no_of_parkings: no_of_parkings,
    listing_with: listing_with,
    building_age: building_age,
    floor_range: floor_range,
    time_on_rezide: time_on_rezide,
    exit_direction: exit_direction,
    preffered_apartment: preffered_apartment,
    sortBy: sortBy?.toString(),
  };

  const { data: getListings, isFetching,isLoading } = useGetListingsNewQuery(
    filterListingData,
    { refetchOnMountOrArgChange: true }
  );

  React.useEffect(() => {
    if (cityParam && Array.isArray(cityParam) && cityParam[0]) {
      setCity(cityParam[0]);
      return;
    }
    if (typeof window === "undefined") return;
    try {
      const storedCity = localStorage.getItem("selected_city");
      if (storedCity) {
        setCity(storedCity);
      }
    } catch {
      // ignore read errors
    }
  }, [cityParam]);

  React.useEffect(() => {
    if (typeof window === "undefined") return;
    const handler = () => {
      try {
        const storedCity = localStorage.getItem("selected_city");
        setCity(storedCity || undefined);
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

  const listings = getListings !== undefined ? getListings.data : "";
  const total = getListings !== undefined ? getListings.result_sale : "";
  console.log(isFetching,isLoading)
  const filterData = {
    total: total,
    pageSize: pageSize,
    pageNo: pageNo,
    searchParams: searchParams,
  };
      const {
        data: shortlisted,
        isLoading: isShortlistLoading,
        refetch: refetchShortlist,
      } = useGetShortlistedQuery(`${userInfo?.data?.id}`, {
        skip: !userInfo?.data,
        refetchOnMountOrArgChange: userInfo?.data,
      });
  

  return (
    // <QueryClientProvider client={queryClient}>
      <>
        <>
          <Section className="pt-4">
            <SearchBar buttonActive="sale" searchParams={params} />
          </Section>
          {!isLoading &&<Section className="">
            <SearchResult data={filterData} SortOptions={AllSaleListingOptions} isLoading={isFetching} />
          </Section>}
          <Section className="py-4">
          {/* <MyComponent /> */}

          
      {isLoading||isFetching ? (<div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3">{[1,2,3].map((item: any, index: number) => (
        <div key={index} className="flex flex-col space-y-3 overflow-hidden lg:max-w-screen-sm">
           <Skeleton className="h-[240px] w-full rounded-xl" />
           <div className="space-y-2">
             <Skeleton className="h-4 w-full" />
             <Skeleton className="h-4 w-full" />
           </div>
         </div>
      ))}
      </div>)
       :(<div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3">
              {listings &&
                listings.map((item: any, index: number) => (
                  <ListingCard2 key={index} listing={item} show={true} isLoading={isLoading} brokerData={item?.brokerData} shortlisted={isShortlistLoading?[]:shortlisted} refetchShortlist={refetchShortlist}/>
                ))}
            </div>
          )}
          </Section>
          <Section className="py-4">
            <Pagination data={filterData} />
          </Section>
        </>

    </>
      // </QueryClientProvider>
  );
};

export default Sale;
