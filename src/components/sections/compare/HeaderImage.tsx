"use client";
import React, { FormEvent } from "react";
import Image from "next/image";
import Section from "@/components/elements/Section";
import SectionTitle from "@/components/elements/SectionTitle";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Icon } from "@/components/elements/Icon";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";
import { useAppDispatch, useAppSelector } from "@/lib/hooks";
import { usePathname, useRouter } from "next/navigation";
import Home from "../home/Home";
import {
  useAddShortlistMutation,
  useGetListingQuery,
  useGetListingsByIDQuery,
  useGetListingsByListingIDMutation,
  useGetListingsByProjectIdMutation,
  useGetListingsQuery,
  useGetShortlistedQuery,
} from "@/lib/slice/api/listingApiSlice";
import ImageSwitcher from "./ImageSwitcher";
import { ScrollArea } from "@/components/ui/scroll-area";
import Link from "next/link";
import PropertyConfiguration from "./PropertyConfiguration";
import { removeFromCompare } from "@/lib/slice/compareSlice";
import {
  useGetProjectsAllQuery,
  useGetProjectsQuery,
} from "@/lib/slice/api/projectApiSlice";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
} from "@/components/ui/command";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { toast } from "sonner";
import { addToCompare } from "@/lib/slice/compareSlice";

interface HeaderImageProps {
  data?: any;
  scroll?: boolean;
  photos?: any;
  type?: any;
}

interface Response {
  data?: {
    data?: any;
  };
}

// const GetDataListing = (project_id: string, type: string) => {
//   const { data } = useGetListingsQuery({
//     project_id: project_id,
//     property_purpose: type,
//   });
//   return data;
// };

