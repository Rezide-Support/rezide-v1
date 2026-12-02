import { TabElement } from "@/components/elements/TabElement";
import React from "react";
import { useSearchParams } from "next/navigation";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Input } from "@/components/ui/input";
import { useGetLocalitySearchQuery } from "@/lib/slice/api/projectApiSlice";
import { useAppDispatch, useAppSelector } from "@/lib/hooks";
import { useRouter } from "next/navigation";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/elements/Icon";
import {
  ProjectHomeAvailabilityData,
  RentData,
  RentMaxBudget,
  RentMinBudget,
  SaleData,
  SaleMaxBudget,
  SaleMinBudget,
  bhkData,
} from "@/data/GetData";
import { Checkbox } from "@/components/ui/checkbox";
import Link from "next/link";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Label } from "@/components/ui/label";
import { CheckedState } from "@radix-ui/react-checkbox";
import { Badge } from "@/components/ui/badge";
import { updateFilterData } from "@/lib/slice/filterFormSlice";
import { SheetMenu } from "@/components/elements/SheetMenu";
import { FiltertList } from "@/components/elements/FilterList";
import { Separator } from "@/components/ui/separator";
import { makeUrl } from "@/features/filter/components/FilterForm";
import SheetFilter from "@/components/elements/SheetFilter";
import { FormSearch } from "@/components/elements/FormElements";
import { FilterBadge } from "@/components/elements/SearchBar";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { BrokerFormSearch } from "@/components/elements/BrokerFormElements";

export const formatCurrency = (number: number) => {
  if (number >= 10000000) {
    return `₹ ${number / 10000000} CR`;
  } else if (number >= 100000) {
    return `₹ ${number / 100000} L`;
  } else if (number >= 10000) {
    return `₹ ${number}`;
  } else {
    return `₹ ${number}`;
  }
};

