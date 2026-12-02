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

export const formatCurrency = (number: number) => {
  if (number >= 10000000) {
    return `₹ ${number / 10000000}CR`;
  } else if (number >= 100000) {
    return `₹ ${number / 100000}L`;
  } else if (number >= 10000) {
    return `₹ ${number}`;
  } else {
    return `₹ ${number}`;
  }
};

const SearchFilter = ({ active }: { active: string }) => {
  const [keyword, setKeyword] = React.useState("");
  const [availabilities, setAvailabilities] = React.useState<string[]>([]);
  const [bhk, setBhk] = React.useState<string[]>([]);
  const [minBudget, setMinBudget] = React.useState<any>();
  const [maxBudget, setMaxBudget] = React.useState<any>();
  const [isOpen, setIsOpen] = React.useState<boolean>(true);
  const [showMin, setShowMin] = React.useState<boolean>(false);
  const [showMax, setShowMax] = React.useState<boolean>(false);
  const dispatch = useAppDispatch();

  React.useEffect(() => {
    const filterDataStore = {
      page: 1,
      pageSize: 9,
      property_purpose: active,
      availability: availabilities.length > 0 ? availabilities : undefined,
      searchQuery: keyword ? keyword : undefined,
      bhk: bhk.length > 0 ? bhk : undefined,
      minBudget: minBudget ? minBudget : undefined,
      maxBudget: maxBudget ? maxBudget : undefined,
    };
    dispatch(updateFilterData(filterDataStore));
  }, [dispatch, availabilities, bhk, minBudget, maxBudget, active, keyword]);

  //router
  const { replace } = useRouter();

  const modifiedKeyword = keyword ? keyword : undefined;
  //get data
  const { data: getProjects } = useGetLocalitySearchQuery(modifiedKeyword);
  const projects = getProjects !== undefined ? getProjects.result : "";

  const availabilityData = active === "rent" ? RentData : SaleData;
  const minBudgetData = active === "rent" ? RentMinBudget : SaleMinBudget;
  const maxBudgetData = active === "rent" ? RentMaxBudget : SaleMaxBudget;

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

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setKeyword(event.target.value);
  };

  const handleItemClick = (value: string) => {
    setIsOpen(false);
    setKeyword(value);
  };
  const inputmaxBudget = convertMaxBudget ? convertMaxBudget : "";
  const inputBudget = convertMinBudget
    ? `${convertMinBudget} - ${inputmaxBudget}`
    : `Budget`;

  const handleDropdownClick = () => {
    setIsOpen((prev) => !prev);
  };

  const handleButtonClick = () => {
    var url: any = "";
    if (keyword) {
      if (url) {
        url += "&";
      }

      url += `searchQuery=${keyword}`;
    }

    if (availabilities && availabilities.length > 0) {
      if (url) {
        url += "&";
      }

      url += `availability=${availabilities}`;
    }

    if (bhk && bhk.length > 0) {
      if (url) {
        url += "&";
      }

      url += `bhk=${bhk}`;
    }

    if (minBudget) {
      if (url) {
        url += "&";
      }

      url += `minBudget=${minBudget}`;
    }

    if (maxBudget) {
      if (url) {
        url += "&";
      }

      url += `maxBudget=${maxBudget}`;
    }

    if (url) {
      url = "?" + url;
    }
    replace(`find-property/${active + url}`);
  };

  return (
    <>
      <div className="flex">
        <div className="relative">
          <div className="relative w-full">
            <Input
              type="text"
              value={keyword}
              onChange={handleInputChange}
              onClick={handleDropdownClick}
              placeholder="Search for location or building"
              className="h-12 w-[231px] rounded-none rounded-bl-lg bg-[#fff] p-2 text-xs font-normal text-[#6D6D6D] lg:w-[300px] lg:text-sm"
            />
            {/* <Input
              type="text"
              value={keyword}
              onChange={handleInputChange}
              placeholder="Search"
              className="h-9 rounded-none border-none px-2 text-xs"
              onClick={handleDropdownClick}
            /> */}
            {isOpen && (
              <div className="absolute top-[3.2rem] z-10 w-72 rounded-md bg-white shadow-lg">
                <ScrollArea className="h-56 w-72 rounded-md border">
                  <div className="grid px-6 py-4">
                    {projects.length > 0 ? (
                      <div className="dropdown-content">
                        {projects.map((item: any, index: number) => (
                          <div
                            key={index}
                            className="mt-2 cursor-pointer text-sm"
                            onClick={() => handleItemClick(item?.name)}
                          >
                            <span>{item?.name}</span>
                            <p className="text-xs font-semibold">
                              {item?.source}
                            </p>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p>No matching projects or localities found.</p>
                    )}
                  </div>
                </ScrollArea>
              </div>
            )}
          </div>
          {/* <Popover>
            <PopoverTrigger asChild>
              <Input
                type="text"
                value={keyword}
                onChange={handleInputChange}
                placeholder="Search for location or building"
                className="h-12 w-[231px] rounded-none rounded-bl-lg bg-[#fff] p-2 text-xs font-normal text-[#6D6D6D] lg:w-[300px] lg:text-sm"
              />
            </PopoverTrigger>
            <PopoverContent className="w-72 p-0">
              <ScrollArea className="h-48">
                <div className="grid gap-4">
                  <div className="grid">
                    {projects &&
                      projects.length > 0 &&
                      projects.map((item: any, index: any) => (
                        <div
                          key={index}
                          className="cursor-pointer border-b border-[#EAEAEA] p-2"
                        >
                          <Label
                            htmlFor={`search_${index}`}
                            onClick={() => handleItemClick(item?.name)}
                            className="cursor-pointer text-xs font-normal"
                          >
                            {item?.name}
                          </Label>
                          <p className="text-xs font-semibold">
                            {item?.source}
                          </p>
                        </div>
                      ))}
                  </div>
                </div>
              </ScrollArea>
            </PopoverContent>
          </Popover> */}
        </div>
        <div>
          <Popover>
            <PopoverTrigger asChild>
              <Button variant="outline" className="h-12 rounded-none">
                Availability
                {availabilities && availabilities.length > 0 ? (
                  <Badge className="ml-1 flex h-5 w-5 items-center justify-center rounded-full text-[0.6875rem] font-normal">
                    {availabilities.length}
                  </Badge>
                ) : (
                  ""
                )}
                <Icon name="LuChevronsUpDown" className="ml-2" />
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-60 p-0">
              <ScrollArea className="h-48">
                <div className="grid gap-4">
                  <div className="grid gap-2">
                    {availabilityData.map((item, index) => {
                      const isChecked = (availabilities as string[]).includes(
                        item._id
                      );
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
                                    availabilities && availabilities.length > 0
                                      ? [...availabilities, item?._id]
                                      : [item?._id],
                                    setAvailabilities
                                  )
                                : handleSelect(
                                    availabilities && availabilities.length > 0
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
        <div>
          <Popover>
            <PopoverTrigger asChild>
              <Button variant="outline" className="h-12 rounded-none">
                BHK
                {bhk && bhk.length > 0 ? (
                  <Badge className="ml-1 flex h-5 w-5 items-center justify-center rounded-full text-[0.6875rem] font-normal">
                    {bhk.length}
                  </Badge>
                ) : (
                  ""
                )}
                <Icon name="LuChevronsUpDown" className="ml-2" />
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-56 p-0">
              <ScrollArea className="h-48">
                <div className="grid gap-4">
                  <div className="grid gap-2">
                    {bhkData.map((item, index) => {
                      const isChecked = (bhk as string[]).includes(item._id);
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
                                      ? [...bhk, item?._id]
                                      : [item?._id],
                                    setBhk
                                  )
                                : handleSelect(
                                    bhk && bhk.length > 0
                                      ? [...bhk].filter((a) => a !== item?._id)
                                      : [item?._id],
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
        <div>
          <Popover>
            <PopoverTrigger asChild>
              <Button variant="outline" className="h-12 rounded-none">
                {inputBudget}
                <Icon name="LuChevronsUpDown" className="ml-2" />
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-56">
              <ScrollArea className="h-48">
                <div className="grid gap-4">
                  <div className="grid gap-2">
                    <div className="grid grid-cols-2 items-center gap-2">
                      <Input
                        placeholder="Min."
                        value={minBudget}
                        onChange={handleMinBudgetChange}
                        onClick={toggleMinBudget}
                        onFocus={toggleMinBudget}
                        // onBlur={toggleMinBudget}
                        className="col-span-1"
                      />
                      <Input
                        placeholder="Max."
                        value={maxBudget}
                        onChange={handleMaxBudgetChange}
                        onClick={toggleMaxBudget}
                        onFocus={toggleMaxBudget}
                        // onBlur={toggleMaxBudget}
                        className="col-span-1"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <ul className="">
                        {showMin &&
                          minBudgetData.map((item: any, index: number) => (
                            <li
                              key={index}
                              className="cursor-pointer border-b border-[#EAEAEA] p-2"
                              onClick={() => handleMinBudget(item?._id)}
                            >
                              ₹ {item?.name}
                            </li>
                          ))}
                      </ul>
                      <ul className="">
                        {showMax &&
                          maxBudgetData.map((item: any, index: number) => {
                            const minBudgetDatas = minBudget ? minBudget : 0;
                            return (
                              item?._id > minBudgetDatas && (
                                <li
                                  key={index}
                                  className="cursor-pointer border-b border-[#EAEAEA] p-2"
                                  onClick={() => handleMaxBudget(item?._id)}
                                >
                                  ₹ {item?.name}
                                </li>
                              )
                            );
                          })}
                      </ul>
                    </div>
                  </div>
                </div>
              </ScrollArea>
            </PopoverContent>
          </Popover>
        </div>
        <div>
          <Button
            variant="outline"
            className="hidden h-12 rounded-none px-3 lg:flex"
            asChild
          >
            <Link
              href={`${active === "rent" ? "?modal=rentFilter" : "?modal=saleFilter"}`}
            >
              <Icon name="FaSlidersH" className="h-4 w-4 stroke-[#000000]" />
            </Link>
          </Button>
        </div>
        <div>
          <Button
            onClick={handleButtonClick}
            variant={"default"}
            size={"icon"}
            className="flex h-12 items-center justify-center rounded-none rounded-br-lg"
          >
            <Icon name="LuSearch" className="h-4 w-4 stroke-[#fff]" />
          </Button>
        </div>
      </div>
    </>
  );
};

export default SearchFilter;
