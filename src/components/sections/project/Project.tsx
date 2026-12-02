"use client";
import React, { useState, useEffect } from "react";
import { Icon } from "@/components/elements/Icon";
import Section from "@/components/elements/Section";
import SectionTitle from "@/components/elements/SectionTitle";
import { Button } from "@/components/ui/button";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import Link from "next/link";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { CarouselProject } from "@/components/carousels/CarouselProject";
import { projects } from "@/data/Data";
import Compare from "@/components/elements/Compare";
import { EmblaOptionsType } from "embla-carousel";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import AmenityCard from "@/components/elements/AmenityCard";
import CarouselProjectDetails from "@/components/carousels/CarouselProjectDetails";
import {
  useGetListingAvailableMutation,
  useGetProjectQuery,
  useGetProjectSimilarMutation,
  useGetProjectsByFiltersQuery,
} from "@/lib/slice/api/projectApiSlice";
import {
  useAddShortlistMutation,
  useAddViewedMutation,
  useGetBrokerByLisitngIdMutation,
  useGetListingsQuery,
  useGetShortlistedQuery,
} from "@/lib/slice/api/listingApiSlice";
import { CarouselSimilarProject } from "@/components/carousels/CarouselSimilarProject";
import Loader from "@/components/elements/Loader";
import { useAppDispatch, useAppSelector } from "@/lib/hooks";
import ProjectCompare from "../compare/Project";
import { ShareModal } from "@/components/modal/ShareModal";
import { ShareProjectModal } from "@/components/modal/ShareProjectModal";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { toast } from "sonner";
import {
  addToCompare,
  compareOnLoad,
  removeFromCompare,
} from "@/lib/slice/compareSlice";
import { cn } from "@/lib/utils";
import RentTransaction from "./RentTransaction";
import SaleTransaction from "./SaleTransaction";
import { CarouselNearProject } from "@/components/carousels/CarouselNearProject";
import { Skeleton } from "@/components/ui/skeleton";
import { AgentModal } from "@/components/modal/AgentModal";
import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import CarouselProjectDetailsMobile from "@/components/carousels/CarouselProjectDetailsMobile";
import LocalityCardProjectDetails from "@/components/elements/LocalityCardProjectDetails";
import DeveloperCard, { Address } from "@/components/elements/DeveloperCard";
import ConfigurationCard from "@/components/elements/ConfigurationCard";
import { CarouselListing } from "@/components/carousels/CarouselListing";
import dayjs from "dayjs";
import advancedFormat from "dayjs/plugin/advancedFormat";
dayjs.extend(advancedFormat);
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { TooltipProvider } from "@radix-ui/react-tooltip";
import { Collapsible } from "@/components/ui/collapsible";
import {
  CollapsibleContent,
  CollapsibleTrigger,
} from "@radix-ui/react-collapsible";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { useQueryState } from "nuqs";
import { setPendingDownload } from "@/lib/slice/authSlice";
import ProjectSummaryCard from "@/components/elements/ProjectSummaryCard";
import ProjectSummaryExpandableCard from "@/components/elements/ProjectSummaryExpandableCard";
import { ChevronDown, ChevronUp } from "lucide-react";
import ProjectReraCard from "@/components/elements/ProjectReraCard";
import { plotArea } from "@/data/GetData";
import { GoDotFill } from "react-icons/go";

interface ProjectProps {
  params?: any;
}

