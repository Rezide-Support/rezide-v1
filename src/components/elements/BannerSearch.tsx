import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { Icon } from "./Icon";
import Link from "next/link";
import { useAppDispatch, useAppSelector } from "@/lib/hooks";
import { Form } from "@/components/ui/form";
import { useRouter } from "next/navigation";
import { ScrollArea } from "../ui/scroll-area";
import { useGetLocalitySearchQuery } from "@/lib/slice/api/projectApiSlice";
import { SheetMenu } from "./SheetMenu";
import { FiltertList } from "./FilterList";
import { makeUrl } from "@/features/filter/components/FilterForm";

interface BannerSearchProps {
  active?: string;
}

const FilterSchema = z.object({
  search: z.string(),
});

type FilterValues = z.infer<typeof FilterSchema>;

const defaultValues = {
  search: "",
};

const BannerSearch = ({ active }: BannerSearchProps) => {
  const filterData = useAppSelector((state) => state.filterData);
  // const [formData, setFormData] = React.useState<any>({
  //   search: "",
  // });
  // new
  const [isSheetOpen, setIsSheetOpen] = React.useState<boolean>(false);
  const [isLoading, setIsLoading] = React.useState(false);
  const [isOpen, setIsOpen] = React.useState(false);
  const [keyword, setKeyword] = React.useState("");
  const dropdownRef = React.useRef<HTMLDivElement>(null);
  const { replace } = useRouter();

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setKeyword(event.target.value);
    setIsOpen(true);
  };

  // const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
  //   const { name, value } = e.target;
  //   setFormData((prevState: any) => ({
  //     ...prevState,
  //     [name]: value,
  //   }));
  // };

  const form = useForm<FilterValues>({
    resolver: zodResolver(FilterSchema),
    defaultValues,
    mode: "onChange",
  });

  const { data: getProjects } = useGetLocalitySearchQuery(keyword);

  const projects = getProjects !== undefined ? getProjects.result : "";

  const handleItemClick = (value: string) => {
    setKeyword(value);
    setIsOpen(false);
  };

  const handleDropdownClick = () => {
    setIsOpen((prev) => !prev);
  };

  const handleDocumentClick = (event: MouseEvent) => {
    if (
      dropdownRef.current &&
      !dropdownRef.current.contains(event.target as Node)
    ) {
      setIsOpen(false);
    }
  };

  React.useEffect(() => {
    document.addEventListener("click", handleDocumentClick);
    return () => {
      document.removeEventListener("click", handleDocumentClick);
    };
  }, []);

  const onSubmit = (data: FilterValues) => {
    setIsLoading(true);

    let url = "";

    if (keyword !== "") {
      if (url) {
        url += "&";
      }

      url += `searchQuery=${keyword}`;
    }

    if (url) {
      url = "?" + url;
    }

    setTimeout(() => {
      setIsLoading(false);
    }, 10000);

    replace(`/find-property/${active}${url}`);
  };

  const handleButtonClick = () => {
    // let url = "";
    // if (filterData.availability && filterData.availability.length > 0) {
    //   if (url) {
    //     url += "&";
    //   }
    //   url += makeUrl(filterData.availability, "availability=");
    // }
    // if (filterData.project_type && filterData.project_type.length > 0) {
    //   if (url) {
    //     url += "&";
    //   }
    //   url += makeUrl(filterData.project_type, "project_type=");
    // }
    // if (filterData.bhk && filterData.bhk.length > 0) {
    //   if (url) {
    //     url += "&";
    //   }
    //   url += makeUrl(filterData.bhk, "bhk=");
    // }
    // if (filterData.furnishing && filterData.furnishing.length > 0) {
    //   if (url) {
    //     url += "&";
    //   }
    //   url += makeUrl(filterData.furnishing, "furnishing=");
    // }
    // if (filterData.building_type && filterData.building_type.length > 0) {
    //   if (url) {
    //     url += "&";
    //   }
    //   url += makeUrl(filterData.building_type, "building_type=");
    // }
    // if (filterData.no_of_bathrooms && filterData.no_of_bathrooms.length > 0) {
    //   if (url) {
    //     url += "&";
    //   }
    //   url += makeUrl(filterData.no_of_bathrooms, "no_of_bathrooms=");
    // }
    // if (filterData.no_of_balconies && filterData.no_of_balconies.length > 0) {
    //   if (url) {
    //     url += "&";
    //   }
    //   url += makeUrl(filterData.no_of_balconies, "no_of_balconies=");
    // }
    // if (filterData.no_of_parkings && filterData.no_of_parkings.length > 0) {
    //   if (url) {
    //     url += "&";
    //   }
    //   url += makeUrl(filterData.no_of_parkings, "no_of_parkings=");
    // }
    // if (filterData.listing_with && filterData.listing_with.length > 0) {
    //   if (url) {
    //     url += "&";
    //   }
    //   url += makeUrl(filterData.listing_with, "listing_with=");
    // }
    // if (filterData.building_age && filterData.building_age.length > 0) {
    //   if (url) {
    //     url += "&";
    //   }
    //   url += makeUrl(filterData.building_age, "building_age=");
    // }
    // if (filterData.floor_range && filterData.floor_range.length > 0) {
    //   if (url) {
    //     url += "&";
    //   }
    //   url += makeUrl(filterData.floor_range, "floor_range=");
    // }
    // if (filterData.time_on_rezide && filterData.time_on_rezide.length > 0) {
    //   if (url) {
    //     url += "&";
    //   }
    //   url += makeUrl(filterData.time_on_rezide, "time_on_rezide=");
    // }
    // if (
    //   filterData.preffered_apartment &&
    //   filterData.preffered_apartment.length > 0
    // ) {
    //   if (url) {
    //     url += "&";
    //   }
    //   url += makeUrl(filterData.preffered_apartment, "preffered_apartment=");
    // }
    // if (filterData.minBudget && filterData.minBudget !== undefined) {
    //   if (url) {
    //     url += "&";
    //   }
    //   url += `minBudget=${filterData.minBudget}`;
    // }
    // if (filterData.maxBudget && filterData.maxBudget !== undefined) {
    //   if (url) {
    //     url += "&";
    //   }
    //   url += `maxBudget=${filterData.maxBudget}`;
    // }
    // if (filterData.minArea && filterData.minArea !== undefined) {
    //   if (url) {
    //     url += "&";
    //   }
    //   url += `minArea=${filterData.minArea}`;
    // }
    // if (filterData.maxArea && filterData.maxArea !== undefined) {
    //   if (url) {
    //     url += "&";
    //   }
    //   url += `maxArea=${filterData.maxArea}`;
    // }
    // if (filterData.exit_direction && filterData.exit_direction !== undefined) {
    //   if (url) {
    //     url += "&";
    //   }
    //   url += `exit_direction=${filterData.exit_direction}`;
    // }
    // if (url) {
    //   url = "?" + url;
    // }
    // replace(`/find-property/${active}${url}`);
  };
  return (
    <>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <div className="flex w-full gap-1">
            {/* <FormField
              control={form.control}
              name="city"
              render={({ field }) => (
                <FormItem>
                  <FormControl>
                    <Select
                      onValueChange={field.onChange}
                      defaultValue={"Mumbai"}
                      value={field.value}
                    >
                      <SelectTrigger className="hidden h-12 w-[180px] rounded-none bg-[#fff] p-2 text-xs font-medium text-[#000000] md:flex">
                        <SelectValue placeholder="Select" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Mumbai">Mumbai</SelectItem>
                      </SelectContent>
                    </Select>
                  </FormControl>
                  <FormMessage className="ml-1" />
                </FormItem>
              )}
            /> */}
            <div className="relative w-full">
              <div className="hidden lg:flex">
                <Input
                  type="text"
                  value={keyword}
                  onChange={handleInputChange}
                  placeholder="Search for location or building"
                  className="h-12 w-[231px] rounded-none bg-[#fff] p-2 text-xs font-normal text-[#6D6D6D] lg:w-[500px] lg:text-sm"
                  onClick={handleDropdownClick}
                />
                {isOpen && projects && projects.length > 0 && (
                  <div className="absolute top-10 z-10 w-56 bg-white shadow-lg">
                    <ScrollArea className="h-72 w-56 rounded-md border">
                      <div className="grid px-6 py-4">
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
                      </div>
                    </ScrollArea>
                  </div>
                )}
              </div>
              <div className="flex lg:hidden">
                <SheetMenu
                  isSheetOpen={isSheetOpen}
                  setIsSheetOpen={setIsSheetOpen}
                  title="Filter"
                  mainClassName="p-0 w-full"
                  HeaderClassName="fixed top-0 z-10 w-full border-b border-[#D4D4D4] bg-[#fff] p-4"
                  contentClassName="w-full h-full p-2"
                  FooterClassName="fixed bottom-0 z-10 w-full border-t border-[#D4D4D4] bg-[#fff] p-4"
                  content={() => (
                    <>
                      <ScrollArea className="h-full">
                        <FiltertList />
                      </ScrollArea>
                    </>
                  )}
                  footer={() => (
                    <div className="flex items-center justify-between gap-4">
                      <Button
                        type="reset"
                        variant="outline"
                        className="w-full text-xs uppercase"
                      >
                        RESET
                      </Button>
                      <Button
                        onClick={() => handleButtonClick()}
                        className="w-full text-xs uppercase"
                      >
                        APPLY (
                        {filterData && filterData?.total_result
                          ? filterData?.total_result
                          : 0}
                        )
                      </Button>
                    </div>
                  )}
                >
                  <Input
                    type="text"
                    placeholder="Search for location or building"
                    className="h-12 w-[231px] rounded-none bg-[#fff] p-2 text-xs font-normal text-[#6D6D6D] lg:w-[500px] lg:text-sm"
                  />
                </SheetMenu>
              </div>
              <div className="absolute bottom-0 right-1 top-0 flex items-center">
                <Button
                  type="submit"
                  variant={"ghost"}
                  size={"icon"}
                  className="flex h-10 items-center justify-center rounded-none"
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <Icon
                      name="LuLoader"
                      className="h-5 w-5 stroke-[#000000]"
                    />
                  ) : (
                    <Icon
                      name="LuSearch"
                      className="h-5 w-5 stroke-[#000000]"
                    />
                  )}
                </Button>
              </div>
            </div>
            <Button
              variant="default"
              className="hidden h-12 rounded-none px-3 lg:flex"
              asChild
            >
              <Link
                href={`${active === "rent" ? "?modal=rentFilter" : "?modal=saleFilter"}`}
              >
                <Icon name="LuFilter" className="h-5 w-5 stroke-[#ffff]" />
              </Link>
            </Button>
          </div>
          {/* <div className="search-item mt-3 hidden items-center justify-between gap-1 md:flex">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline">
                  Availability <Icon name="LuChevronsUpDown" className="ml-2" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-50">
                {["Ready to move", "Under constructions", "Coming soon"].map(
                  (item, index) => (
                    <div
                      key={index}
                      className="flex items-center space-x-2 p-1"
                    >
                      <Checkbox
                        id={`availability_${index}`}
                        onClick={() => toggleAvailability(item)}
                      />
                      <label
                        htmlFor={`availability_${index}`}
                        className="text-sm font-medium leading-none"
                      >
                        {item}
                      </label>
                    </div>
                  )
                )}
              </DropdownMenuContent>
            </DropdownMenu>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline">
                  Type <Icon name="LuChevronsUpDown" className="ml-2" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-50">
                {[
                  "Studio",
                  "Apartment",
                  "Jodi",
                  "Duplex",
                  "Penthouse",
                  "Independent house",
                  " Gated Community Villa",
                ].map((item, index) => (
                  <div key={index} className="flex items-center space-x-2 p-1">
                    <Checkbox
                      id={`type_${index}`}
                      onClick={() => toggleType(item)}
                    />
                    <label
                      htmlFor={`type__${index}`}
                      className="text-sm font-medium leading-none"
                    >
                      {item}
                    </label>
                  </div>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline">
                  BHK <Icon name="LuChevronsUpDown" className="ml-2" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-50">
                <ScrollArea className="h-40">
                  {bhks &&
                    bhks.map((item: any, index: number) => (
                      <div
                        key={index}
                        className="flex items-center space-x-2 p-1"
                      >
                        <Checkbox
                          id={`bhk_${index}`}
                          onClick={() => toggleBhk(item?._id)}
                        />
                        <label
                          htmlFor={`bhk__${index}`}
                          className="text-sm font-medium leading-none"
                        >
                          {item?.name}
                        </label>
                      </div>
                    ))}
                </ScrollArea>
              </DropdownMenuContent>
            </DropdownMenu>
            <FormField
              control={form.control}
              name="budget"
              render={({ field }) => (
                <FormItem>
                  <FormControl>
                    <Select
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                    >
                      <SelectTrigger className="bg-[#fff] text-xs font-medium text-[#000000]">
                        <SelectValue placeholder="Budget" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectGroup>
                          <SelectItem value="200000">Budget</SelectItem>
                        </SelectGroup>
                      </SelectContent>
                    </Select>
                  </FormControl>
                  <FormMessage className="ml-1" />
                </FormItem>
              )}
            />
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline">
                  Furnishing <Icon name="LuChevronsUpDown" className="ml-2" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-50">
                <ScrollArea className="h-40">
                  {furnishings &&
                    furnishings.length > 0 &&
                    furnishings.map((item: any, index: number) => (
                      <div
                        key={index}
                        className="flex items-center space-x-2 p-1"
                      >
                        <Checkbox
                          id={`furnishing_${index}`}
                          onClick={() => toggleFurnishing(item?._id)}
                        />
                        <label
                          htmlFor={`furnishing_${index}`}
                          className="text-sm font-medium leading-none"
                        >
                          {item?.name}
                        </label>
                      </div>
                    ))}
                </ScrollArea>
              </DropdownMenuContent>
            </DropdownMenu>
            <div className="relative">
              <Button
                variant="outline"
                className="bg-[#fff] text-xs font-medium text-[#000000]"
                asChild
              >
                <Link
                  href={`${active === "rent" ? "?modal=rentFilter" : "?modal=saleFilter"}`}
                >
                  <Icon name="LuFilter" />
                </Link>
              </Button>
              {filterCount && filterCount > 0 ? (
                <Badge className="absolute -right-2 -top-3 rounded-full px-[6px] py-[2px] text-xs">
                  {filterCount}
                </Badge>
              ) : (
                ""
              )}
            </div>
          </div> */}
        </form>
      </Form>
      {/* <div className="mt-2 flex flex-wrap items-center gap-4">
        {selectedValues !== undefined &&
          selectedValues.length > 0 &&
          renderSelectedValues()}
      </div> */}
    </>
  );
};

export default BannerSearch;
