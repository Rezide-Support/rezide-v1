"use client";
import React, { useState, useEffect } from "react";
import Section from "@/components/elements/Section";
import { ProjectCard } from "@/components/elements/ProjectCard";
import Pagination from "@/components/elements/Pagination";
import SearchBar from "@/components/elements/SearchBar";
import SearchResult from "@/components/elements/SearchResult";
import {
  useGetListingAvailableMutation,
  useGetProjectsByFiltersQuery,
  useGetProjectsQuery,
} from "@/lib/slice/api/projectApiSlice";
import Loader from "@/components/elements/Loader";
import { usePathname, useSearchParams } from "next/navigation";
import { Skeleton } from "@/components/ui/skeleton";

interface ParamsData {
  page?: number;
  pageSize?: number;
  searchQuery?: string;
  city?: string;
  locality?: any;
  region?: any;
  sub_region?: any;
}

interface BuildingsProps {
  params?: any;
  searchParams?: any;
}

// Define the type of elements in the arrays
export type Element = string;

// Define the type of the merged array
export type MergedArray = Element[];

const Buildings = ({ searchParams }: BuildingsProps) => {
  const [availables, setAvailables] = useState<any[]>([]);
  const pathName=usePathname();

  const params = useSearchParams();

  const filters: ParamsData = {}; // Add index signature to allow indexing with a string

  Array.from(params.entries()).forEach(([key, value]) => {
    (filters as any)[key] = value.split(",");
  });

  const param = filters as ParamsData;

  const pageNo = Number(param.page ? param.page : 1); //default 1
  const pageSize = Number(param.pageSize ? param.pageSize : 9); //default 9
  const city = param.city ? param.city : undefined;

  // Initialize the arrays
  let searchQueryArray: Element[] = [];
  if (param.searchQuery) {
    delete param.page;
    // Check if searchQuery is an object and convert it to an array of its values if it is
    if (typeof param.searchQuery === "object") {
      searchQueryArray = Object.values(param.searchQuery);
    } else {
      // Handle other cases accordingly
      // For example, if searchQuery is not an object, you might want to handle it differently
    }
  }

  const region: Element[] = param.region ? param.region : [];
  const sub_region: Element[] = param.sub_region ? param.sub_region : [];
  const locality: Element[] = param.locality ? param.locality : [];

  // Filter region if sub_region is absent and filter sub_region if locality is absent
  const singleFilter =
    locality.length > 0
      ? locality
      : sub_region.length > 0
        ? sub_region
        : region;

  // Merge the arrays into one
  const mergedArray: MergedArray = [
    ...searchQueryArray,
    ...singleFilter,
    // ...locality,
    // ...region,
    // ...sub_region,
  ];

  const filterProjectData = {
    page: pageNo,
    pageSize: pageSize,
    ...(city && { city }),
    project_names_localities_subRegions: mergedArray,
    listingExist:"exist",
    sortBy:'listingExist'
  };

  const { data: getProjects, isLoading } = useGetProjectsByFiltersQuery(
    filterProjectData,
    { refetchOnMountOrArgChange: true }
  );

  const projects = getProjects !== undefined ? getProjects.data : "";
  const total = getProjects !== undefined ? getProjects.result_count : "";

  

  const filterData = {
    total: total,
    pageSize: pageSize,
    pageNo: pageNo,
    searchParams: searchParams,
  };

  return (
    <>
      
        <>
          <Section className="pt-4">
            <SearchBar buttonActive="buildings" searchParams={params} />
          </Section>
          {!isLoading&&<Section>
            <SearchResult data={filterData}  isSortVisible={false}/>
          </Section>}
          <Section className="py-4">
          
          {isLoading ? (
       <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3">{[1,2,3].map((item: any, index: number) => (
        <div key={index} className="flex flex-col space-y-3 overflow-hidden lg:max-w-screen-sm">
           <Skeleton className="h-[240px] w-full rounded-xl" />
         </div>
      ))}
      </div>
      ) : ( <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3">
              {projects &&
                projects.map((item: any, index: number) => (
                  <ProjectCard key={index} data={item} isLoading={isLoading} show={true} />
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

export default Buildings;