const Project = ({ params }: ProjectProps) => {
  const [downloading, setDownloading] = useState(false);
  const [simliarProjects, setSimliarProjects] = useState<any[]>([]);
  const [rentBroker, setRentBroker] = useState<string[]>([]);
  const [saleBroker, setSaleBroker] = useState<string[]>([]);
  const [availables, setAvailables] = useState<any[]>([]);
  const [modalOpen, setModalOpen] = useQueryState("modal");
  const [isHighlightsOpen, setIsHighlightsOpen] = useState<boolean>(false);
  const { isAuthenticated } = useAppSelector((state) => state.auth);
  const [mounted, setMounted] = useState(false);

  const projectID = params.id ? params.id : "";
  const { data: getproject, isLoading } = useGetProjectQuery({
    id: projectID,
    // responseType: "project"
  });
  const { data: getlistings } = useGetListingsQuery({ project_id: projectID });
  const project = getproject !== undefined ? getproject : "";

  const listings = getlistings?.data.length > 0 ? getlistings.data : [];
  const availableRent =
    listings && listings.length > 0
      ? listings?.filter(
          (item: any) =>
            item.commercial_details.property_purpose === "rent" &&
            item.commercial_details.availablility_status.name === "Available"
        )
      : [];
  const availableSale =
    listings && listings.length > 0
      ? listings?.filter(
          (item: any) =>
            item.commercial_details.property_purpose === "sale" &&
            item.commercial_details.availablility_status.name === "Available"
        )
      : [];
  const projectImages = project ? project.project?.media?.images : [];
  const filteredProjectImages = projectImages
    ?.map((media: any) =>
      media.label !== "Site Plan" &&
      media.label !== "Location Plan" &&
      media.label !== "Township Plan"
        ? media
        : null
    )
    .filter((item: any) => item !== null);
  const amenityImages = project ? project.project?.media?.amenities : [];
  const { userInfo } = useAppSelector((state) => state.auth);
  const [addingToCompare, setAddingToCompare] = useState(false);
  const projects = useAppSelector((state) => state.compare?.projects);
  const { push } = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const dispatch = useAppDispatch();

  console.log("project", project?.project?.locality_and_address);

  const views =
    project && project.project?.project_description?.apartment_views
      ? project.project?.project_description?.apartment_views
      : [];
  const videos =
    project && project.project?.media?.videos[0]?.url
      ? project.project?.media?.videos[0]?.url
      : ``;

  const isYouTubeURL = (videos: any) => {
    // const dummy_video = "https://www.youtube.com/watch?v=gi1K7Gor1CY";
    const regex =
      /(?:https?:\/\/)?(?:www\.)?(?:youtube\.com\/(?:[^/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([a-zA-Z0-9_-]{11})/;
    const match = videos.match(regex);

    if (match) {
      const videoId = match[1];
      return videoId; // Output: gi1K7Gor1CY
    } else {
    }
  };

  const isYouTubeVideo = isYouTubeURL(videos);

  // get full url
  const fullUrl = typeof window !== "undefined" ? window.location.href : "";

  const projectName =
    project.project?.general_information?.project_name ||
    project.project?.project_name ||
    "";
  const brochureFileNameBase =
    projectName && projectName.trim().length > 0
      ? projectName.trim().replace(/\s+/g, "-")
      : "Project";
  const brochureFileName = `${brochureFileNameBase}_Project_Brochure.pdf`;
  const brochureMediaDoc = project.project?.media?.documents?.find(
    (item: any) => item.label === "Project Brochure"
  );
  const brochureFileId =
    project.project?.general_information?.projectBrochure_fileID ||
    brochureMediaDoc?.url;
  const pdfDocument = brochureFileId
    ? {
        url: brochureFileId,
        file_name: brochureFileName,
      }
    : null;
  // similar listing
  const [getProjectSimilar] = useGetProjectSimilarMutation();

  useEffect(() => {
    const fetchData = async () => {
      if (project && project.project?.similar_projects) {
        try {
          const slData = project.project?.similar_projects.map(
            async (item: any) => {
              const data = await getProjectSimilar(item.value);
              return data;
            }
          );

          const similarData = await Promise.all(slData);
          setSimliarProjects(similarData);
        } catch (error) {
          console.error("Error fetching data:", error);
        }
      }
    };

    fetchData();
  }, [project, getProjectSimilar]);

  // avaialbe
  const [getListingAvailable] = useGetListingAvailableMutation();
  // console.log(project)
  useEffect(() => {
    const fetchData = async () => {
      if (project && project.project?.similar_projects) {
        try {
          const aData = project.project?.similar_projects.map(
            async (item: any) => {
              const data = await getListingAvailable({
                project_id: item.value,
              });
              return data;
            }
          );

          const availableData = await Promise.all(aData);
          setAvailables(availableData);
        } catch (error) {
          console.error("Error fetching data:", error);
        }
      }
    };

    fetchData();
  }, [project, getListingAvailable]);

  //slider
  const OPTIONS: EmblaOptionsType = { dragFree: true, loop: true };

  

  //visit
  const type = "project";

  const isLoggedIn = userInfo !== null;

  const [addView] = useAddViewedMutation();

  useEffect(() => {
    if (isLoggedIn) {
      const args = new URLSearchParams({
        listing_id: projectID,
        type: type,
      });

      const url = `${userInfo?.data?.id}?${args.toString()}`;

      // Call addView asynchronously and await its completion
      const addData = async () => {
        try {
          await addView(url);
        } catch (error) {
          console.error("Error adding view:", error);
        }
      };

      addData(); // Call the asynchronous function
    }
  }, [addView, isLoggedIn, projectID, userInfo?.data?.id]); // Include dependencies to ensure effect validity

  //download
  const handleBrochureDownload = async () => {
    if (!pdfDocument) {
      toast.info("No brochure available");
      return;
    }

    setDownloading(true);
    const url = `/v1/admin/file/upload/${pdfDocument.url}`;
    const filename = pdfDocument.file_name || "Project_Brochure.pdf";

    try {
      const response = await fetch(url, {
        method: "GET",
      });

      if (!response.ok) {
        throw new Error("Failed to fetch the brochure.");
      }

      const blob = await response.blob();
      const link = document.createElement("a");
      link.href = window.URL.createObjectURL(new Blob([blob]));
      link.setAttribute("download", filename);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (error) {
      console.error("Download error:", error);
      toast.error("Failed to download brochure.");
    } finally {
      setDownloading(false);
    }
  };

  const handleDownloadBtn = () => {
    if (isAuthenticated) {
      handleBrochureDownload();
    } else {
      dispatch(setPendingDownload(handleBrochureDownload));
      setModalOpen("signIn");
    }
  };

  const addToCompareHandler = () => {
    try {
      setAddingToCompare(true);
      // if (userInfo?.data) {
      const compare =
        projects &&
        projects?.find(
          (project: Record<string, any>) => project._id === projectID
        );
      if (!compare) {
        if (projects && projects?.length >= 3) {
          toast.error("You can only compare 3 projects at a time");
          return;
        }
      }
      dispatch(addToCompare({ project: project?.project }));
      const checkCompare = projects?.some(
        (list: any) => list._id === projectID
      );
      if (checkCompare) {
        toast.success("Removed from compare");
      } else {
        toast.success("Added to compare");
      }
      // } else {
      //   push(`${pathname}?modal=signIn&${searchParams.toString()}`);
      // }
    } catch (error) {
      toast.error("An unexpected error happened");
      console.error("An unexpected error happened:", error);
    } finally {
      setAddingToCompare(false);
    }
  };

  const handleCompareBtn = () => {
    if (isAuthenticated) {
      addToCompareHandler();
    } else {
      dispatch(setPendingDownload(addToCompareHandler));
      setModalOpen("signIn");
    }
  };

  useEffect(() => {
    if (userInfo?.data) {
      const compare =
        projects &&
        projects?.find(
          (project: Record<string, any>) => project._id === projectID
        );
      if (!compare) {
        if (projects && projects?.length >= 3) {
          toast.error("You can only compare 3 projects at a time");
          return;
        } else {
          const handleCompareOnLoad = () => {
            dispatch(compareOnLoad({ project: project?.project }));
          };
          handleCompareOnLoad();
        }
      }
    }

    // Remove from compare on page unload or change route
    window.addEventListener("beforeunload", () => {
      return dispatch(removeFromCompare({ project: projectID }));
    });

    return () => {
      window.removeEventListener("beforeunload", () => {
        return dispatch(removeFromCompare({ project: projectID }));
      });
    };
  }, [project, dispatch, projectID, projects, userInfo?.data]);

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
      return item?.listing_id === projectID;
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

      // if (userInfo?.data) {
      const args = new URLSearchParams();
      args.set("listing_id", projectID);
      args.set("action", isShortlisted ? "remove" : "add");
      args.set("type", "project");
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
      // } else {
      //   push(`${pathname}?modal=signIn&${searchParams.toString()}`);
      // }
    } catch (error) {
      console.error("An unexpected error happened:", error);
    }
  };

  const locality =
    project && project?.project?.locality_and_address?.address?.locality;
  const region =
    project && project?.project?.locality_and_address?.address?.region;
  const sub_region =
    project && project?.project?.locality_and_address?.address?.sub_region;

  // Merge the arrays into one
  //Near by projects
  const filterProjectData = {
    project_names_localities_subRegions: [locality],
  };

  const {
    data: nearBy,
    isLoading: isNearLoading,
    refetch: refetchNear,
  } = useGetProjectsByFiltersQuery(filterProjectData, {
    refetchOnMountOrArgChange: true,
  });

  const nearsBy = nearBy !== undefined ? nearBy?.data : [];

  // filter nearby projects from similar projects
  const filterSimilarProjects = simliarProjects?.filter((item: any) => {
    return !nearsBy?.some(
      (project: any) => project?._id === item?.data?.project?._id
    );
  });

  const filterNearByProjects =
    nearsBy &&
    nearsBy.filter(
      (item: any) =>
        !simliarProjects?.some((project: any) => project?._id === item?._id) &&
        item?._id !== projectID
    );

  // const unitPlans = project?.project?.configuration
  //   ?.map((config: any) => {
  //     return config.unit_plan
  //       ? {
  //         url: config.unit_plan,
  //         label: `${config.config_type} - ${config.bhk} - ${config.rera_area !== "-" ? config.rera_area : config.carpet_area !== "-" ? config.carpet_area : config.built_up_area} Sq.Ft`,
  //       }
  //       : null;
  //   })
  //   .filter((item: any) => item !== null);

  const sitePlans = project?.project?.media?.images
    ?.map((media: any) => {
      return media.label === "Site Plan" ||
        media.label === "Location Plan" ||
        media.label === "Township Plan"
        ? media
        : null;
    })
    .filter((item: any) => item !== null);

  const [getBrokerByLisitngId] = useGetBrokerByLisitngIdMutation();

  useEffect(() => {
    if (
      (availableRent && availableRent.length > 0) ||
      (availableSale && availableSale.length > 0)
    ) {
      const available = availableRent.concat(availableSale);
      const brokerIds = available.map(
        (item: any) => item.broker_and_agent.broker_id
      );

      const fetchBrokerData = async () => {
        const aData = brokerIds.map(async (item: any) => {
          const data = await getBrokerByLisitngId(item);
          return data;
        });

        const brokerData = await Promise.all(aData);
        setRentBroker(brokerData);
      };

      // fetchBrokerData();
    }
  }, [availableRent, availableSale, getBrokerByLisitngId]);

  const SaleBrokers =
    listings &&
    listings.filter(
      (item: any) =>
        item.commercial_details.property_purpose === "sale" &&
        item.commercial_details.availablility_status.name === "Available"
    );

  const isReadyToMove: boolean = project?.project?.general_information
    ?.completion_date
    ? dayjs(project?.project?.general_information?.completion_date).isBefore(
        dayjs()
      )
    : false;
  const completionDate = dayjs(
    project?.project?.general_information?.completion_date
  ).format("MMM, YYYY");
  const reraIds = project?.project?.general_information?.rera_id;

  const highlights =
    project?.project?.project_description?.highlights &&
    project?.project?.project_description?.highlights.length > 0
      ? project?.project?.project_description?.highlights
      : [];

  // Developer
  const developer = project?.project
    ? project?.project?.general_information?.developer_id
    : "";
  const developerId: string = developer ? developer?._id : "";
  const developerName: string = project?.project
    ? project?.project?.general_information?.developer_name
    : "";

  const isMobile = useMediaQuery("(max-width: 430px)");

  const [showAll, setShowAll] = useState(false);
  const amenities = project?.project?.amenities || [];
  const visibleCount = 11;
  const hasMore = amenities.length > visibleCount;

  const displayedAmenities = showAll
    ? amenities
    : amenities.slice(0, visibleCount);

  const statusColorMap: Record<string, string> = {
    "Ready to Move": "from-[#2ECC71] to-[#17A855]",
    "Under Construction": "from-[#5D6D7E] to-[#3E5063]",
    "Upcoming Project": "from-[#8E44AD] to-[#672980]",
    "Pre Launch": "from-[#F39C12] to-[#C67E0B]",
  };

  const status = projectID?.status || project?.status || "";
  console.log("status", project?.status, projectID?.status, status);
  function formatNumberIndian(num: any) {
    if (num >= 1_00_00_000) {
      // 1 crore = 10,000,000
      return (num / 1_00_00_000).toFixed(1).replace(/\.0$/, "") + "Cr";
    }
    if (num >= 1_00_000) {
      // 1 lakh = 100,000
      return (num / 1_00_000).toFixed(1).replace(/\.0$/, "") + "L";
    }
    if (num >= 1_000) {
      // thousand
      return (num / 1_000).toFixed(1).replace(/\.0$/, "") + "k";
    }
    return num.toString();
  }

  const minRent = project.project?.rentRange?.minimumPriceRange || 0;
  const maxRent = project.project?.rentRange?.maximumPriceRange || 0;
  const avgRent = (minRent + maxRent) / 2;

  const minSale = project.project?.saleRange?.minimumPriceRange || 0;
  const maxSale = project.project?.saleRange?.maximumPriceRange || 0;
  const avgSale = (minSale + maxSale) / 2;

  const rentalYield = avgSale > 0 ? ((avgRent * 12) / avgSale) * 100 : 0;

  return (
    <div className="px-2">
      {isLoading ? (
        <Loader />
      ) : (
        <>
          {/* Old Mobile header */}
          {/* <div className="fixed top-0 z-20 block w-full border-b border-[#D4D4D4] bg-[#fff] p-0 lg:hidden">
            <div className="flex items-center justify-between px-2 py-3">
              <div className="flex items-center gap-4">
                <div>
                  <SectionTitle
                    title={`${project.project?.general_information.project_name ? project.project.general_information.project_name : ""}`}
                    className="text-sm"
                  />
                  <p className="text-xs font-normal text-[#6D6D6D] md:text-sm">
                    {`${
                      project &&
                      project.project?.locality_and_address?.address
                        ?.locality &&
                      project.project?.locality_and_address?.address?.locality
                    }`}
                    ,&nbsp;
                    {`${
                      project &&
                      project.project?.locality_and_address?.address
                        ?.sub_region &&
                      project.project?.locality_and_address?.address?.sub_region
                    }`}
                  </p>
                </div>
              </div>
              <div
                className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-100"
                onClick={() => window.close()}
              >
                <Icon name={"LuX"} className="h-6 w-6 text-gray-600" />
              </div>
            </div>
          </div> */}

          {/* Desktop header */}
          {/* <Section className="hidden pt-5 lg:block">
            <div className="flex items-center justify-between gap-4">
              <div className="w-full">
                <div className="flex justify-between">
                  <div className="block w-[50vh]">
                    <div className="flex items-center gap-4">
                      <h1 className="font-semibold text-[#000000] md:text-xl lg:text-2xl">
                        {`${project.project?.general_information.project_name ? project.project.general_information.project_name : ""}`}
                      </h1>
                    </div>
                    <div className="flex w-full items-center justify-between gap-3">
                      <div className="flex items-center justify-between gap-4 lg:w-3/4">
                        <p className="font-medium text-[#6D6D6D]">
                          {`${
                            project &&
                            project.project?.locality_and_address?.address
                              ?.locality &&
                            project.project?.locality_and_address?.address
                              ?.locality
                          }`}
                          ,&nbsp;
                          {`${
                            project &&
                            project.project?.locality_and_address?.address
                              ?.sub_region &&
                            project.project?.locality_and_address?.address
                              ?.sub_region
                          }`}
                        </p>

                        <ul className="flex place-items-end items-center gap-2">
                          <li className="w-auto rounded-sm bg-gray-100 px-3 py-1">
                            <p className="fon text-sm font-medium text-gray-600">
                              {isReadyToMove
                                ? "Ready to Move"
                                : "Under Construction"}
                            </p>
                          </li>
                          <li className="w-auto rounded-sm bg-gray-100 px-3 py-1">
                            <p className="fon text-sm font-medium text-gray-600">
                              {isReadyToMove ? "Completed on" : "Possession on"}{" "}
                              {completionDate}
                            </p>
                          </li>
                          {reraIds && reraIds !== "NA" && (
                            <li>
                              <TooltipProvider>
                                <Tooltip>
                                  <TooltipTrigger className="flex w-auto flex-row items-center justify-center gap-2 rounded-sm bg-gray-100 px-3 py-1">
                                    <p className="fon text-sm font-medium text-gray-600">
                                      RERA
                                    </p>
                                    <Icon
                                      name="TbInfoCircle"
                                      className="h-4 w-4 text-black"
                                    />
                                  </TooltipTrigger>
                                  <TooltipContent>
                                    <p>{reraIds}</p>
                                  </TooltipContent>
                                </Tooltip>
                              </TooltipProvider>
                            </li>
                          )}
                        </ul>
                      </div>
                    </div>
                  </div>
                  <div>
                    {!isMobile && (
                      <ul className="mb-2 flex w-full items-center justify-between gap-x-2">
                        <li className="w-auto">
                          <ShareProjectModal
                            photos={projectImages[0]}
                            name={
                              project.project?.general_information.project_name
                            }
                            locality={
                              project.project?.locality_and_address?.address
                                ?.locality
                            }
                            region={
                              project.project?.locality_and_address?.address
                                ?.sub_region
                            }
                            id={projectID}
                            fullUrl={fullUrl}
                          >
                            <Button
                              type="button"
                              variant={"ghost"}
                              className="flex items-center p-2 text-sm font-medium text-[#242424] hover:rounded-full hover:bg-[#FAFAF9] hover:shadow-md"
                            >
                              <Icon name="LuShare" className="mr-1 h-4 w-4" />
                              <span>Share</span>
                            </Button>
                          </ShareProjectModal>
                        </li>
                        <li className="w-auto">
                          <Button
                            type="button"
                            variant={"ghost"}
                            className="flex items-center p-2 text-sm font-medium text-[#242424] hover:rounded-full hover:bg-[#FAFAF9] hover:shadow-md"
                            onClick={handleCompareBtn}
                          >
                            <Icon
                              name="LuScale"
                              className={cn(
                                "mr-1 h-4 w-4",
                                userInfo &&
                                  projects &&
                                  projects?.find(
                                    (listing: Record<string, any>) =>
                                      listing._id === projectID
                                  ) &&
                                  "fill-green-500 text-green-500"
                              )}
                            />
                            Compare
                            {projects &&
                              projects?.find(
                                (listing: Record<string, any>) =>
                                  listing._id === projectID
                              ) &&
                              "d"}
                          </Button>
                        </li>
                        <li className="w-auto">
                          <Button
                            type="button"
                            variant={"ghost"}
                            className="flex items-center p-2 text-sm font-medium text-[#242424] hover:rounded-full hover:bg-[#FAFAF9] hover:shadow-md"
                            onClick={() => {
                              if (isAuthenticated) {
                                startTransition(() =>
                                  handleShortlist(!shortlist)
                                );
                              } else {
                                dispatch(
                                  setPendingDownload(() => {
                                    startTransition(() =>
                                      handleShortlist(!shortlist)
                                    );
                                  })
                                );
                                setModalOpen("signIn");
                              }
                            }}
                          >
                            <Icon
                              name="LuHeart"
                              className={cn(
                                "mr-1 h-4 w-4",
                                shortlist && "fill-red-500/50",
                                shortlist && isShortlisted && "fill-red-500",
                                !shortlist &&
                                  isShortlisted &&
                                  "fill-gray-600/10"
                              )}
                            />
                            Shortlist{(shortlist || isShortlisted) && "ed"}
                          </Button>
                        </li>
                      </ul>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </Section> */}

          <Section className="lg:py-5">
            <div className="grid justify-between gap-4 lg:flex">
              <div className="w-auto lg:w-3/4">
                <div className="mb-3 flex justify-between">
                  <div className="hidden w-[50vh] md:block">
                    <div className="flex items-center gap-4">
                      <h1 className="font-semibold text-[#000000] text-lg md:text-xl lg:text-2xl">
                        {project.project?.general_information.project_name ||
                          ""}
                      </h1>
                    </div>
                    <div className="flex w-full items-center justify-between gap-3">
                      <div className="flex items-center justify-between gap-4 lg:w-3/4">
                        <p className="font-medium text-[#6D6D6D]">
                          {project?.project?.locality_and_address?.address
                            ?.locality || ""}
                          ,&nbsp;
                          {project?.project?.locality_and_address?.address
                            ?.sub_region || ""}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="self-center">
                   
                  </div>
                </div>
                <div className="grid h-full grid-cols-1">
                  <div>
                    <Tabs defaultValue="Photos" className="">
                      <TabsList className="  relative grid h-auto grid-cols-5 bg-transparent p-0 lg:border lg:p-1 lg:border-[#000000] lg:rounded-full">
                        <TabsTrigger
                          value="Photos"
                          className="flex h-14 flex-col text-wrap border border-transparent bg-transparent text-xs font-medium uppercase text-[#6D6D6D] data-[state=active]:border-b-2 lg:data-[state=active]:rounded-full data-[state=active]:border-b-[#000000] md:data-[state=active]:bg-[#000000] md:bg- data-[state=active]:font-semibold data-[state=active]:text-black data-[state=active]:rounded-none md:data-[state=active]:text-white data-[state=active]:shadow-none md:h-9 md:flex-row md:gap-2 md:text-sm md:capitalize"
                        >
                          <Icon name="FaPhotoVideo" className="" />
                          <span>Photos</span>
                        </TabsTrigger>
                        <TabsTrigger
                          value="Videos"
                          className="flex h-14 flex-col text-wrap border border-transparent bg-transparent text-xs font-medium uppercase text-[#6D6D6D] ddata-[state=active]:border-b-2 lg:data-[state=active]:rounded-full data-[state=active]:border-b-[#000000] md:data-[state=active]:bg-[#000000] data-[state=active]:font-semibold data-[state=active]:text-black data-[state=active]:rounded-none md:data-[state=active]:text-white data-[state=active]:shadow-none md:h-9 md:flex-row md:gap-2 md:text-sm md:capitalize"
                        >
                          <Icon name="LuVideo" />
                          <span>Video</span>
                        </TabsTrigger>
                        <TabsTrigger
                          value="VR-tour"
                          className="flex h-14 flex-col text-wrap border border-transparent bg-transparent text-xs font-medium uppercase text-[#6D6D6D] data-[state=active]:border-b-2 lg:data-[state=active]:rounded-full data-[state=active]:border-b-[#000000] md:data-[state=active]:bg-[#000000] data-[state=active]:font-semibold data-[state=active]:text-black data-[state=active]:rounded-none md:data-[state=active]:text-white data-[state=active]:shadow-none md:h-9 md:flex-row md:gap-2 md:text-sm md:capitalize"
                        >
                          <Icon name="FaPhotoVideo" className="" />
                          <span>Amenities</span>
                        </TabsTrigger>
                        <TabsTrigger
                          value="complex"
                          className="flex h-14 flex-col text-wrap border border-transparent bg-transparent text-xs font-medium uppercase text-[#6D6D6D] data-[state=active]:border-b-2 lg:data-[state=active]:rounded-full data-[state=active]:border-b-[#000000] md:data-[state=active]:bg-[#000000] data-[state=active]:font-semibold data-[state=active]:text-black data-[state=active]:rounded-none md:data-[state=active]:text-white data-[state=active]:shadow-none md:h-9 md:flex-row md:gap-2 md:text-sm md:capitalize"
                        >
                          <Icon name="LuLayoutGrid" />
                          <span>{isMobile ? "Plans" : "Project Plans"}</span>
                        </TabsTrigger>
                        <TabsTrigger
                          value="Plans"
                          className="flex h-14 flex-col text-wrap border border-transparent bg-transparent text-xs font-medium uppercase text-[#6D6D6D] data-[state=active]:border-b-2 lg:data-[state=active]:rounded-full data-[state=active]:border-b-[#000000] md:data-[state=active]:bg-[#000000] data-[state=active]:font-semibold data-[state=active]:text-black data-[state=active]:rounded-none md:data-[state=active]:text-white data-[state=active]:shadow-none md:h-9 md:flex-row md:gap-2 md:text-sm md:capitalize"
                        >
                          <Icon name="LuBuilding" />
                          <span>Views</span>
                        </TabsTrigger>
                      </TabsList>
                      <TabsContent value="Photos" className=" pt-0">
                        <CarouselProjectDetails
                          slides={
                            filteredProjectImages ? filteredProjectImages : []
                          }
                          options={OPTIONS}
                        />
                      </TabsContent>
                      <TabsContent value="Videos">
                        {videos ? (
                          isYouTubeVideo ? (
                            <iframe
                              src={`https://www.youtube.com/embed/${project && isYouTubeVideo}`}
                              name="TOUR NAME"
                              width="100%"
                              height={isMobile ? "280px" : "580px"}
                              allow="fullscreen; accelerometer; gyroscope; magnetometer; vr"
                            ></iframe>
                          ) : (
                            videos && (
                              <video
                                controls
                                src={`https://cdn.rezide.in/images/${project && videos}.mp4`}
                                width="100%"
                                height={isMobile ? "280px" : "580px"}
                              ></video>
                            )
                          )
                        ) : (
                          <div className="flex h-[280px] items-center justify-center bg-primary md:h-[580px]">
                            <p className="text-primary-foreground">
                              No video available
                            </p>
                          </div>
                        )}
                      </TabsContent>
                      <TabsContent value="VR-tour">
                        <CarouselProjectDetails
                          slides={amenityImages ? amenityImages : []}
                          options={OPTIONS}
                        />
                      </TabsContent>
                      <TabsContent value="complex">
                        {sitePlans && sitePlans.length > 0 && (
                          <CarouselProjectDetails
                            slides={sitePlans ? sitePlans : []}
                            options={OPTIONS}
                          />
                        )}
                        {sitePlans && sitePlans.length === 0 && (
                          <div className="flex h-[280px] items-center justify-center bg-primary md:h-[580px]">
                            <p className="text-primary-foreground">
                              No project plan available
                            </p>
                          </div>
                        )}
                      </TabsContent>
                      <TabsContent value="Plans" className="mt-6">
                        <div className="grid h-full grid-cols-4 place-content-center gap-x-2 gap-y-4">
                          {views &&
                            views.map((item: any, index: number) => {
                              return (
                                <Card
                                  key={index}
                                  className="border-none bg-transparent p-2 lg:rounded-xl lg:border lg:bg-card lg:shadow"
                                >
                                  <CardContent className="grid min-h-[100px] items-center justify-center gap-4 text-wrap p-5 text-center">
                                    <p className="sm:text-md text-wrap px-4 text-sm lg:text-lg">
                                      {item}
                                    </p>
                                  </CardContent>
                                </Card>
                              );
                            })}
                        </div>
                      </TabsContent>
                    </Tabs>
                  </div>
                </div>
              </div>

              {/* Mobile header */}
              {isMobile && (
                <div className="flex w-full flex-col gap-4 bg-white pb-6 pt-6">
                  <div className="flex flex-col gap-4">
                    <div className="flex items-center justify-between space-x-2">
                      {/* <div> */}
                      <SectionTitle
                        title={`${project.project?.general_information.project_name ? project.project.general_information.project_name : ""}`}
                        className="text-lg font-semibold"
                      />
                      {/* Like, share and compare buttons */}
                      <ul className="flex gap-x-2">
                        <li className="w-auto">
                          <ShareProjectModal
                            photos={projectImages[0]}
                            name={
                              project.project?.general_information.project_name
                            }
                            locality={
                              project.project?.locality_and_address?.address
                                ?.locality
                            }
                            region={
                              project.project?.locality_and_address?.address
                                ?.sub_region
                            }
                            id={projectID}
                            fullUrl={fullUrl}
                          >
                            <Button
                              type="button"
                              variant={"ghost"}
                              className="flex items-center rounded-lg border border-gray-200 p-2 text-[#242424]"
                            >
                              <Icon name="LuShare" className="h-4 w-4" />
                            </Button>
                          </ShareProjectModal>
                        </li>
                        <li className="w-auto">
                          <Button
                            type="button"
                            variant={"ghost"}
                            className="flex items-center rounded-lg border border-gray-200 p-2 text-[#242424]"
                            onClick={handleCompareBtn}
                          >
                            <Icon
                              name="LuScale"
                              className={cn(
                                "h-4 w-4",
                                userInfo &&
                                  projects &&
                                  projects?.find(
                                    (listing: Record<string, any>) =>
                                      listing._id === projectID
                                  ) &&
                                  "fill-green-500 text-green-500"
                              )}
                            />
                          </Button>
                        </li>
                        <li className="w-auto">
                          <Button
                            type="button"
                            variant={"ghost"}
                            className="flex items-center rounded-lg border border-gray-200 p-2 text-[#242424]"
                            onClick={() => {
                              if (isAuthenticated) {
                                startTransition(() =>
                                  handleShortlist(!shortlist)
                                );
                              } else {
                                dispatch(
                                  setPendingDownload(() => {
                                    startTransition(() =>
                                      handleShortlist(!shortlist)
                                    );
                                  })
                                );
                                setModalOpen("signIn");
                              }
                            }}
                          >
                            <Icon
                              name="LuHeart"
                              className={cn(
                                "h-4 w-4",
                                shortlist && "fill-red-500/50",
                                shortlist && isShortlisted && "fill-red-500",
                                !shortlist &&
                                  isShortlisted &&
                                  "fill-gray-600/10"
                              )}
                            />
                          </Button>
                        </li>
                      </ul>
                      {/* </div> */}
                    </div>
                    {/* Developer name and locality */}
                    <div>
                      {developerName && (
                        <Link
                          href={`/developers/${developerId}`}
                          target="_blank"
                        >
                          <span className="text-sm font-medium text-blue-500">
                            {developerName} &bull;{" "}
                          </span>
                        </Link>
                      )}
                      <span className="text-sm font-medium leading-loose text-[#6D6D6D]">
                        {/* {`${project &&
                              project.project?.locality_and_address?.address
                                ?.locality &&
                              project.project?.locality_and_address?.address?.locality
                              }`} */}
                        {/* ,&nbsp; */}
                        {`${
                          project &&
                          project.project?.locality_and_address?.address
                            ?.sub_region &&
                          project.project?.locality_and_address?.address
                            ?.sub_region
                        }`}
                      </span>
                    </div>
                  </div>

                  {/* Ready, RERA ids, Completed at */}
                  <ul className="flex flex-wrap gap-2">
                    <li className="w-auto rounded-sm bg-gray-100 px-3 py-1">
                      <p className="fon text-xs font-medium text-gray-600">
                        {isReadyToMove ? "Ready to Move" : "Under Construction"}
                      </p>
                    </li>
                    <li className="w-auto rounded-sm bg-gray-100 px-3 py-1">
                      <p className="fon text-xs font-medium text-gray-600">
                        {isReadyToMove ? "Completed" : "Possession"}{" "}
                        {completionDate}
                      </p>
                    </li>
                    {reraIds && reraIds !== "NA" && (
                      <li>
                        <TooltipProvider>
                          <Popover>
                            <PopoverTrigger className="flex w-auto flex-row items-center justify-center gap-2 rounded-sm bg-gray-100 px-3 py-1">
                              <>
                                <p className="fon text-xs font-medium text-gray-600">
                                  RERA
                                </p>
                                <Icon
                                  name="TbInfoCircle"
                                  className="h-3 w-3 text-black"
                                />
                              </>
                            </PopoverTrigger>
                            <PopoverContent className="bg-black">
                              <p className="text-white">{reraIds}</p>
                            </PopoverContent>
                          </Popover>
                        </TooltipProvider>
                      </li>
                    )}
                  </ul>

                  {/* Address */}
                  <div className="flex flex-col space-y-2">
                    <p className="text-xs font-bold uppercase text-black">
                      Address
                    </p>
                    <p className="text-xs lg:text-xs">
                      {`${project.project?.locality_and_address !== null && project.project?.locality_and_address !== undefined && project.project?.locality_and_address?.address.line_1}`}
                    </p>
                    <Link
                      href={`https://www.google.com/maps?q=${project?.project?.locality_and_address?.coordinates?.latitude},${project?.project?.locality_and_address?.coordinates?.longitude}`}
                      target="_blank"
                      className="text-xs text-[#0077B6]"
                    >
                      <Icon
                        name="LuMapPin"
                        className="mr-1 inline-block h-4 w-4"
                      />
                      On Google Maps
                    </Link>
                  </div>
                </div>
              )}

              <div className="mt-2 w-auto lg:mt-0 lg:w-1/4">
                {/* Like, share and compare buttons */}
                {/* {!isMobile && (
                  <ul className="mb-2 flex w-full items-center justify-between gap-x-2">
                    <li className="w-auto">
                      <ShareProjectModal
                        photos={projectImages[0]}
                        name={project.project?.general_information.project_name}
                        locality={
                          project.project?.locality_and_address?.address
                            ?.locality
                        }
                        region={
                          project.project?.locality_and_address?.address
                            ?.sub_region
                        }
                        id={projectID}
                        fullUrl={fullUrl}
                      >
                        <Button
                          type="button"
                          variant={"ghost"}
                          className="flex items-center p-2 text-sm font-medium text-[#242424] hover:rounded-full hover:bg-[#FAFAF9] hover:shadow-md"
                        >
                          <Icon name="LuShare" className="mr-1 h-4 w-4" />
                          <span>Share</span>
                        </Button>
                      </ShareProjectModal>
                    </li>
                    <li className="w-auto">
                      <Button
                        type="button"
                        variant={"ghost"}
                        className="flex items-center p-2 text-sm font-medium text-[#242424] hover:rounded-full hover:bg-[#FAFAF9] hover:shadow-md"
                        onClick={handleCompareBtn}
                      >
                        <Icon
                          name="LuScale"
                          className={cn(
                            "mr-1 h-4 w-4",
                            userInfo &&
                              projects &&
                              projects?.find(
                                (listing: Record<string, any>) =>
                                  listing._id === projectID
                              ) &&
                              "fill-green-500 text-green-500"
                          )}
                        />
                        Compare
                        {projects &&
                          projects?.find(
                            (listing: Record<string, any>) =>
                              listing._id === projectID
                          ) &&
                          "d"}
                      </Button>
                    </li>
                    <li className="w-auto">
                      <Button
                        type="button"
                        variant={"ghost"}
                        className="flex items-center p-2 text-sm font-medium text-[#242424] hover:rounded-full hover:bg-[#FAFAF9] hover:shadow-md"
                        onClick={() => {
                          if (isAuthenticated) {
                            startTransition(() => handleShortlist(!shortlist));
                          } else {
                            dispatch(
                              setPendingDownload(() => {
                                startTransition(() =>
                                  handleShortlist(!shortlist)
                                );
                              })
                            );
                            setModalOpen("signIn");
                          }
                        }}
                      >
                        <Icon
                          name="LuHeart"
                          className={cn(
                            "mr-1 h-4 w-4",
                            shortlist && "fill-red-500/50",
                            shortlist && isShortlisted && "fill-red-500",
                            !shortlist && isShortlisted && "fill-gray-600/10"
                          )}
                        />
                        Shortlist{(shortlist || isShortlisted) && "ed"}
                      </Button>
                    </li>
                  </ul>
                )} */}

                {/* Project Details */}
                <div className="flex flex-col gap-1 h-full sm:h-[720px]">
                 {!isMobile && (
                      <ul className="mb-2 flex w-full items-start justify-between gap-x-2">
                        <li className="w-auto">
                          <ShareProjectModal
                            photos={projectImages[0]}
                            name={
                              project.project?.general_information.project_name
                            }
                            locality={
                              project.project?.locality_and_address?.address
                                ?.locality
                            }
                            region={
                              project.project?.locality_and_address?.address
                                ?.sub_region
                            }
                            id={projectID}
                            fullUrl={fullUrl}
                          >
                            <Button
                              type="button"
                              variant={"ghost"}
                              className="flex items-center p-2 text-sm font-medium text-[#242424] hover:rounded-full hover:bg-[#FAFAF9] hover:shadow-md"
                            >
                              <Icon name="LuShare" className="mr-1 h-4 w-4" />
                              <span>Share</span>
                            </Button>
                          </ShareProjectModal>
                        </li>
                        <li className="w-auto">
                          <Button
                            type="button"
                            variant={"ghost"}
                            className="flex items-center p-2 text-sm font-medium text-[#242424] hover:rounded-full hover:bg-[#FAFAF9] hover:shadow-md"
                            onClick={handleCompareBtn}
                          >
                            <Icon
                              name="LuScale"
                              className={cn(
                                "mr-1 h-4 w-4",
                                userInfo &&
                                  projects &&
                                  projects?.find(
                                    (listing: Record<string, any>) =>
                                      listing._id === projectID
                                  ) &&
                                  "fill-green-500 text-green-500"
                              )}
                            />
                            Compare
                            {projects &&
                              projects?.find(
                                (listing: Record<string, any>) =>
                                  listing._id === projectID
                              ) &&
                              "d"}
                          </Button>
                        </li>
                        <li className="w-auto">
                          <Button
                            type="button"
                            variant={"ghost"}
                            className="flex items-center p-2 text-sm font-medium text-[#242424] hover:rounded-full hover:bg-[#FAFAF9] hover:shadow-md"
                            onClick={() => {
                              if (isAuthenticated) {
                                startTransition(() =>
                                  handleShortlist(!shortlist)
                                );
                              } else {
                                dispatch(
                                  setPendingDownload(() => {
                                    startTransition(() =>
                                      handleShortlist(!shortlist)
                                    );
                                  })
                                );
                                setModalOpen("signIn");
                              }
                            }}
                          >
                            <Icon
                              name="LuHeart"
                              className={cn(
                                "mr-1 h-4 w-4",
                                shortlist && "fill-red-500/50",
                                shortlist && isShortlisted && "fill-red-500",
                                !shortlist &&
                                  isShortlisted &&
                                  "fill-gray-600/10"
                              )}
                            />
                            Shortlist{(shortlist || isShortlisted) && "ed"}
                          </Button>
                        </li>
                      </ul>
                    )}
                  <div className="flex h-full flex-col rounded-lg border-t border-b px-0 lg:px-4 pb-6 md:border md:border-[#BDBDBD] md:bg-[#FAFAF9] pt-5 md:pt-2">
                    <SectionTitle
                      title={`PROJECT HIGHLIGHTS`}
                      className="mb-1 text-xl uppercase md:text-left md:text-2xl lg:mt-1.5 lg:mb-1 lg:text-left xl:text-2xl"
                    />

                    {!isMobile && (
                      <>
                        <p className="text-xs lg:text-xs">
                          {`${project.project?.locality_and_address?.address?.line_1 || ""}`}
                        </p>
                        <Link
                          href={`https://www.google.com/maps?q=${project?.project?.locality_and_address?.coordinates?.latitude},${project?.project?.locality_and_address?.coordinates?.longitude}`}
                          target="_blank"
                          className="text-sm mt-2 font-semibold text-[#0077B6]"
                        >
                          View on Map
                        </Link>
                        <Separator className="my-4" />
                      </>
                    )}

                    {/* Highlights (stretches to fill space) */}
                    <div className="flex  h-full overflow-hidden">
                      {/* {isHighlightsOpen ? ( */}
                        <ScrollArea className="h-full sm:max-h-[430px] no-scrollbar overflow-y-auto pr-3">
                          <ul className="mb-4 list-disc space-y-2.5">
                            {highlights.map((item: any, index: number) => (
                              <li
                                key={index}
                                className="flex items-start gap-2 text-sm font-normal text-[#242424]"
                              >
                                {/* <Icon
                                  name="GoDotFill"
                                  className="h-5 w-5 fill-black"
                                /> */}
                                <GoDotFill className="h-3 w-3 mt-2 flex-shrink-0" />
                                <div>{item}</div>
                              </li>
                            ))}
                          </ul>
                        </ScrollArea>
                      {/* ) : ( */}
                      {/* )} */}
                    </div>

                    {/* Footer Button stays bottom */}
                    <div className="pt-4 flex justify-center border-t border-gray-400">
                      <Button
                        variant="outline"
                        className="flex gap-2 w-full rounded hover:bg-gray-200 hover:text-black bg-white border border-gray-500  "
                        onClick={handleDownloadBtn}
                        disabled={downloading}
                      >
                        <Icon name="MdPictureAsPdf" />
                        <span>
                          {downloading ? "Downloading..." : "Brochure"}
                        </span>
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Section>

          {/* Project Summary */}
          <Section className="py-10">
            <div className="flex flex-col justify-between lg:flex-row">
              <SectionTitle
                title="Project Summary"
                className="mb-2 text-xl uppercase md:text-left md:text-4xl lg:my-10 lg:text-center xl:text-4xl"
              />
              <div className="flex h-fit gap-2 lg:self-center">
                {" "}
                <div
                  className={`w-auto list-none rounded-lg bg-gradient-to-r px-3 py-1 text-sm font-medium text-white ${
                    statusColorMap[
                      isReadyToMove ? "Ready to Move" : "Under Construction"
                    ] || "from-gray-400 to-gray-500"
                  }`}
                >
                  {isReadyToMove ? "Ready to Move" : "Under Construction"}
                </div>
                <div
                  className={`w-auto list-none rounded-lg bg-gradient-to-r px-3 py-1 text-sm font-medium text-white ${
                    statusColorMap[
                      isReadyToMove ? "Ready to Move" : "Under Construction"
                    ] || "from-gray-400 to-gray-500"
                  }`}
                >
                  {/* {isReadyToMove ? "Completed on" : "Possession on"}{" "} */}
                  {completionDate}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-0 md:grid-cols-2 lg:gap-6">
              {/* Left Card */}
              <div className="my-3">
                <ProjectSummaryCard
                  data={[
                    {
                      label: "Plot Area",
                      value: `${project?.project?.general_information?.acres ?? "--"} ${
                        plotArea.find(
                          (item: any) =>
                            item.id ===
                            project?.project?.general_information?.plot_area
                        )?.name ?? "--"
                      }`,
                    },
                    {
                      label: "Recreation",
                      value: `${project?.project?.amenities?.length ?? 0} Amenities`,
                    },
                    ...(project?.projectOverview?.tower_count != 0
                      ? [
                          {
                            label: "No. of Towers",
                            value: `${project?.projectOverview?.tower_count ?? "--"} Towers`,
                          },
                        ]
                      : []),
                    ...(project?.projectOverview?.no_of_units != 0
                      ? [
                          {
                            label: "No. of Units",
                            value: `${project?.projectOverview?.no_of_units ?? "--"} Units`,
                          },
                        ]
                      : []),
                  ]}
                />
              </div>

              {/* Right Card */}
              <div className="my-3">
                <ProjectSummaryCard
                  data={[
                    {
                      label: "Unit Config",
                      value:
                        `${project?.projectOverview?.bhk}` || "NA",
                    },
                    {
                      label: "Size Range",
                      value: `${project?.projectOverview?.areaRange ?? "--"}`,
                    },
                    // Sale Range first
                    ...(project?.projectOverview?.sale_range
                      ? [
                          {
                            label: "Sale Range",
                            value: `Rs ${project?.projectOverview?.sale_range ?? "--"}`,
                            extraContent: (
                              <h1 className="text-xs font-semibold text-gray-400">
                                Rate:{" "}
                                {project?.project?.saleRange?.avgRate
                                  ? `Rs ${project.project.saleRange.avgRate.toLocaleString("en-IN")} psf`
                                  : "NA"}
                              </h1>
                            ),
                          },
                        ]
                      : [
                          {
                            label: "Sale Range",
                            value: `NA`,
                            extraContent: (
                              <h1 className="hidden text-xs font-semibold text-gray-400 lg:flex">
                                Rate : NA
                              </h1>
                            ),
                          },
                        ]),
                    // Rent Range second
                    ...(project?.projectOverview?.rent_range 
                      ? [
                          {
                            label: "Rent Range",
                            value: `₹${project?.projectOverview?.rent_range ?? "--"}`,
                            extraContent: (
                              <h1 className="text-xs font-semibold text-gray-400">
                                Yield:{" "}
                                {project?.projectOverview?.rentRange?.rentalYield
                                  ? `${project?.projectOverview?.rentRange?.rentalYield}%`
                                  : "NA"}
                              </h1>
                            ),
                          },
                        ]
                      : [
                          {
                            label: "Rent Range",
                            value: `NA`,
                            extraContent: (
                              <h1 className="hidden text-xs font-semibold text-gray-400 lg:flex">
                                Yield: NA
                              </h1>
                            ),
                          },
                        ]),
                  ]}
                />
              </div>
            </div>

            {/* {project?.project?.price_range &&
              project?.project?.price_range?.length > 0 && (
                <>
                  <div className="mt-3 flex w-full flex-col space-y-3">
                    {project?.project?.price_range &&
                      project?.project?.price_range?.map(
                        (item: any, index: number) => (
                          <ProjectSummaryExpandableCard
                            key={index}
                            bhk={item.name}
                            areaRange={`${item.minArea_search} - ${item.maxArea_search}`}
                            rentRange={`${formatNumberIndian(item?.rentalMin_search ?? 0)} - ${formatNumberIndian(item?.rentalMax_search ?? 0)}`}
                            saleRange={`${formatNumberIndian(item?.saleMin_search ?? 0)} - ${formatNumberIndian(item?.saleMax_search ?? 0)}`}
                          />
                        )
                      )}
                  </div>
                </>
              )} */}
          </Section>

          {/* Configuration */}
          <Section className="py-10">
            <Tabs defaultValue="unit-plan">
              <div className="grid lg:flex lg:justify-between">
                <SectionTitle
                  title={
                    <>
                      {/* Mobile title */}
                      <span className="block lg:hidden">Plans</span>
                      {/* Desktop title */}
                      <span className="hidden lg:block">
                        Configuration Plans 
                      </span>
                    </>
                  }
                  className="mb-5 text-left text-xl uppercase md:text-4xl lg:text-center xl:text-4xl"
                />
                <TabsList className="grid h-10 grid-cols-2 gap-1 rounded-xl border border-black bg-transparent">
                  <TabsTrigger
                    value="unit-plan"
                    className="text-sm hover:rounded-lg hover:bg-[#eee] hover:text-[#000] hover:shadow-md data-[state=active]:rounded-lg data-[state=active]:bg-black data-[state=active]:text-white data-[state=active]:shadow-md"
                  >
                    Unit Plan
                  </TabsTrigger>
                  <TabsTrigger
                    value="floor-plan"
                    className="text-sm hover:rounded-lg hover:bg-[#eee] hover:text-[#000] hover:shadow-md data-[state=active]:rounded-lg data-[state=active]:bg-black data-[state=active]:text-white data-[state=active]:shadow-md"
                  >
                    Floor Plan
                  </TabsTrigger>
                </TabsList>
              </div>
              <TabsContent value="unit-plan">
                <ConfigurationCard data={project?.project} />
              </TabsContent>
              <TabsContent value="floor-plan">
                <ConfigurationCard data={project?.project} isFloorPlan />
              </TabsContent>
            </Tabs>
          </Section>

          {/* Amenities */}
          {/* <Section className="bg-[#FAF6F1] py-5 lg:bg-transparent">
            <SectionTitle
              title="Project Amenities"
              className="my-10 text-center text-3xl uppercase md:text-left md:text-4xl xl:text-4xl"
            />
            <div className="grid grid-cols-2 gap-4 lg:grid-cols-5 lg:gap-8">
              {project &&
                project["project"]["amenities"].length > 0 &&
                project["project"]["amenities"].map(
                  (item: any, index: number) => {
                    const icon = `https://api.rezide.in/v1/admin/repository/amenities/icon/${item}.svg`;
                    return (
                      <AmenityCard
                        key={index}
                        image={icon ? icon : "/assets/icons/1.svg"}
                        title={item}
                      />
                    );
                  }
                )}
            </div>
          </Section> */}

          <Section className="py-5 lg:bg-transparent">
            <SectionTitle
              title="Project Amenities"
              className="mb-2 text-xl uppercase md:text-left md:text-4xl lg:my-10 xl:text-4xl"
            />
            <div className="grid grid-cols-3 gap-4 lg:grid-cols-6 lg:gap-8">
              {displayedAmenities.map((item: any, index: number) => {
                const icon = `https://api.rezide.in/v1/admin/repository/amenities/icon/${item}.svg`;
                return (
                  <AmenityCard
                    key={index}
                    image={icon || "/assets/icons/1.svg"}
                    title={item}
                  />
                );
              })}
              {hasMore && (
                <div
                  onClick={() => setShowAll(!showAll)}
                  className="flex cursor-pointer flex-col items-center justify-center rounded-lg border border-gray-300 bg-blue-50 text-blue-600 transition-colors"
                >
                  <p className="text-sm font-medium">
                    {showAll
                      ? "Show Less"
                      : `${amenities.length - visibleCount} More`}
                  </p>
                  <div className="flex items-center gap-1 text-sm font-medium">
                    {/* VIEW{" "} */}
                    {showAll ? (
                      <>
                      
                      <ChevronUp size={16} />
                      </>
                    ) : (
                      <div className="flex items-center gap-1">
                      View
                      <ChevronDown size={16} />
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </Section>

          {/* Connectivity */}
          <Section className="py-10">
            <SectionTitle
              title={
                <>
                  <span className="block lg:hidden">Landmarks</span>
                  <span className="hidden lg:block">
                    Connectivity & Landmarks
                  </span>
                </>
              }
              className="mb-2 text-xl uppercase md:text-left md:text-4xl lg:my-10 xl:text-4xl"
            />
            <LocalityCardProjectDetails
              data={project?.project?.locality_and_address}
              projectId={projectID}
            />
          </Section>

          {/* Rera Details */}
          {(() => {
            const reraList =
              project.project?.general_information?.reraIDs || [];

            // Filter only valid RERA IDs
            const validReras = reraList.filter(
              (rera: any) =>
                rera.rera_id &&
                rera.rera_id.trim() !== "" &&
                rera.rera_id.trim().toLowerCase() !== "n/a"
            );

            return validReras.length > 0 ? (
              <Section>
                <SectionTitle
                  title={
                    <>
                      <span className="block lg:hidden">RERA Details</span>
                      <span className="hidden lg:block">
                        Project RERA Details
                      </span>
                    </>
                  }
                  className="mb-2 text-xl uppercase md:text-left md:text-4xl lg:my-10 xl:text-4xl"
                />
                <div>
                  {validReras.map((rera: any, idx: number) => (
                    <div key={idx} className="mb-2">
                      <ProjectReraCard
                        link={rera.rera_link || ""}
                        qrSrc={rera.rera_image || ""}
                        reraId={rera.rera_id.trim()}
                        title={
                          project.project.general_information.project_name || ""
                        }
                        onViewDetails={() =>
                          console.log("Viewing details for", rera.rera_id)
                        }
                      />
                    </div>
                  ))}
                </div>
              </Section>
            ) : null;
          })()}

          {/* Listings */}
          {availableSale && availableRent && availableSale.length !== 0 && availableRent.length !== 0 && (
            <>
            
          <Section className="py-10">
            <SectionTitle
              title="Available Apartments"
              className="mb-5 text-left text-xl lg:text-2xl uppercase lg:hidden"
            />
            <Tabs defaultValue="available-sale">
              {/* <ScrollArea className="w-[300px] lg:w-full"> */}
              <div className="grid lg:flex lg:justify-between">
                <SectionTitle
                  title={`Available Apartments In ${project.project?.general_information.project_name}`}
                  className="hidden text-4xl uppercase lg:flex xl:text-4xl"
                />
                <TabsList className="grid h-10 grid-cols-2 gap-1 rounded-xl border border-black bg-transparent">
                  <TabsTrigger
                    value="available-sale"
                    className="text-sm hover:rounded-lg hover:bg-[#eee] hover:text-[#000] hover:shadow-md data-[state=active]:rounded-lg data-[state=active]:bg-black data-[state=active]:text-white data-[state=active]:shadow-md"
                  >
                    Sale
                  </TabsTrigger>
                  <TabsTrigger
                    value="available-rental"
                    className="text-sm hover:rounded-lg hover:bg-[#eee] hover:text-[#000] hover:shadow-md data-[state=active]:rounded-lg data-[state=active]:bg-black data-[state=active]:text-white data-[state=active]:shadow-md"
                  >
                    Rent
                  </TabsTrigger>
                </TabsList>
              </div>
              {/* <ScrollBar orientation="horizontal" />
              </ScrollArea> */}
              <TabsContent value="available-sale">
                {availableSale && availableSale.length === 0 && (
                  <div>
                    <p className="text-center text-sm text-[#242424]">
                      No available sale data
                    </p>
                  </div>
                )}
                {availableSale && availableSale.length > 0 && (
                  <CarouselListing
                    data={new Object({ data: availableSale })}
                    isLoading={isLoading}
                    show={false}
                  />
                )}
              </TabsContent>
              <TabsContent value="available-rental">
                {availableRent && availableRent.length === 0 && (
                  <div>
                    <p className="text-center text-sm text-[#242424]">
                      No available rental data
                    </p>
                  </div>
                )}
                {availableRent && availableRent.length > 0 && (
                  <CarouselListing
                    data={new Object({ data: availableRent })}
                    isLoading={isLoading}
                    show={false}
                  />
                )}
                {/* <ScrollArea className="w-[300px] lg:w-full"> */}
                {/* <Table className="m-auto mt-5 w-full border-collapse overflow-x-auto border border-[#F3F0F0] md:w-full">
                  <TableHeader>
                    <TableRow className="border">
                      <TableHead className="border bg-[#FAFAF9] p-4 text-center">
                        <div className=" w-40 lg:w-auto">Unit</div>
                      </TableHead>
                      <TableHead className="border bg-[#FAFAF9] p-4 text-center">
                        <div className=" w-40 lg:w-auto">Sqft.</div>
                      </TableHead>
                      <TableHead className="border bg-[#FAFAF9] p-4 text-center">
                        <div className=" w-40 lg:w-auto">Furnishing</div>
                      </TableHead>
                      <TableHead className="border bg-[#FAFAF9] p-4 text-center">
                        <div className=" w-40 lg:w-auto">Monthly Rent</div>
                      </TableHead>
                      <TableHead className="border bg-[#FAFAF9] p-4 text-center">
                        <div className=" w-40 lg:w-auto">Rate/sqft.</div>
                      </TableHead>
                      <TableHead className="border bg-[#FAFAF9] p-4 text-center">
                        <div className=" w-40 lg:w-auto">Beds</div>
                      </TableHead>
                      <TableHead className="border bg-[#FAFAF9] p-4 text-center">
                        <div className=" w-40 lg:w-auto">Baths</div>
                      </TableHead>
                      <TableHead className="border bg-[#FAFAF9] p-4 text-center">
                        <div className=" w-40 lg:w-auto">Lisitng Broker</div>
                      </TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody> */}
                {/* No data */}
                {/* {availableRent &&
                      availableRent.length === 0 &&
                      (
                        <TableRow>
                          <TableCell className="border p-4" colSpan={12}>
                            <p className="text-center text-sm text-[#242424]">
                              No available rental data
                            </p>
                          </TableCell>
                        </TableRow>
                      )
                    } */}

                {/* Data */}
                {/* {availableRent &&
                      availableRent.length > 0 &&
                      availableRent.map((item: any, index: number) => {
                        const broker = rentBroker.find(
                          (broker: any) =>
                            broker?.data?.agent?._id ===
                            item?.broker_and_agent?.broker_id
                        );

                        return (
                          item.commercial_details.property_purpose === "rent" &&
                          item.commercial_details.availablility_status !==
                          "null" &&
                          item.commercial_details.availablility_status !==
                          null &&
                          item.commercial_details.availablility_status.name ===
                          "Available" && (
                            <TableRow key={index}>
                              <TableCell className="border p-4">
                                <Link
                                  href={`/listing/${item._id}`}
                                  className="text-sm text-blue-400"
                                  target="_blank"
                                >
                                  {item.listing_details.listing_name
                                    ? item.listing_details.listing_name
                                    : null}
                                </Link>
                              </TableCell>
                              <TableCell className="border p-4">
                                <p className="text-center text-sm text-[#242424]">
                                  {item.listing_details.area
                                    ? item.listing_details.area
                                    : null}
                                </p>
                              </TableCell>
                              <TableCell className="border p-4">
                                <p className="text-right text-sm text-[#242424]">
                                  {item.commercial_details.furnishing.name
                                    ? item.commercial_details.furnishing.name
                                    : null}
                                </p>
                              </TableCell>

                              <TableCell className="border p-4">
                                <p className="text-right text-sm text-[#242424]">
                                  ₹
                                  {item.commercial_details.monthly_rent
                                    ? item.commercial_details.monthly_rent.toLocaleString(
                                      "en-IN"
                                    )
                                    : null}
                                </p>
                              </TableCell>
                              <TableCell className="border p-4">
                                <p className="text-right text-sm text-[#242424]">
                                  ₹{" "}
                                  {item.commercial_details.avg_rate_per_sqft
                                    ? item.commercial_details.avg_rate_per_sqft.toLocaleString(
                                      "en-IN"
                                    )
                                    : null}
                                </p>
                              </TableCell>
                              <TableCell className="border p-4">
                                <p className="text-center text-sm text-[#242424]">
                                  3
                                </p>
                              </TableCell>
                              <TableCell className="border p-4">
                                <p className="text-center text-sm text-[#242424]">
                                  {" "}
                                  {item.listing_details.no_of_bathrooms
                                    ? item.listing_details.no_of_bathrooms
                                    : null}
                                </p>
                              </TableCell>
                              <TableCell className="border p-4 text-center">
                                {broker ? (
                                  <AgentModal
                                    brokers={item?.broker_and_agent?.broker_id}
                                  >
                                    <Button
                                      variant={"ghost"}
                                      className="cursor-pointer text-sm text-blue-400 hover:bg-transparent"
                                    >
                                      {(broker as any).data.agent.fname +
                                        " " +
                                        (broker as any).data.agent.lname}
                                    </Button>
                                  </AgentModal>
                                ) : (
                                  <Skeleton className="h-5 w-full" />
                                )}
                              </TableCell>
                            </TableRow>
                          )
                        );
                      })} */}
                {/* </TableBody>
                </Table> */}
                {/* <ScrollBar orientation="horizontal" />
                </ScrollArea> */}
              </TabsContent>
            </Tabs>
          </Section>
            </>
          )}

          {/* Transactions */}
          <Section className="py-10">
            <SectionTitle
              title={`Recent Transaction`}
              className="mb-5 text-left text-xl lg:text-2xl uppercase lg:hidden"
            />
            <Tabs defaultValue="available-sale">
              {/* <ScrollArea className="w-[300px] lg:w-full"> */}
              <div className="grid lg:flex lg:justify-between">
                <SectionTitle
                  title={`Recent Transaction In ${project.project?.general_information.project_name}`}
                  className="hidden text-4xl uppercase lg:flex xl:text-4xl"
                />
                <TabsList className="grid h-10 grid-cols-2 gap-1 rounded-xl border border-black bg-transparent px-1">
                  <TabsTrigger
                    value="available-sale"
                    className="text-sm hover:rounded-lg hover:bg-[#eee] hover:text-[#000] hover:shadow-md data-[state=active]:rounded-lg data-[state=active]:bg-black data-[state=active]:text-white data-[state=active]:shadow-md"
                  >
                    Sale
                  </TabsTrigger>
                  <TabsTrigger
                    value="available-rental"
                    className="text-sm hover:rounded-lg hover:bg-[#eee] hover:text-[#000] hover:shadow-md data-[state=active]:rounded-lg data-[state=active]:bg-black data-[state=active]:text-white data-[state=active]:shadow-md"
                  >
                    Rent
                  </TabsTrigger>
                </TabsList>
              </div>
              {/* <ScrollBar orientation="horizontal" />
              </ScrollArea> */}
              <TabsContent value="available-sale">
                <div className="mt-5">
                  <SaleTransaction data={projectID} />
                </div>
              </TabsContent>
              <TabsContent value="available-rental">
                <div className="mt-5">
                  <RentTransaction data={projectID} />
                </div>
              </TabsContent>
            </Tabs>
            {userInfo?.data && (
              <div className="mt-4 grid w-full items-center justify-between lg:flex">
                <p className="text-xs">
                  <b>Disclaimer </b>* - The Transaction Data has been sourced
                  from IndexTap and is available for informational purposes
                  only. No representation or warranty is expressly or impliedly
                  given as to its accuracy. You are advised to visit the
                  relevant IGR Maharashtra website to know more.
                </p>
                <div className="flex justify-center">
                  <Image
                    src={"/assets/image/indextap_color.png"}
                    alt=""
                    width={300}
                    height={300}
                    priority
                    className="h-[50px] w-[100px] object-contain lg:h-[70px] lg:w-[200px]"
                  />
                </div>
              </div>
            )}
          </Section>

          {/* About Developer */}
          <Section className="py-10">
            <SectionTitle
              title="About developer"
              className="mb-2 text-xl uppercase md:text-left md:text-4xl lg:my-10 xl:text-4xl"
            />
            <DeveloperCard
              data={{
                id: project?.project?.general_information?.developer_id?._id,
                name: project?.project?.general_information?.developer_id
                  ?.general_information?.developer_name,
                description:
                  project?.project?.general_information?.developer_id
                    ?.general_information?.description,
                established:
                  project?.project?.general_information?.developer_id
                    ?.general_information?.estd_year,
                logo:
                  project?.project?.general_information?.developer_id?.media?.images.find(
                    (image: any) =>
                      image?.label === "Developer Logo" ? image?.url : null
                  ) || project?.project?.general_information?.logo,
                address:
                  project?.project?.general_information?.developer_id
                    ?.contact_details?.address[0],
                cities:
                  project?.project?.general_information?.developer_id?.contact_details?.address?.map(
                    (item: Address) => item?.city?.label
                  ) || "N/A",
              }}
            />
          </Section>

          {/* Similar Projects */}
          {filterSimilarProjects && filterSimilarProjects.length > 0 && (
            <Section className="py-10">
              <SectionTitle
                title="Similar Projects"
                className="mb-5 text-xl uppercase md:text-left md:text-4xl xl:text-4xl"
              />
              <CarouselSimilarProject
                data={filterSimilarProjects}
                availables={availables}
              />
            </Section>
          )}

          {/* Nearby Projects */}
          {filterNearByProjects && filterNearByProjects.length > 0 && (
            <Section className="py-10">
              <SectionTitle
                title="Nearby Projects"
                className="mb-2 text-xl uppercase md:text-left md:text-4xl lg:my-10 xl:text-4xl"
              />
              <CarouselNearProject
                data={filterNearByProjects}
                projectID={projectID}
              />
            </Section>
          )}

          {userInfo ? (
            <Section className="py-5">
              <SectionTitle
                title="Compare Project"
                className="mb-2 text-xl uppercase md:text-left md:text-4xl lg:my-10 xl:text-4xl"
              />
              <ProjectCompare />
            </Section>
          ) : (
            ``
          )}
        </>
      )}
    </div>
  );
};

export default Project;