const SearchFilter = ({ active }: { active: string }) => {
  const [searchQueries, setSearchQueries] = React.useState<any[]>([]);
  const [availabilities, setAvailabilities] = React.useState<string[]>([]);
  const [bhk, setBhk] = React.useState<string[]>([]);
  const [minBudget, setMinBudget] = React.useState<any>();
  const [maxBudget, setMaxBudget] = React.useState<any>();
  const [isOpen, setIsOpen] = React.useState<boolean>(false);
  const [openBudget, setOpenBudget] = React.useState<boolean>(false);
  const [showMin, setShowMin] = React.useState<boolean>(false);
  const [showMax, setShowMax] = React.useState<boolean>(false);
  const dispatch = useAppDispatch();
  const filterData = useAppSelector((state) => state.filterData);
  const searchParams = useSearchParams();
  const { push } = useRouter();

  React.useEffect(() => {
    setSearchQueries((prevState) =>
      Array.isArray(prevState) ? prevState : []
    );
  }, []);

  React.useEffect(() => {
    const filterDataStore = {
      page: 1,
      pageSize: 9,
      property_purpose: active,
      availability: availabilities.length > 0 ? availabilities : undefined,
      searchQuery: searchQueries.length > 0 ? searchQueries : undefined,
      bhk: bhk.length > 0 ? bhk : undefined,
      minBudget: minBudget ? minBudget : undefined,
      maxBudget: maxBudget ? maxBudget : undefined,
    };
    dispatch(updateFilterData(filterDataStore));
  }, [
    dispatch,
    availabilities,
    bhk,
    minBudget,
    maxBudget,
    active,
    searchQueries,
  ]);

  // Search Query
  const [inputValue, setInputValue] = React.useState("");

  const {
    data: getProjects,
    isFetching: fetchingData,
    isLoading: loadingData,
  } = useGetLocalitySearchQuery(inputValue !== "" ? (active === "broker" ? `${inputValue}/broker` : inputValue) : null);
  const projects = getProjects !== undefined ? getProjects.result : "";
  const availabilityData = active === "rent" ? RentData : (active=="project"?ProjectHomeAvailabilityData:SaleData);
  const minBudgetData = active === "rent" ? RentMinBudget : SaleMinBudget;
  const maxBudgetData = active === "rent" ? RentMaxBudget : SaleMaxBudget;

  const results=getProjects !== undefined ?getProjects.result.filter((result:any)=>result.source!='Agent'):''
  // console.log(results);

  const convertMinBudget = minBudget ? formatCurrency(minBudget) : "";
  const convertMaxBudget = maxBudget ? formatCurrency(maxBudget) : "";

  const handleSelect = (value: string[], setItem: any) => {
    setItem(value);
  };

  const handleMinBudget = (value: number) => {
    setMinBudget(value);
    setShowMin(false);
    setShowMax(!showMax);
  };

  const handleMaxBudget = (value: number) => {
    setMaxBudget(value);
    setShowMin(!showMin);
    setShowMax(false);
    setOpenBudget(false);
  };

  const handleMinBudgetChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    setMinBudget(event.target.value);
  };

  const handleMaxBudgetChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    setMaxBudget(event.target.value);
  };

  const toggleMinBudget = () => {
    setShowMin(!showMin);
  };

  const toggleMaxBudget = () => {
    setShowMax(!showMax);
  };

  const inputMinBudget = convertMinBudget ? convertMinBudget : "";
  const inputMaxBudget = convertMaxBudget ? convertMaxBudget : "";
  const inputBudget =
    inputMinBudget && inputMaxBudget
      ? `${inputMinBudget} - ${inputMaxBudget}`
      : inputMinBudget
        ? `Greater than ${inputMinBudget}`
        : inputMaxBudget
          ? `Upto ${inputMaxBudget}`
          : "Budget";

  const handleDropdownClick = () => {
    setIsOpen((prev) => !prev);
  };

  let FilterDataURL = {
    searchQuery: filterData?.searchQuery,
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
  };



  const handleRemoveFilter = (id: string) => {
    setSearchQueries((prevValues) =>
      prevValues.filter((searchQueries) => searchQueries !== id)
    );
  };

  const handleButtonClick = () => {
    const searchParams = new URLSearchParams();
    if(active!="project"){
      FilterDataURL={...FilterDataURL,...{availability: filterData?.availability}};
    }
    if(active!=="broker"){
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
  }

    if (active === 'broker') {
      searchQueries.forEach((query) => {
        if (typeof query === 'object' && query.source) {
          if (query.source === 'locality') {
            searchParams.set('locality', query.name || '');
          } else if (query.source === 'Sub Region') {
            searchParams.set('subRegions', query.name || '');
          } else if (query.source === 'project') {
            searchParams.set('projects', query.name || '');
          } else if(query.source==='Broker'){
            searchParams.set('broker', query.name||'')

          } else if (query.source === 'agent') {
            searchParams.set('agents', query.name || '');
          }
        }
      });
      
      push(`/find-broker/search?${searchParams.toString()}`);
    } else if (active.toLowerCase() === "project") {
      push(`projects/${availabilities.length>0?availabilities[0]:"all"}?${searchParams?.toString()}`);
    } else {
      push(`find-property/${active}?${searchParams?.toString()}`);
    }
    // setIsSheetOpen(isSheetOpen);
  };

  const handleFilter = (value: any) => {
    setSearchQueries((prevValues) => [...prevValues, value]);
    const params = new URLSearchParams();

    if (value?.source === "locality") {
      params.set("locality", value?.name);
    } else if (value?.source === "Sub Region") {
      params.set("subRegions", value?.name);
    } else if (value?.source === "project") {
      params.set("projects", value?.name);
    } else if (value?.source === "Broker") {
      params.set('broker',  value?.name||'')
    } else if(value?.source==='Agent'){
      push(`/brokers/${value?.source === "Agent" ? `${encodeURIComponent(value?.firm_name)}/${value._id}` : value.name}`);
    } else {
      params.set("searchQuery", value?.name || value);
    }

    if (active.toLowerCase() === "broker") {
      if (params.size > 0) {
        push(`/find-broker/search?${params.toString()}`);
      } else {
        push(`/brokers/${value?.source === "Agent" ? `${encodeURIComponent(value?.firm_name)}/${value._id}` : value.name}`);
      }
    } else if(active.toLowerCase()!=="project"){
      const currentParams = new URLSearchParams(searchParams?.toString());
      params.forEach((value, key) => {
        currentParams.set(key, value);
      });
      push(`find-property/${active}?${currentParams?.toString()}`);
    }
  };

  const handleInputBlur = React.useCallback(() => {
    setTimeout(() => {
      setIsOpen(false);
    }, 200);
  }, [setIsOpen]);

  // console.log('searchQueries',searchQueries)

  const isDesktop = useMediaQuery("(min-width: 992px)");
  return (
    <>
      <div className="relative flex">
        <div className="relative w-full">
          <div className="relative grid">
            <div className="flex">
              {/* <FormField
                name="city"
                render={({ field }) => (
                  <FormItem>
                    <FormControl>
                      <Select
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                        value={field.value}
                      >
                        <SelectTrigger className="hidden h-12 w-36 rounded-none border-none bg-[#fff] p-2 text-xs font-medium text-[#000000] shadow-none focus-within:outline-none focus:ring-0 focus-visible:ring-0 md:flex">
                          <SelectValue placeholder="Select" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="mumbai">Mumbai</SelectItem>
                        </SelectContent>
                      </Select>
                    </FormControl>
                    <FormMessage className="ml-1" />
                  </FormItem>
                )}
              />
              <Separator orientation="vertical" /> */}
              <div className="h-12 items-center rounded-full border-none border-input bg-transparent shadow-none focus-within:outline-none flex">
                {active.toLowerCase() === "broker" ? (
                <>
                <BrokerFormSearch
                      placeholder="Search by Name, firm, building or locality"
                      searchParams={searchParams}
                      keywords={projects}
                      inputValue={inputValue}
                      setInputValue={setInputValue}
                      isLoading={loadingData}
                      onValueChange={(value: any) => {
                        handleFilter(value);
                      }}
                      className="sm:w-[45.3rem] px-5 w-[295px] border-r border-none bg-transparent border-[#EAEAEA] shadow-none outline-none focus-within:outline-none focus-visible:ring-0"
                    />
                </>
                ):(
                <>
                <FormSearch
                  placeholder="Search for locality or project"
                  searchParams={searchParams}
                  keywords={results}
                  inputValue={inputValue}
                  setInputValue={setInputValue}
                  isLoading={loadingData}
                  onValueChange={(value) => {
                    handleFilter(value as string[]);
                  }}
                  className="sm:w-[383px] px-5 w-[292px] border-r border-none bg-transparent border-[#EAEAEA] shadow-none outline-none focus-within:outline-none focus-visible:ring-0"
                />
                </>
              )}
              {active.toLowerCase()!=="broker"&&(<>
                <Separator orientation="vertical" className="sm:block hidden"/>
                 <div className="flex">
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant="outline"
                      className="sm:flex w-28 hidden items-center justify-center gap-2 border-none bg-white hover:bg-transparent shadow-none text-xs"
                    >
                      {availabilities && availabilities.length > 0 ? (
                        <span className="truncate">
                          {
                            availabilityData.find(
                              (a) => a._id === availabilities[0]
                            )?.name
                          }{" "}
                          {availabilities.length > 1
                            ? `(+${availabilities.length - 1})`
                            : ""}
                        </span>
                      ) : (
                        "Availability"
                      )}

                      <Icon name="FaChevronDown" className="ml-2" />
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent
                    align="start"
                    className="-ml-1 w-[calc(100%+80px)] p-0"
                  >
                    <ScrollArea className="no-scrollbar max-h-48 overflow-y-auto">
                      <div className="grid gap-4">
                        <div className="grid gap-2">
                          {availabilityData.map((item, index) => {
                            const isChecked = (
                              availabilities as string[]
                            ).includes(item._id);
                            return (
                              <div
                                key={index}
                                className="flex items-center gap-4 border-b border-[#EAEAEA] p-3"
                              >
                                <Checkbox
                                  id={`availability_${index}`}
                                  checked={isChecked}
                                  onCheckedChange={(checked) =>
                                    checked
                                      ? handleSelect(
                                          availabilities &&
                                            availabilities.length > 0&&active!="project"
                                            ? [...availabilities, item?._id]
                                            : [item?._id],
                                          setAvailabilities
                                        )
                                      : handleSelect(
                                          availabilities &&
                                            availabilities.length > 0
                                            ? [...availabilities].filter(
                                                (a) => a !== item?._id
                                              )
                                            : [item?._id],
                                          setAvailabilities
                                        )
                                  }
                                />
                                <Label
                                  htmlFor={`availability_${index}`}
                                  className="text-xs font-normal"
                                >
                                  {item?.name}
                                </Label>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    </ScrollArea>
                  </PopoverContent>
                </Popover>
              </div>
              {/* bhk filter */}
              <Separator orientation="vertical" className="sm:block hidden"/>
              <div className="flex">
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant="outline"
                      className="sm:flex w-28 hidden border-none hover:bg-transparent bg-white shadow-none items-center justify-between rounded-full text-xs"
                    >
                      {bhk && bhk.length > 0 ? (
                        <span className="truncate">
                          {bhkData.find((a) => (active=="project"?a.name:a._id) === bhk[0])?.name}{" "}
                          {bhk.length > 1 ? `(+${bhk.length - 1})` : ""}
                        </span>
                      ) : (
                        "BHK"
                      )}

                      <Icon name="FaChevronDown" className="ml-2 h-2 w-2" />
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent
                    align="start"
                    className="-ml-1 w-[calc(100%+80px)] p-0"
                  >
                    <ScrollArea className="h-48">
                      <div className="grid gap-4">
                        <div className="grid gap-2">
                          {bhkData.map((item, index) => {
                            const isChecked = (bhk as string[]).includes(
                              (active=="project"?item.name:item._id)
                            );
                            return (
                              <div
                                key={index}
                                className="flex items-center gap-4 border-b border-[#EAEAEA] p-3"
                              >
                                <Checkbox
                                  id={`bhk_${index}`}
                                  checked={isChecked}
                                  onCheckedChange={(checked) =>
                                    checked
                                      ? handleSelect(
                                          bhk && bhk.length > 0
                                            ? [...bhk, (active=="project"?(item?.name):(item?._id))]
                                            : [(active=="project"?(item?.name):(item?._id))],
                                          setBhk
                                        )
                                      : handleSelect(
                                          bhk && bhk.length > 0
                                            ? [...bhk].filter(
                                                (a) => a !== (active=="project"?(item?.name):(item?._id))
                                              )
                                            : [(active=="project"?(item?.name):(item?._id))],
                                          setBhk
                                        )
                                  }
                                />
                                <Label
                                  htmlFor={`bhk_${index}`}
                                  className="text-xs font-normal"
                                >
                                  {item?.name}
                                </Label>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    </ScrollArea>
                  </PopoverContent>
                </Popover>
              </div>
              <Separator orientation="vertical" className="sm:block hidden"/>
              {/* budget filter */}
              <div className="hidden lg:flex">
                <Popover
                  open={openBudget}
                  onOpenChange={() => setOpenBudget(!openBudget)}
                >
                  <PopoverTrigger asChild>
                    <Button
                      variant="outline"
                      className="flex w-28 items-center hover:bg-transparent justify-between rounded-none shadow-none border-none bg-white text-xs"
                    >
                      <span className="truncate">{inputBudget}</span>
                      <Icon name="FaChevronDown" className="ml-2 h-2 w-2" />
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-56">
                    <ScrollArea className="no-scrollbar max-h-48 overflow-y-auto">
                      <div className="grid gap-4">
                        <div className="grid gap-2">
                          <div className="grid grid-cols-2 items-center gap-2">
                            <Input
                              placeholder="Min."
                              value={minBudget}
                              onChange={handleMinBudgetChange}
                              // onClick={toggleMinBudget}
                              onFocus={() => {
                                setShowMin(true);
                                setShowMax(false);
                              }}
                              onBlur={() =>
                                setTimeout(() => setShowMin(false), 200)
                              }
                              className="col-span-1 text-xs"
                            />
                            <Input
                              placeholder="Max."
                              value={maxBudget}
                              onChange={handleMaxBudgetChange}
                              // onClick={toggleMaxBudget}
                              onFocus={() => {
                                setShowMax(true);
                                setShowMin(false);
                              }}
                              onBlur={() =>
                                setTimeout(() => setShowMax(false), 200)
                              }
                              className="col-span-1 text-xs"
                            />
                          </div>
                          <div className="grid grid-cols-2 gap-2">
                            <ul className="">
                              {showMin && (
                                <>
                                  <li
                                    className="cursor-pointer border-b border-[#EAEAEA] p-2 text-xs"
                                    onClick={() => handleMinBudget(0)}
                                  >
                                    Min
                                  </li>
                                  {minBudgetData.map(
                                    (item: any, index: number) => (
                                      <li
                                        key={index}
                                        className="cursor-pointer border-b border-[#EAEAEA] p-2 text-xs"
                                        onClick={() =>
                                          handleMinBudget(item?._id)
                                        }
                                      >
                                        ₹ {item?.name}
                                      </li>
                                    )
                                  )}
                                </>
                              )}
                            </ul>
                            <ul className="">
                              {showMax && (
                                <>
                                  <li
                                    className="cursor-pointer border-b border-[#EAEAEA] p-2 text-xs"
                                    onClick={() => handleMaxBudget(0)}
                                  >
                                    Max
                                  </li>
                                  {maxBudgetData.map(
                                    (item: any, index: number) => {
                                      const minBudgetDatas = minBudget
                                        ? +minBudget
                                        : 0;
                                      return (
                                        item?._id > minBudgetDatas && (
                                          <li
                                            key={index}
                                            className="cursor-pointer border-b border-[#EAEAEA] p-2 text-xs"
                                            onClick={() =>
                                              handleMaxBudget(item?._id)
                                            }
                                          >
                                            ₹ {item?.name}
                                          </li>
                                        )
                                      );
                                    }
                                  )}
                                </>
                              )}
                            </ul>
                          </div>
                        </div>
                      </div>
                    </ScrollArea>
                  </PopoverContent>
                </Popover>
              </div>
              </>)}
                
                <Button
                  type="button"
                  variant={"default"}
                  onClick={handleButtonClick}
                  className="mr-1 p-[10px] rounded-full focus:outline-none focus:ring-0 focus:ring-ring disabled:pointer-events-none disabled:opacity-50"
                >
                  <Icon name="LuSearch" className="h-4 w-4 stroke-[#fff]" />
                </Button>
                {/* <FormField
                  name="search"
                  render={({ field }) => (
                    <FormItem>
                      <FormControl>
                        <div className="flex h-12 flex-wrap items-center rounded-none border-none border-input bg-white shadow-none focus-within:outline-none">
                          <Input
                            type="text"
                            value={keyword}
                            onChange={handleInputChange}
                            // onClick={handleDropdownClick}
                            onFocus={() => setIsOpen(true)}
                            onBlur={handleInputBlur}
                            placeholder="Search for location or building"
                            className="flex w-[383px] flex-1 rounded-md border-none bg-transparent px-3 py-2 text-xs shadow-none outline-none placeholder:text-muted-foreground focus-visible:ring-0 disabled:cursor-not-allowed disabled:opacity-50"
                          />
                          <Button
                            type="button"
                            variant={"default"}
                            onClick={handleButtonClick}
                            className="mr-1 p-[10px] focus:outline-none focus:ring-0 focus:ring-ring disabled:pointer-events-none disabled:opacity-50"
                          >
                            <Icon
                              name="LuSearch"
                              className="h-4 w-4 stroke-[#fff]"
                            />
                          </Button>
                        </div>
                      </FormControl>

                      <FormMessage />
                    </FormItem>
                  )}
                />
                {isOpen && (
                  <div className="absolute top-[3.2rem] z-10 w-[383px] rounded-md bg-white shadow-lg">
                    <ScrollArea className="scroll no-scrollbar max-h-56 w-[383px] overflow-y-auto rounded-md border">
                      <div className="grid">
                        {projects.length > 0 && keyword.length > 2 ? (
                          <div className="dropdown-content">
                            {projects.map((item: any, index: number) => (
                              <div
                                key={index}
                                className="flex cursor-pointer items-center justify-between border-b border-[#EAEAEA] px-4 py-3 text-sm hover:bg-[#F7F7F7]"
                                onClick={() => setKeyword(item?.name)}
                              >
                                <span className="text-sm font-medium">
                                  {item?.name}
                                </span>
                                <p className="text-xs capitalize text-muted-foreground">
                                  {item?.source}
                                </p>
                              </div>
                            ))}
                          </div>
                        ) : (
                          <div className="p-4">
                            <p className="text-xs">You can enter</p>
                            <ul className="mt-3 space-y-3">
                              <li className="flex items-center gap-x-2">
                                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary">
                                  <Icon
                                    name="LuMapPin"
                                    className="h-4 w-4 text-primary-foreground"
                                  />
                                </div>
                                <span className="text-sm text-muted-foreground">
                                  Area (i.e. Goregaon, Andheri)
                                </span>
                              </li>
                              <li className="flex items-center gap-x-2">
                                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary">
                                  <Icon
                                    name="LuNavigation"
                                    className="h-4 w-4 text-primary-foreground"
                                  />
                                </div>
                                <span className="text-sm text-muted-foreground">
                                  Locality (i.e. JVLR, Powai, etc.)
                                </span>
                              </li>
                              <li className="flex items-center gap-x-2">
                                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary">
                                  <Icon
                                    name="LuBuilding"
                                    className="h-4 w-4 text-primary-foreground"
                                  />
                                </div>
                                <span className="text-sm text-muted-foreground">
                                  Building (i.e. Oberoi Splendor)
                                </span>
                              </li>
                            </ul>
                          </div>
                        )}
                      </div>
                    </ScrollArea>
                  </div>
                )} */}
              </div>
              {/* <div className="hidden overflow-hidden lg:flex">
                <div className="space-y-2">
                  <Button
                    className="hidden h-12 w-full rounded-lg px-4 lg:flex"
                    onClick={handleButtonClick}
                    size={"icon"}
                  >
                    <Icon name="LuSearch" className="h-4 w-4 stroke-[#fff]" />
                  </Button>
                </div>
              </div> */}
            </div>
            <div className="flex w-full items-center rounded-none border-none border-input bg-transparent focus-within:outline-none focus-within:ring-1 focus-within:ring-ring md:hidden">
              {/* <SheetFilter
                active={active}
                content={() => (
                  <>
                    <FiltertList active={active} />
                  </>
                )}
              >
                <div className="flex w-full ">
                  <FormField
                    name="search"
                    render={({ field }) => (
                      <FormItem className="w-full">
                        <FormControl>
                          <div>
                            <Input
                              type="text"
                              placeholder="Search for location or building"
                              className="flex shadow-none w-[250px] py-5 rounded-full border-none bg-transparent text-xs outline-none placeholder:text-muted-foreground focus-visible:ring-0 disabled:cursor-not-allowed disabled:opacity-50 lg:w-[200px]"
                            />
                          </div>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              </SheetFilter> */}
              {/* <Button
                type="button"
                variant={"default"}
                onClick={handleButtonClick}
                className="mr-1 p-[10px] rounded-full focus:outline-none focus:ring-0 focus:ring-ring disabled:pointer-events-none disabled:opacity-50"
              >
                <Icon name="LuSearch" className="h-4 w-4 stroke-[#fff]" />
              </Button> */}
            </div>
            {searchQueries && searchQueries.length > 0 && (
              <>
                {/* <Separator className="my-3" /> */}
                <div className="flex absolute top-[3.5rem]  w-full items-center gap-2 ">
                  <div className="flex w-full ">
                    <ScrollArea className="w-full whitespace-nowrap">
                      {searchQueries &&
                        searchQueries?.length > 0 &&
                        searchQueries.map((item: any, index: number) => (
                          <FilterBadge
                            key={index}
                            name={item.name||item}
                            _id={item._id||item}
                            className="bg-white"
                            handleRemoveFilter={() => handleRemoveFilter(item)}
                            filterKey={"searchQuery"}
                          />
                        ))}
                      <ScrollBar orientation="horizontal" />
                    </ScrollArea>
                  </div>
                </div>
              </> 
            )}
            
          </div>
        </div>
      </div>
    </>
  );
};

export default SearchFilter;