const HeaderImage = ({ data, scroll, photos, type }: HeaderImageProps) => {
  const listingCompare = useAppSelector((state) => state.compare?.listings);
  const { userInfo } = useAppSelector((state) => state.auth);
  const dispatch = useAppDispatch();

  const [listings, setListings] = React.useState("");
  const [open, setOpen] = React.useState(false);
  const [openListing, setOpenListing] = React.useState(false);
  const [project, setProject] = React.useState("");
  const [projectName, setProjectName] = React.useState("");
  const [unitName, setUnitName] = React.useState("");
  const [listing, setListing] = React.useState("");

  const [getlistings] = useGetListingsByProjectIdMutation();
  // Fetch listings based on project
  const fetchListingData = React.useCallback(
    async (projectId: any) => {
      const dataFilter = {
        project_id: projectId,
        property_purpose: type,
      };
      const data: any = await getlistings(dataFilter);
      setListings(data);
    },
    [type, getlistings]
  );

  React.useEffect(() => {
    if (project) fetchListingData(project);
  }, [project, fetchListingData]);

  const res = listings as Response;
  const listingData = res?.data?.data?.length > 0 ? res?.data?.data : [];

  const { data: projects } = useGetProjectsAllQuery({
    searchQuery: projectName,
  });

  const uniqueProjects = projects?.data?.filter(
    (item: any, index: any, self: any) =>
      index ===
      self.findIndex(
        (t: any) =>
          t?.listing_details?.project?._id ===
          item?.listing_details?.project?._id
      )
  );

  const listing_id = listing || "";

  const { data: listing_details } = useGetListingQuery(listing_id);
  const listingDetails = listing_details
    ? {
        _id: listing_details?._id,
        propertyPurpose: listing_details?.commercial_details?.property_purpose,
        images: listing_details?.images?.apartment,
        listingName: listing_details?.listing_details?.listing_name,
        listingLocation: listing_details?.listing_details?.listing_location,
        price:
          listing_details?.commercial_details?.property_purpose === "sale"
            ? listing_details?.commercial_details?.sale_considration
            : listing_details?.commercial_details?.monthly_rent,
        discountPrice:
          listing_details?.commercial_details?.property_purpose === "sale"
            ? listing_details?.commercial_details?.discount_price
            : listing_details?.commercial_details?.security_amount,
      }
    : null;

  const { data: shortlisted, refetch: refetchShortlist } =
    useGetShortlistedQuery(`${userInfo?.data?.id}`, {
      skip: !userInfo?.data,
      refetchOnMountOrArgChange: userInfo?.data,
    });

  const isShortlisted = shortlisted?.result?.shortlist?.some(
    (item: Record<string, any>) => item?.listing_id === data?._id
  );

  const [isPending, startTransition] = React.useTransition();
  const [shortlist, addShortlist] = React.useOptimistic(
    isShortlisted || false,
    (state, newValue) => newValue
  );

  const [toggleShortlist] = useAddShortlistMutation();

  const handleShortlist = async (shortlist: boolean) => {
    try {
      addShortlist(shortlist);
      if (userInfo?.data) {
        const args = new URLSearchParams();
        args.set("listing_id", data?._id);
        args.set("action", isShortlisted ? "remove" : "add");
        args.set("type", `${type}`);
        const url = `${userInfo?.data?.id}?${args.toString()}`;
        const res = await toggleShortlist(url);

        if ("data" in res && res?.data?.status === "success") {
          toast.success(
            isShortlisted
              ? "Removed from shortlist"
              : "Shortlisted successfully"
          );
          refetchShortlist();
        }
      }
    } catch (error) {
      console.error("Error updating shortlist:", error);
    }
  };

  const addToCompareHandler = () => {
    if (!listing || !listingDetails?._id) {
      toast.error("Please select a project");
      return;
    }

    const isAlreadyInCompare = listingCompare?.some(
      (list: any) => list._id === listing_id
    );

    if (isAlreadyInCompare) {
      toast.error("Property is already in the compare list");
      return;
    }

    const compareLength = listingCompare?.filter(
      (list: any) =>
        list.propertyPurpose ===
        listing_details?.commercial_details?.property_purpose
    );

    if (compareLength?.length >= 3) {
      toast.error("You can only compare 3 listings at a time");
      return;
    }

    dispatch(addToCompare({ listing: listingDetails }));
    toast.success("Added to compare");

    // Optional: Clear state after add
    setListing("");
    setProject("");
    setProjectName("");
    setUnitName("");
  };

  const removeCompare = (listingID: string) => {
    const isInCompare = listingCompare?.some(
      (list: any) => list._id === listingID
    );
    if (isInCompare) {
      dispatch(removeFromCompare({ listing: listingID }));
      toast.success("Removed from compare");

      // Reset state if the removed one was selected
      if (listing === listingID) {
        setListing("");
        setProject("");
        setProjectName("");
        setUnitName("");
      }
    } else {
      toast.error("Property is not in the compare list");
    }
  };

  const lenghtProject = projectName.length;
  const lenghtUnit = unitName.length;

  return (
    <>
      {data ? (
        <div className="relative w-[200px] rounded-md bg-[#eee] p-2 lg:w-full">
          <Button
            type="button"
            variant={"ghost"}
            size={"icon"}
            onClick={() => removeCompare(data?._id)}
            className="absolute -right-1 -top-2 h-6 w-6 rounded-full border border-[#ddd] bg-[#FAFAF9] p-1 text-xs font-medium"
          >
            <Icon name="LuX" className="text-[#FF6161]" />
          </Button>
          <Button
            type="button"
            variant={"ghost"}
            className="z-1 absolute right-4 top-4"
            onClick={() => startTransition(() => handleShortlist(!shortlist))}
          >
            <Icon
              name="LuHeart"
              className={cn(
                "h-4 w-4",
                shortlist && "fill-red-500/50",
                shortlist && isShortlisted && "fill-red-500",
                !shortlist && isShortlisted && "fill-gray-600/10"
              )}
            />
          </Button>
          <Image
            src={`https://api.rezide.in/v1/admin/file/upload/${photos?.url}`}
            width={324}
            height={242}
            alt=""
            priority
            className="m-auto h-[150px] w-[324px] object-cover lg:h-[242px]"
          />
          <div className="m-auto my-2 flex items-center justify-center gap-2">
            <h4 className="text-sm font-semibold text-[#242424]">
              {data?.listing_details?.listing_name?.substring(0, 30)}
            </h4>
          </div>
        </div>
      ) : (
        <div className="grid items-center justify-center gap-2">
          <h4 className="text-sm font-semibold text-[#242424]">Add Property</h4>

          {/* Project Selector */}
          <Popover open={open} onOpenChange={setOpen}>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                role="combobox"
                className="w-[300px] justify-between"
              >
                {project
                  ? uniqueProjects?.find(
                      (pro: any) =>
                        pro?.listing_details?.project?._id === project
                    )?.listing_details?.project?.general_information
                      ?.project_name
                  : "Select project..."}
                <div className="flex items-center">
                  {project && (
                    <Button
                      variant={"ghost"}
                      size={"icon"}
                      className="hover:bg-transparent"
                      onClick={() => setProject("")}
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
            <PopoverContent className="w-[300px] p-0">
              <Command>
                <CommandInput
                  placeholder="Search project..."
                  autoFocus
                  value={projectName}
                  onValueChange={setProjectName}
                />
                {lenghtProject > 2 ? (
                  <CommandGroup>
                    <ScrollArea className="h-36">
                      {uniqueProjects?.map((pro: any) => (
                        <CommandItem
                          key={pro?._id}
                          value={
                            pro?.listing_details?.project?.general_information
                              ?.project_name
                          }
                          onSelect={() => {
                            setProject(pro?.listing_details?.project?._id);
                            setOpen(false);
                          }}
                        >
                          <Icon
                            name="LuCheck"
                            className={cn(
                              "mr-2 h-4 w-4",
                              project === pro?.listing_details?.project?._id
                                ? "opacity-100"
                                : "opacity-0"
                            )}
                          />
                          {
                            pro?.listing_details?.project?.general_information
                              ?.project_name
                          }
                        </CommandItem>
                      ))}
                    </ScrollArea>
                  </CommandGroup>
                ) : (
                  <CommandEmpty>Please search project.</CommandEmpty>
                )}
              </Command>
            </PopoverContent>
          </Popover>

          {/* Listing Selector */}
          <Popover open={openListing} onOpenChange={setOpenListing}>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                role="combobox"
                className="w-[300px] justify-between"
              >
                {listing
                  ? listingData?.find((list: any) => list?._id === listing)
                      ?.listing_details?.listing_name
                  : "Select unit..."}
                <div className="flex items-center">
                  {listing && (
                    <Button
                      variant={"ghost"}
                      size={"icon"}
                      className="hover:bg-transparent"
                      onClick={() => setListing("")}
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
            <PopoverContent className="w-[300px] p-0">
              <Command>
                <CommandInput
                  placeholder="Search unit..."
                  autoFocus
                  value={unitName}
                  onValueChange={setUnitName}
                />
                <CommandEmpty>No unit found.</CommandEmpty>
                <CommandGroup>
                  <ScrollArea className="h-36">
                    {listingData?.map((list: any) => {
                      const isSelected = listingCompare?.some(
                        (l: any) => l._id === list._id
                      );
                      return (
                        <CommandItem
                          key={list?._id}
                          value={list?.listing_details?.listing_name}
                          onSelect={() => {
                            setListing(list?._id);
                            setOpenListing(false);
                          }}
                          disabled={isSelected}
                        >
                          <Icon
                            name="LuCheck"
                            className={cn(
                              "mr-2 h-4 w-4",
                              listing === list?._id
                                ? "opacity-100"
                                : "opacity-0"
                            )}
                          />
                          {list?.listing_details?.listing_name}
                        </CommandItem>
                      );
                    })}
                  </ScrollArea>
                </CommandGroup>
              </Command>
            </PopoverContent>
          </Popover>

          <Button type="button" className="mt-2" onClick={addToCompareHandler}>
            Add to Compare
          </Button>
        </div>
      )}
    </>
  );
};

export default HeaderImage;
