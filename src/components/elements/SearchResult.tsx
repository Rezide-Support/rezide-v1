import React from "react";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { AllProjectsOptions } from "@/data/GetData";
import { useSearchParams, useRouter } from "next/navigation";
import { useIsMobile } from "@/hooks/use-mobile";
import { useMediaQuery } from "@/hooks/useMediaQuery";

interface SearchResultProps {
  data?: any;
  SortOptions?: any;
  isLoading?: boolean;
  isSortVisible?: boolean;
}

type ProjectOption = {
  _id: string;
  name: string;
};

const SearchResult = ({ data, SortOptions = AllProjectsOptions, isSortVisible = true,isLoading=false }: SearchResultProps) => {
  // const defaultOption: ProjectOption = { _id: "default", name: "Sort by" };
  // const AllProjectsOptionss: ProjectOption[] = [defaultOption, ...SortOptions];
  const ProjectsOptionss: ProjectOption[] = SortOptions

    const isDesktop = useMediaQuery("(min-width: 992px)");
    const  isMobile=useIsMobile()
  
  const { push } = useRouter();
  const searchParams = useSearchParams();
  const params = new URLSearchParams(searchParams?.toString());
 

  const sortBy = params?.get("sortBy") ?? undefined;
  // const DesktopsortBy = params?.get("sortBy") ?? AllProjectsOptions[0].name;

  // console.log('sort',AllProjectsOptions[0].name)

  const DesktopSortBy = params?.get("sortBy") ?? undefined;

  const resetPageParam = () => {
    params.delete("page");
  };

  const handleDesktopFilter = (key: string, value: string) => { 
    if (Array.isArray(value) && !value.length) { 
      params.delete(key);
     } else { 
      if (Array.isArray(value) && value.length > 0) { 
        params.set(key, value.join(","));
       } else { 
        params.set(key, value.toString()); 
      } } 
       resetPageParam();
       push(`?${params.toString()}`); 
      };

  const handleFilter = (key: string, value: string) => {
    if (value === "default") {
      // When "Sort by" is selected, use the value for "latest"
      const latestOption = ProjectsOptionss.find(option => option.name.toLowerCase().includes("latest"));
      if (latestOption) {
        params.set(key, latestOption._id);
      } else {
        params.delete(key);
      }
    } else if (Array.isArray(value) && !value.length) {
      params.delete(key);
    } else {
      if (Array.isArray(value) && value.length > 0) {
        params.set(key, value.join(","));
      } else {
        params.set(key, value.toString());
      }
    }
    resetPageParam();
    push(`?${params.toString()}`);
  };

  const totalResults = Number(data?.total ?? 0);
  const pageSize = Number(data?.pageSize ?? 0);
  const currentPage = Number(data?.pageNo ?? 1);
  const hasPaginationWindow = totalResults > 0 && pageSize > 0;
  const startResult = hasPaginationWindow
    ? (currentPage - 1) * pageSize + 1
    : 0;
  const endResult = hasPaginationWindow
    ? Math.min(totalResults, startResult + pageSize - 1)
    : 0;
  const showSingleResult = startResult === endResult;

  return (
    <>
      <div className="my-4 gap-4 md:gap-0 flex justify-between">
        <div className="pt-2 text-sm flex text-[#000000]">
          {!isLoading&&(<><div className="hidden sm:block">
            <span className="mr-1">Showing</span>
            <b className="">{startResult}</b>
            {!showSingleResult && (
              <>
                <span className="m-1">to</span>
                <b>{endResult}</b>
              </>
            )}
            <span className="m-1">of</span>
          </div>
          <b>{totalResults}</b>
          <span className="ml-1">results</span></>)}
          {
            isLoading&&<span className="ml-1">Loading...</span>
          }
        </div>
        {isSortVisible && (
          <div className="flex items-center gap-1 text-sm">
            <span className="hidden sm:block text-sm pr-2"> Sort by</span>

            {!isDesktop && (
              <Select
                value={sortBy}
                onValueChange={(value) => handleFilter("sortBy", value as string)}
              >
                <SelectTrigger className="w-[140px] sm:w-[180px]">
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent align="end">
                  <SelectGroup>
                    {ProjectsOptionss.map((item, index: number) => {
                      return (
                        <SelectItem key={index} value={item._id}>
                          {item.name}
                        </SelectItem>
                      );
                    })}
                  </SelectGroup>
                </SelectContent>
              </Select>
            )}

            {isDesktop && (
              <Select
                value={DesktopSortBy}
                defaultValue={ProjectsOptionss[0]?.name}
                onValueChange={(value) => handleDesktopFilter("sortBy", value as string)}
              >
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder={ProjectsOptionss[0]?.name} />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    {/* <SelectLabel>Sort by:</SelectLabel> */}
                    {ProjectsOptionss.map((item, index: number) => {
                      return (
                        <SelectItem key={index} value={item?._id}>
                          {item?.name}
                        </SelectItem>
                      );
                    })}
                  </SelectGroup>
                </SelectContent>
              </Select>
            )}
          </div>
        )}
      </div>
    </>
  );
};

export default SearchResult;
