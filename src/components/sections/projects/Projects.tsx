"use client";
import React from "react";
import { useSearchParams } from "next/navigation";
import SearchResult from "@/components/elements/SearchResult";
import Section from "@/components/elements/Section";
import Pagination from "@/components/elements/Pagination";
import Loader from "@/components/elements/Loader";
import { useGetProjectsByFiltersQuery } from "@/lib/slice/api/projectApiSlice";
import {
  ProjectData,
  ProjectFullWidthCard,
} from "@/components/elements/ProjectFullWidthCard";
import { Element } from "../buildings/Buildings";
import ProjectsSearchBar from "@/components/elements/ProjectsSearchBar";
import { ProjectsSearchTabs } from "@/constants/ProjectsSearchBar";
import { ProjectsParamsData, ProjectsProps } from "@/types/Projects";
import { useAppDispatch } from "@/lib/hooks";
import { updateFilterData } from "@/lib/slice/filterFormSlice";
import { Skeleton } from "@/components/ui/skeleton";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { useIsMobile } from "@/hooks/use-mobile";
import { ProjectFullWidthCard2 } from "@/components/elements/ProjectFullWidthCard2";

const Projects = ({ activeTab, searchParams }: ProjectsProps) => {
  const params = useSearchParams();
  const dispatch = useAppDispatch();
  const filters: ProjectsParamsData = {}; // Add index signature to allow indexing with a string

  Array.from(params.entries()).forEach(([key, value]) => {
    (filters as any)[key] = value.split(",");
  });
  
  const isMobile=useIsMobile();

  const param = filters as ProjectsParamsData;
  console.log("param", param.page);
  const pageNo = !param.page ? 1 : Number(param.page||1); //default 1
  const pageSize = Number(param.pageSize ? param.pageSize : 9); //default 9
  const cityParam = param.city ? param.city : undefined;
  const [city, setCity] = React.useState<string | undefined>(undefined);
  const sortBy = param.sortBy ? param.sortBy : undefined;
  const projectAge = React.useMemo(() => activeTab !== ProjectsSearchTabs.all.param ? [activeTab] : [], [activeTab]);

  // Initialize the arrays
  let searchQueryArray: Element[] = [];
  if (param.searchQuery) {
    if (param.page) {
      const pageParam = new URLSearchParams();
      pageParam.delete("page");
    }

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
  const project_uc: string | never[] = param.project_uc ? param.project_uc : [];
  const project_rtm: string | never[] = param.project_rtm
    ? param.project_rtm
    : [];
  const building_type: string | never[] = param.building_type
    ? param.building_type
    : [];
  const project_type: string | never[] = param.project_type
    ? param.project_type
    : [];
  const bhk: string | never[] = param.bhk ? param.bhk : [];
  const budget_min = param.minBudget ? param.minBudget : null;
  const budget_max = param.maxBudget ? param.maxBudget : null;
  const area_min = param.minArea ? param.minArea : null;
  const area_max = param.maxArea ? param.maxArea : null;
  const project_with=param.project_with? param.project_with:null;
  const project_age=param.project_age? param.project_age:[];
  const project_subregions=param.subRegions? param.subRegions:[];
  const views=param.views? param.views:[];
  const selectedBudget=param.selectedBudget? param.selectedBudget:[];

  // Filter region if sub_region is absent and filter sub_region if locality is absent
  const singleFilter =
    locality.length > 0
      ? locality
      : sub_region.length > 0
        ? sub_region
        : region;

  // Merge the arrays into one
  const mergedArray: Element[] = [
    ...searchQueryArray,
    ...project_subregions,
  ];

  console.log("inspect",searchQueryArray, project_subregions)

  const filterProjectData = {
    page: pageNo,
    pageSize: pageSize,
    ...(city && { city: [city] }),
    regions: region,
    subRegions: project_subregions ,
    views: views,
    project_names_localities_subRegions: searchQueryArray ,
    project_age: project_age, //Type String Array //["New Launch","Under construction","Ready to Move"]
    under_construction: project_uc, //Type String Array //Options ["< 1 Year","1 Year","2 Years","3 Years","> 3 Years"]
    ready_to_move: project_rtm, //Type String Array //Options ["< 1 Year","1 to 3 Years","3 to 5 Years","5 to 10 Years","10 to 20 Years","> 20 Years"]
    building_type: building_type, //Type String Array //Options ["Apartment","Villa","Independent Houses","Pent House","Duplex","Jodi"]
    project_type: project_type, //Type String Array //Options ["650c671ba3021fab1835c038"//Gated Amenities,"650c6732a3021fab1835c045"//Standalone,"65320fb5d47054bedb0a9c28"//Gated No Amenities,"655ca24bce88a45e413f05bc"//Standalone Amenities]
    bhks: bhk, //Type String Array //["1 BHK", "1.5 BHK", "2 BHK", "2.5 BHK", "3 BHK", "3.5 BHK", "4 BHK", "4.5 BHK", "5 BHK", "5+ BHK", "Studio"]
    ...(budget_min!==null && {budget_min:budget_min}), //Type INT //Default null
    ...(budget_max!==null && {budget_max:budget_min}), //Type INT //Default null
    ...(area_min!==null && {area_min:area_min}), //Type INT //Default null
    ...(area_max!==null && {area_max:area_max}), //Type INT //Default null
    sortBy: sortBy?.toString(),
    selectedBudget: selectedBudget,
    ids: [], // for specific project ids
     ...(project_with!==null && {project_with:project_with})
  };

  const { data: getProjects,isFetching, isLoading, refetch:projectRefetch } = useGetProjectsByFiltersQuery(
    filterProjectData,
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

  // console.log('filterProjectData ',isFetching,filterProjectData)
  const projects = getProjects ? getProjects.data : [];
  const total = getProjects ? getProjects.result_count : "";
  const filterData = {
    total: total,
    pageSize: pageSize,
    pageNo: pageNo,
    searchParams: searchParams,
  };

  // console.log('isFetching,isLoading',isFetching,isLoading)
// console.log('projects project_age',project_age, searchParams)
  React.useEffect(() => {
    const filterDataStore = {
      buttonActive: activeTab,
      total_result: total,
      project_names_localities_subRegions: project_subregions,
      project_age: project_age,
      selectedBudget: selectedBudget,
      views: views,
      bhk: bhk,
      
      sortBy: sortBy,
    };
    // console.log('filterDataStore',filterDataStore);
    // console.log('results:',total);
    dispatch(updateFilterData(filterDataStore));
  }, [dispatch, activeTab, total, sortBy]);
  const isDesktop = useMediaQuery("(min-width: 992px)");

  return (
    <>
      {/* {isLoading ? (
        <Loader />
      ) : ( */}
        <>
          <Section className="pt-4">
            <ProjectsSearchBar
              buttonActive={activeTab || ProjectsSearchTabs.all.key}
              searchParams={params}
            />
          </Section>
          <Section className="hidden lg:block">
            <SearchResult data={filterData} isLoading={isFetching} />
          </Section>
          {isLoading||isFetching?(
            <Section className="py-4">
            <div className="flex flex-col gap-4">
              {projects &&
               ( [1,2,3,4].map((item, index: number) => (
                  <div key={index}>
                  {/* {isMobile ? (
                    <div className="flex flex-col space-y-3 overflow-hidden lg:max-w-screen-sm">
                    <Skeleton className="h-[240px] w-full rounded-xl" />
                    <div className="space-y-2">
                      <Skeleton className="h-4 w-full" />
                      <Skeleton className="h-4 w-full" />
                    </div>
                  </div>
                  ) : (
                    <>
                    <Skeleton className="flex h-[400px] w-full flex-col gap-4 p-4">
                      <div className="grid h-[300px] w-full grid-cols-12 gap-4 rounded-xl">
                        <div className="col-span-3 h-full">
                          <Skeleton className="h-full w-full rounded-xl" />
                        </div>
                        <div className="col-span-7 h-full">
                          <Skeleton className="h-full w-full rounded-xl" />
                        </div>
                        <div className="col-span-2 h-full">
                          <Skeleton className="h-full w-full rounded-xl" />
                        </div>
                      </div>
                      <Skeleton className="h-[100px] w-full" />
                    </Skeleton>
                    </>
                    
                  )} */}
                  <div className=" flex sm:hidden flex-col space-y-3 overflow-hidden lg:max-w-screen-sm">
                    <Skeleton className="h-[240px] w-full rounded-xl" />
                    <div className="space-y-2">
                      <Skeleton className="h-4 w-full" />
                      <Skeleton className="h-4 w-full" />
                    </div>
                  </div>

                  <Skeleton className="sm:flex hidden h-[400px] w-full flex-col gap-4 p-4">
                      <div className="grid h-[300px] w-full grid-cols-12 gap-4 rounded-xl">
                        <div className="col-span-3 h-full">
                          <Skeleton className="h-full w-full rounded-xl" />
                        </div>
                        <div className="col-span-7 h-full">
                          <Skeleton className="h-full w-full rounded-xl" />
                        </div>
                        <div className="col-span-2 h-full">
                          <Skeleton className="h-full w-full rounded-xl" />
                        </div>
                      </div>
                      <Skeleton className="h-[100px] w-full" />
                    </Skeleton>
                </div>
                )
                ))}
            </div>
          </Section>
        ):
        ( 
        <Section className="py-4">
            <div className="flex flex-col gap-4">
              {/* {projects &&
                projects.map((item: ProjectData, index: number) => (
                  <ProjectFullWidthCard2
                  isFetching={isFetching}
                    key={index}
                    projectData={item}
                    show={true}
                  />
                ))} */}
                {projects &&
                projects.map((item: ProjectData, index: number) => (
                  <ProjectFullWidthCard
                  isFetching={isFetching}
                    key={index}
                    projectData={item}
                    show={true}
                  />
                ))}
            </div>
          </Section>
           ) 
           } 
          <Section className="py-4">
            <Pagination data={filterData} />
          </Section>
        </>
      {/* )} */}
    </>
  );
};

export default Projects;
