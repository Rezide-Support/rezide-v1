"use client";
import React from "react";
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
  useGetProjectQuery,
  useGetProjectsByLocalityIdMutation,
  useGetProjectsByNameMutation,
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
import { useGetLocalitiesQuery } from "@/lib/slice/api/localityApiSlice";
import { useGetSubRegionsQuery } from "@/lib/slice/api/regionApiSlice";

interface HeaderProjectImageProps {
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

const HeaderProjectImage = ({
  data,
  scroll,
  photos,
  type,
}: HeaderProjectImageProps) => {
  const projectRef = React.useRef<HTMLInputElement>(null);
  const [projects, setProjects] = React.useState("");
  const [open, setOpen] = React.useState(false);
  const [openListing, setOpenListing] = React.useState(false);
  const [locality, setLocality] = React.useState("");
  const [project, setProject] = React.useState("");
  const [addingToCompare, setAddingToCompare] = React.useState(false);
  const [localityName, setLocalityName] = React.useState("");
  const [projectName, setProjectName] = React.useState("");
  const { userInfo } = useAppSelector((state) => state.auth);
  const dispatch = useAppDispatch();
  const projectCompare = useAppSelector((state) => state.compare?.projects);

  const [getProjects] = useGetProjectsByNameMutation();
  // Function to fetch listing data based on project ID
  const fetchListingData = React.useCallback(
    async (locality: string, project: string) => {
      let search = [];
      if (locality) search.push(locality);
      if (project) search.push(project);
      const dataFilter = {
        project_names_localities_subRegions: search,
      };
      const data: any = await getProjects(dataFilter ? dataFilter : null);
      setProjects(data);
    },
    [getProjects]
  );

  React.useEffect(() => {
    fetchListingData(locality, projectName);
  }, [locality, projectName, fetchListingData]);

  const handleProjectKeyDown = () => {
    const ref = projectRef.current;
    if (!ref) return;

    if (ref.value.length > 3) {
      console.log("projectRef", ref.value.length, projectName);
      setProjectName(ref.value);
    } else {
      setProjectName("");
    }
  };

  const res = projects as Response;
  const projectData = res && res?.data?.data?.length > 0 ? res?.data?.data : ``;
  //dropdown project data
  const { data: localities, isLoading: isProjectLoading } =
    useGetLocalitiesQuery({});

  const { data: subRegions, isLoading: isSubRegionLoading } =
    useGetSubRegionsQuery({});

  const project_id = project ? project : ``;

  //listing value by listing value or id
  const { data: projectDetails } = useGetProjectQuery({ id: project_id });

  const project_details =
    projectDetails && projectDetails?.project ? projectDetails?.project : ``;

  //shortlist
  const {
    data: shortlisted,
    isLoading: isShortlistLoading,
    refetch: refetchShortlist,
  } = useGetShortlistedQuery(`${userInfo?.data?.id}`, {
    skip: !userInfo?.data,
    refetchOnMountOrArgChange: userInfo?.data,
  });

  const isShortlisted = shortlisted?.result?.shortlist?.some(
    (item: Record<string, any>) => {
      return item?.listing_id === data?._id;
    }
  );

  const [isPending, startTransition] = React.useTransition();
  const [shortlist, addShortlist] = React.useOptimistic(
    isShortlisted || false,
    (state, newValue) => {
      return newValue;
    }
  );

  const [toggleShortlist, { isLoading: isShortlisting }] =
    useAddShortlistMutation();

  const handleShortlist = async (shortlist: boolean) => {
    try {
      addShortlist(shortlist);

      // await new Promise((resolve) => setTimeout(resolve, 2000));

      if (userInfo?.data) {
        const args = new URLSearchParams();
        args.set("listing_id", data?._id);
        args.set("action", isShortlisted ? "remove" : "add");
        args.set("type", `${type}`);
        const url = `${userInfo?.data?.id}?${args.toString()}`;
        const res = await toggleShortlist(url);

        if ("data" in res && res?.data?.status === "success") {
          if (isShortlisted) {
            toast.success("Removed from shortlist");
          } else {
            toast.success("Shortlisted successfully");
          }
          refetchShortlist();
        }
      }
    } catch (error) {
      console.error("please add project to compare:", error);
    }
  };

  //compare
  const addToCompareHandler = () => {
    try {
      if (!project) {
        toast.error("Please select a project to compare");
        return;
      }

      if (userInfo?.data) {
        const compare =
          projectCompare &&
          projectCompare?.find(
            (project: Record<string, any>) => project._id === project_id
          );

        if (!compare) {
          if (projectCompare && projectCompare?.length >= 3) {
            toast.error("You can only compare 3 projects at a time");
            return;
          }
        }

        dispatch(addToCompare({ project: project_details }));
        const checkCompare =
          Array.isArray(projectCompare) &&
          projectCompare.some((list: any) => list._id === project_id);

        if (checkCompare) {
          toast.success("Removed from compare");
        } else {
          toast.success("Added to compare");
        }
      }
    } catch (error) {
      toast.error("Please add project to compare");
      console.error("please add project to compare:", error);
    }
  };

  //remove compare
  const removeCompare = (projectID: any) => {
    dispatch(removeFromCompare({ project: projectID }));
    setLocality("");
    setProject("");
    toast.success("Removed from compare");
  };

  const FilterLocalities =
    localities &&
    localities?.data?.map((listing: any) => {
      return {
        name: listing?.general_information?.locality_name,
        group: "locality",
      };
    });

  const FilterSubRegions =
    subRegions &&
    subRegions?.map((listing: any) => {
      return {
        name: listing?.name,
        group: "Sub-region",
      };
    });

  const filterMerge = [...(FilterLocalities || []), ...(FilterSubRegions || [])]
    .filter((item) => item && item.name)
    .sort((a, b) => a.name.localeCompare(b.name));

  // const filterMerge =
  //   FilterLocalities &&
  //   FilterSubRegions &&
  //   [...FilterLocalities, ...FilterSubRegions].toSorted((a: any, b: any) =>
  //     a.name.localeCompare(b.name)
  //   );

  const lenghtLocality = localityName.length;
  const lenghtProject = projectName.length;

  return (
    <>
      {data ? (
        <div className="relative rounded-md bg-[#eee] p-2">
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
            onClick={() => {
              startTransition(() => handleShortlist(!shortlist));
            }}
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
            src={`https://api.rezide.in/v1/admin/file/upload/${photos && photos?.url}`}
            width={324}
            height={242}
            alt=""
            priority
            className={cn(
              "m-auto h-[150px] w-[324px] object-cover lg:h-[242px]"
            )}
          />
          <div className="m-auto my-2 flex items-center justify-center gap-2">
            <h4 className={cn("text-sm font-semibold text-[#242424]")}>
              {data?.general_information?.project_name?.substring(0, 30)}
            </h4>
          </div>
        </div>
      ) : (
        <div className="grid items-center justify-center gap-2">
          <h4 className="text-sm font-semibold text-[#242424]">Add Project</h4>
          <Popover open={open} onOpenChange={setOpen}>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                role="combobox"
                aria-expanded={open}
                className="w-[300px] justify-between"
              >
                {locality || "Select locality..."}
                <div className="flex items-center">
                  {locality && (
                    <Button
                      variant={"ghost"}
                      size={"icon"}
                      className="hover:bg-transparent"
                      onClick={() => {
                        setLocality("");
                      }}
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
                {/* <Icon
                  name="LuChevronsUpDown"
                  className="ml-2 h-4 w-4 shrink-0 opacity-50"
                /> */}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-[300px] p-0">
              <Command>
                <CommandInput
                  placeholder="Search locality..."
                  onValueChange={(value) => setLocalityName(value)}
                />
                {lenghtLocality > 2 ? (
                  <>
                    {" "}
                    <CommandEmpty>No locality found.</CommandEmpty>
                    <CommandGroup>
                      <ScrollArea className="h-36">
                        {filterMerge?.map((local: any, index: any) => (
                          <CommandItem
                            key={index}
                            value={local.name}
                            onSelect={() => {
                              setLocality(local.name);
                              setOpen(false);
                            }}
                          >
                            <div className="flex w-full items-center justify-between gap-x-2">
                              <span className="flex items-center">
                                <Icon
                                  name="LuCheck"
                                  className={cn(
                                    "mr-2 h-4 w-4",
                                    locality === local.name
                                      ? "opacity-100"
                                      : "opacity-0"
                                  )}
                                />
                                <span className="text-sm">{local.name}</span>
                              </span>
                              <span className="text-xs font-medium text-muted-foreground">
                                {local.group}
                              </span>
                            </div>
                          </CommandItem>
                        ))}
                      </ScrollArea>
                    </CommandGroup>
                  </>
                ) : (
                  <CommandEmpty>Please search locality.</CommandEmpty>
                )}
              </Command>
            </PopoverContent>
          </Popover>
          <Popover open={openListing} onOpenChange={setOpenListing}>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                role="combobox"
                aria-expanded={open}
                className="w-[300px] justify-between"
              >
                {project
                  ? projectData &&
                    projectData?.find((list: any) => list?._id === project)
                      ?.project_name
                  : "Select project..."}
                <div className="flex items-center">
                  {project && (
                    <Button
                      variant={"ghost"}
                      size={"icon"}
                      className="hover:bg-transparent"
                      onClick={() => {
                        setProject("");
                      }}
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
                {/* <Icon
                  name="LuChevronsUpDown"
                  className="ml-2 h-4 w-4 shrink-0 opacity-50"
                /> */}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-[300px] p-0">
              <Command>
                <CommandInput
                  ref={projectRef}
                  placeholder="Search project..."
                  onKeyDown={handleProjectKeyDown}
                />
                <CommandEmpty>No project found.</CommandEmpty>
                <CommandGroup>
                  <ScrollArea className="h-36">
                    {projectData &&
                      projectData?.map((list: any) => {
                        const isSelected = projectCompare.some(
                          (project: any) => project._id === list._id
                        );
                        return (
                          <CommandItem
                            key={list?._id}
                            value={list?.project_name}
                            onSelect={(currentValue) => {
                              setProject(list?._id);
                              setOpenListing(false);
                            }}
                            disabled={isSelected}
                          >
                            <Icon
                              name="LuCheck"
                              className={cn(
                                "mr-2 h-4 w-4",
                                project === list?._id
                                  ? "opacity-100"
                                  : "opacity-0"
                              )}
                            />
                            {list?.project_name}
                          </CommandItem>
                        );
                      })}
                  </ScrollArea>
                </CommandGroup>
              </Command>
            </PopoverContent>
          </Popover>
          <Button type="button" className="" onClick={addToCompareHandler}>
            Add to Compare
          </Button>
        </div>
      )}
    </>
  );
};

export default HeaderProjectImage;
