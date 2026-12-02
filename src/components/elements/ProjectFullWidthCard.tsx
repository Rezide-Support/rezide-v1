import React, { useState, useEffect } from "react";
import { useRouter, usePathname, useSearchParams } from "next/navigation";
import { Card, CardContent, CardFooter } from "../ui/card";
import { Button } from "../ui/button";
import Link from "next/link";
import { Icon } from "./Icon";
import CarouselCommon from "../carousels/CarouselCommon";
import { useAppDispatch, useAppSelector } from "@/lib/hooks";
import {
  useAddShortlistMutation,
  useGetShortlistedQuery,
} from "@/lib/slice/api/listingApiSlice";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { addToCompare } from "@/lib/slice/compareSlice";
import { useGetProjectQuery } from "@/lib/slice/api/projectApiSlice";
import { Skeleton } from "../ui/skeleton";
import Image from "next/image";
import { useDialog } from "../providers/DialogProvider";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../ui/table";
import {
  currencyFormat,
  currencyFormatWithCommas,
} from "@/utils/currencyFormat";
import { ShareProjectModal } from "../modal/ShareProjectModal";
import dayjs from "dayjs";
import { photoBaseURL } from "@/utils/urls";
import { isYouTubeURL } from "@/utils/helpers";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "../ui/tooltip";
import { ProjectContactCard } from "./ProjectContactCard";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";
import { useIsMobile } from "@/hooks/use-mobile";
import { DrawerMenu } from "./DrawerMenu";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { SignInMobile } from "@/features/authentication/SignInMobile";
import { useQueryState } from "nuqs";
import { setPendingDownload } from "@/lib/slice/authSlice";
import { PlayCircle } from "lucide-react";
import { TbView360Number } from "react-icons/tb";
import { Separator } from "../ui/separator";

export interface ProjectImage {
  _id: string;
  url: string;
  label: string;
}

export interface ProjectData {
  _id: string;
  project_name: string;
  locality: string;
  sub_region: string;
  sale_range: string;
  rent_range: string;
  acres: string;
  tower_count: number;
  no_of_units: string;
  bhk: string;
  area: string;
  status: string;
  possession: string;
  rera_id: string;
  logo: string;
  developer_id: string;
  developer_name: string;
  amenities: string;
  images: Array<ProjectImage>;
  rspf_range: string;
  amenities_image: Array<ProjectImage>;
}

const resolveDeveloperId = (developer: any): string => {
  if (!developer) {
    return "";
  }

  if (typeof developer === "string") {
    return developer;
  }

  return (
    developer?._id ||
    developer?.id ||
    developer?.value ||
    developer?.developer_id ||
    developer?.general_information?._id ||
    ""
  );
};

interface ProjectCardProps {
  show?: boolean;
  className?: string;
  projectData?: ProjectData;
  projectID?: string;
  isFetching?: boolean;
  isCard?: boolean;
}

export type PriceRange = {
  name: string;
  rpsf_search: number;
  rentalYield: string;
  maxArea_search: number;
  minArea_search: number;
  saleMin_search: number;
  saleMax_search: number;
  rentalMin_search: number;
  rentalMax_search: number;
  rpsfMin_search?: number;
  rpsfMax_search?: number;
};

export const ProjectFullWidthCard = ({
  show,
  className,
  projectData,
  projectID,
  isFetching,
  isCard,
}: ProjectCardProps) => {
  const { push } = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const dispatch = useAppDispatch();
  const showDialog = useDialog();
  const [addingToCompare, setAddingToCompare] = useState<boolean>(false);
  const [downloading, setDownloading] = useState<boolean>(false);
  const [configOpen, setConfigOpen] = useState<boolean>(false);
  const [modalOpen, setModalOpen] = useQueryState("modal");

  const { userInfo } = useAppSelector((state) => state.auth);
  const { projects } = useAppSelector((state) => state.compare);
  const { isAuthenticated } = useAppSelector((state) => state.auth);

  

  const { data: getProject, isLoading: isProjectLoading } = useGetProjectQuery({
    id: projectData?._id || projectID,
    responseType: isCard ? "card" : undefined,
  });

  // console.log('projectData',projectData)

  const isMobile = useIsMobile();

  // const project = getProject ? getProject?.project ? getProject?.project : getProject?.projectCard : [];
  // // console.log(project)
  // // console.log('sale', project?.sale_range)

  // // Brochure
  // let pdfDocument: any = {};
  // project?.media?.documents.map((item: any, index: number) => {
  //   if (item.label === "Project Brochure") {
  //     pdfDocument = item;
  //   }
  // });

  // // Share Url
  // const fullUrl = typeof window !== "undefined" ? window.location.href : "";

  // // Project ID
  // const projectId: string = projectData?._id || project?._id || "";
  // const projectName: string = projectData?.project_name || project?.project_name || "";
  // const locality: string = projectData?.locality || project?.locality || "";
  // const subRegion: string = projectData?.sub_region || project?.sub_region || "";
  // const localitySubRegion: string =
  //   locality + (locality ? ", " : "") + (subRegion || "");

  // // Price Range
  // const priceRanges = project?.price_range || [];
  // const saleRange = projectData?.sale_range || project?.sale_range || "";
  // const rentRange = projectData?.rent_range || project?.rent_range || "";

  // // Area
  // const bhk: string = projectData?.bhk || project?.bhk || "-";
  // const areaRange: string = projectData?.area || project?.area || "";
  // const acres: string = projectData?.acres || project?.acres || "";
  // const towersCount: string = `${projectData?.tower_count || project?.tower_count || ""} ${Number(projectData?.tower_count || project?.tower_count || 0) > 1 ? "Towers" : "Tower"}`;

  // // Completion Status
  // const status = projectData?.status || project?.status || "";
  // const isReadyToMove = dayjs(projectData?.possession || project?.possession).isBefore(dayjs());
  // const completionDate = dayjs(projectData?.possession || project?.possession).format("MMMM YYYY");
  // const completionDateMobile = dayjs(projectData?.possession || project?.possession).format("MMM 'YY");

  // // Developer Logo & Name
  // const developerLogo: string = `${photoBaseURL}${projectData?.logo || project?.logo || ""}`;
  // const developerName: string = projectData?.developer_name || project?.developer_name || "";
  // const developer = projectData?.developer_id || project?.developer_id || "";
  // const developerEmail = developer
  //   ? developer?.contact_details?.contact[0]?.email_id
  //   : "";
  // const developerContact = developer
  //   ? developer?.contact_details?.contact[0]?.contact_number
  //   : "";
  // const developerId = developer ? developer?._id : "";

  // // Total Units
  // const units: string = getProject?.towers?.no_of_units
  //   ? getProject?.towers?.no_of_units + " Units"
  //   : "";

  //   console.log('units', getProject);

  // // Images
  // const images: Array<ProjectImage> = projectData?.images || project?.images || [];

  // // VR Tour
  // const vrTour = project?.general_information?.vr_tour_link || "";
  // const amenityImages = projectData?.amenities_image || [];

  // // Video
  // const videos =
  //   project && project?.media?.videos && project?.media?.videos.length > 0
  //     ? project?.media?.videos
  //     : [];
  // const youtubeVideoId =
  //   videos && videos.length > 0 && isYouTubeURL(videos[0]?.url);
  // const videoThumbnail =
  //   videos && videos.length > 0 && youtubeVideoId && `/assets/image/video.png`;
  // // `https://img.youtube.com/vi/${youtubeVideoId}/default.jpg`;

  // // Amenities
  // const amenities = projectData?.amenities || project?.amenities ||"";

  // // RERA Id
  // const reraIds: string = projectData?.rera_id || "";

  const project = getProject ? getProject?.project : [];
  // Project ID
  const projectId: string = projectData?._id || project?._id || "";
  const projectDetailPath = projectId ? `/project/${projectId}` : "";
  // Share Url should always point to the project detail page
  const fullUrl =
    typeof window !== "undefined"
      ? projectDetailPath
        ? `${window.location.origin}${projectDetailPath}`
        : window.location.href
      : "";
  const projectName: string =
    projectData?.project_name ||
    project?.general_information?.project_name ||
    "";
  const brochureFileNameBase =
    projectName && projectName.trim().length > 0
      ? projectName.trim().replace(/\s+/g, "-")
      : "Project";
  const brochureFileName = `${brochureFileNameBase}_Project_Brochure.pdf`;
  const brochureDocument =
    project?.media?.documents?.find(
      (item: any) => item.label === "Project Brochure"
    ) || null;
  const brochureFileId =
    project?.general_information?.projectBrochure_fileID ||
    brochureDocument?.url;
  const pdfDocument = brochureFileId
    ? {
        url: brochureFileId,
        file_name: brochureFileName,
      }
    : null;
  const locality: string =
    projectData?.locality ||
    project?.locality_and_address?.address?.locality ||
    "";
  const subRegion: string =
    projectData?.sub_region ||
    project?.locality_and_address?.address?.sub_region ||
    "";
  const localitySubRegion: string =
    locality + (locality ? ", " : "") + (subRegion || "");

  // Price Range
  const priceRanges = project?.price_range || [];
  const saleRange: string = projectData?.sale_range || "";
  const rentRange = projectData?.rent_range || project?.rent_range || "";
  const sanitizeCurrencyLabel = (value: string) =>
    value
      ? value
          .replace(/₹/gi, "")
          .replace(/rs\.?/gi, "")
          .replace(/\s+/g, " ")
          .trim()
      : "";
  const deriveBudgetsFromSaleRangeString = (range: string) => {
    if (!range) {
      return { min: "", max: "" };
    }
    const [minRaw, maxRaw] = range.split("-").map((part) => sanitizeCurrencyLabel(part));
    return {
      min: minRaw || "",
      max: maxRaw || minRaw || "",
    };
  };
  const saleRangeFallback = deriveBudgetsFromSaleRangeString(saleRange);
  const saleMinValues = priceRanges
    .map((item: any) => Number(item?.saleMin_search))
    .filter((value: number) => Number.isFinite(value) && value > 0);
  const saleMaxValues = priceRanges
    .map((item: any) => Number(item?.saleMax_search))
    .filter((value: number) => Number.isFinite(value) && value > 0);
  const projectBudgetMin =
    saleMinValues.length > 0
      ? currencyFormatWithCommas(Math.min(...saleMinValues))
      : saleRangeFallback.min;
  const projectBudgetMax =
    saleMaxValues.length > 0
      ? currencyFormatWithCommas(Math.max(...saleMaxValues))
      : saleRangeFallback.max;

  // Area
  const bhk: string = projectData?.bhk || project?.configuration?.bhk || "-";
  const areaRange: string = projectData?.area || project?.configuration?.area || "";
  const acres: string =
    projectData?.acres || project?.configuration?.acres || "";
  const towersCount: string = projectData?.tower_count
    ? projectData.tower_count +
      (projectData.tower_count > 0 ? " Towers" : " Tower")
    : "";

      const hasAreaRange = !!areaRange && areaRange.trim() !== "";
      const hasSaleRange = !!saleRange && saleRange.trim() !== "";
      const hasRentRange = !!rentRange && rentRange.trim() !== "";

      const hasAnyData =
      hasAreaRange ||
      hasSaleRange ||
      hasRentRange ||
      (priceRanges && priceRanges.length > 0);


  // Completion Status
  const status = projectData?.status || project?.status || "";
  const isReadyToMove = dayjs(
    projectData?.possession ||
      project?.general_information?.possession_data?.possession_date
  ).isBefore(dayjs());
  const completionDate = dayjs(
    projectData?.possession ||
      project?.general_information?.possession_data?.possession_date
  ).format("MMM YYYY");
  const completionDateMobile = dayjs(
    projectData?.possession ||
      project?.general_information?.possession_data?.possession_date
  ).format("MMM 'YY");

  // Developer Logo & Name
  const developerLogo: string = `${photoBaseURL}${projectData?.logo || project?.general_information?.logo || ""}`;
  const developerName: string =
    projectData?.developer_name || project?.developer_name || "";
  const developer = projectData?.developer_id || project?.developer_id || "";
  const developerEmail =
    typeof developer === "object"
      ? developer?.contact_details?.contact?.[0]?.email_id
      : "";
  const developerContact =
    typeof developer === "object"
      ? developer?.contact_details?.contact?.[0]?.contact_number
      : "";
  const developerId = resolveDeveloperId(developer);
  const projectCityLabel =
    project?.locality_and_address?.address?.city?.label ||
    project?.locality_and_address?.address?.city ||
    project?.locality_and_address?.address?.region?.label ||
    subRegion ||
    locality ||
    "";

  // Total Units
  const units: string = projectData?.no_of_units
    ? projectData?.no_of_units + " Units"
    : "";

  // Images
  const images: Array<ProjectImage> = projectData?.images || [];

  // VR Tour
  const vrTour = project?.general_information?.vr_tour_link || "";
  const amenityImages = projectData?.amenities_image || [];

  // Video
  const videos =
    project && project?.media?.videos && project?.media?.videos.length > 0
      ? project?.media?.videos
      : [];
  const youtubeVideoId =
    videos && videos.length > 0 && isYouTubeURL(videos[0]?.url);
  const videoThumbnail =
    videos && videos.length > 0 && youtubeVideoId && `/assets/image/video.png`;
  // `https://img.youtube.com/vi/${youtubeVideoId}/default.jpg`;

  // Amenities
  const amenities = projectData?.amenities || "";
  // console.log('amenities',amenities);

  // RERA Id
  const reraIds: string = projectData?.rera_id || "";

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
      return item?.listing_id === projectId;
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
      const storedUserInfo = JSON.parse(
        localStorage.getItem("userInfo") as any
      );

      // await new Promise((resolve) => setTimeout(resolve, 2000));

      // if (userInfo?.data) {
      const args = new URLSearchParams();
      args.set("listing_id", projectId);
      args.set("action", isShortlisted ? "remove" : "add");
      args.set(
        "type",
        pathname.includes("buildings")
          ? "project"
          : pathname.includes("sale")
            ? "sale"
            : "rent"
      );
      const url = `${storedUserInfo?.data?.id}?${args.toString()}`;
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

  const handleShortlistBtn = () => {
    if (isAuthenticated) {
      handleShortlist(!shortlist);
    } else {
      dispatch(setPendingDownload(() => handleShortlist(!shortlist)));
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
          (project: Record<string, any>) => project._id === projectId
        );
      if (!compare) {
        if (projects && projects?.length >= 3) {
          toast.error("You can only compare 3 projects at a time");
          return;
        }
      }
      // setTimeout(()=>{
      console.log("Adding to compare");
      dispatch(addToCompare({ project: project }));
      // },1500)
      const checkCompare = projects?.some(
        (list: any) => list._id === projectId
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

  // Brochure Download
  const handleBrochureDownload = async () => {
    if (!pdfDocument || !pdfDocument.url) {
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

  const handleBrochureDownloadWithAuth = () => {
    if (isAuthenticated) {
      handleBrochureDownload();
    } else {
      dispatch(setPendingDownload(handleBrochureDownload));
      setModalOpen("signIn");
    }
  };

  // useEffect(() => {
  //   if (userInfo && downloading) {
  //     handleBrochureDownload();
  //   }
  // }, [userInfo]);

  // Show Video Dialog
  const handleVideoDialog = async (isVideo: boolean) => {
    const isYouTubeVideo =
      videos && videos.length > 0 && isYouTubeURL(videos[0]?.url);
    await showDialog({
      title: isVideo ? "Video" : "VR Tour",
      content: (
        <>
          {videos && videos.length > 0 && isYouTubeVideo ? (
            <iframe
              className="rounded-2xl"
              src={`https://www.youtube.com/embed/${isYouTubeVideo}`}
              name="Project Video"
              width="100%"
              height="580px"
              allow="fullscreen; accelerometer; gyroscope; magnetometer; vr"
            ></iframe>
          ) : (
            <video
              controls
              src={`https://cdn.rezide.in/images/${videos[0]?.url}.mp4`}
              width="100%"
              height="580px"
            ></video>
          )}
        </>
      ),
      dialogStyles: "max-w-[700px] lg:rounded-3xl md:rounded-2xl",
    });
  };

  // Show VR Tour Dialog
  const handleVRTourDialog = async () => {
    await showDialog({
      title: "VR Tour",
      content: (
        <iframe
          className="rounded-2xl"
          src={vrTour}
          name="Project VR Tour"
          width="100%"
          height="580px"
          allow="fullscreen; accelerometer; gyroscope; magnetometer; vr"
        ></iframe>
      ),
      dialogStyles: "max-w-[700px] lg:rounded-3xl md:rounded-2xl",
    });
  };

  type StatusBadgeProps = {
    status: string;
  };

  type StatusDateBadgeProps = {
    statusdate: string;
  };

  const statusColorMap: Record<string, string> = {
    "Ready to Move": "from-[#2ECC71] to-[#17A855]",
    "Under Construction": "from-[#5D6D7E] to-[#3E5063]",
    "Upcoming Project": "from-[#8E44AD] to-[#672980]",
    "Pre Launch": "from-[#F39C12] to-[#C67E0B]",
  };

  const StatusBadge = ({ status }: StatusBadgeProps) => (
    <span
      className={`inline-block rounded-lg bg-gradient-to-r px-4 py-1 text-sm font-medium text-white shadow-sm ${
        statusColorMap[status] || "from-[#2ECC71] to-[#17A855]"
      }`}
    >
      {status}
    </span>
  );

  const StatusDateBadge = ({ statusdate }: StatusDateBadgeProps) => (
    <span
      className={`inline-block rounded-lg bg-gradient-to-r px-4 py-1 text-sm font-medium text-white shadow-sm ${
        statusColorMap[statusdate] || "from-[#2ECC71] to-[#17A855]"
      }`}
    >
      {statusdate}
    </span>
  );

  const priceRangeContent = (activeTab?: string) => {
    return (
      <Tabs
        defaultValue={activeTab || "sale"}
        className="relative top-2 w-full"
      >
        <TabsList className="grid h-12 w-full grid-cols-2 rounded-full border bg-white shadow-md">
          <TabsTrigger
            value="sale"
            className="h-9 rounded-full hover:shadow-xl data-[state=active]:bg-black data-[state=active]:text-white"
          >
            Sale Range
          </TabsTrigger>
          <TabsTrigger
            value="rental"
            // onClick={() => setActiveTab("rental")}
            className="h-9 rounded-full data-[state=active]:bg-black data-[state=active]:text-white"
          >
            Rent Range
          </TabsTrigger>
        </TabsList>

        <TabsContent value="rental">
          <Table className="m-auto mt-2 w-full border-collapse overflow-x-auto border border-[#F3F0F0] p-2 md:w-full">
            <TableHeader>
              <TableRow className="bg-[#FAFAF9] text-xs lg:text-sm">
                <TableHead className="text-center text-xs font-semibold text-[#242424] lg:text-sm">
                  <div className="flex items-center justify-center">
                    Configuration
                  </div>
                </TableHead>
                <TableHead className="text-xs font-semibold text-[#242424] lg:text-sm">
                  <div className="flex items-center justify-center">
                    Rent Range
                  </div>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {priceRanges &&
                priceRanges.length > 0 &&
                priceRanges.map((item: PriceRange, index: number) => {
                  const minArea = item?.minArea_search
                    ? item?.minArea_search
                    : "-";
                  const maxArea = item?.maxArea_search
                    ? item?.maxArea_search
                    : "-";
                  const rentalMin = item?.rentalMin_search
                    ? currencyFormatWithCommas(Number(item?.rentalMin_search))
                    : "";
                  const rentalMax = item?.rentalMax_search
                    ? currencyFormatWithCommas(Number(item?.rentalMax_search))
                    : "";

                  // const avgRent = (Number(item?.rentalMin_search) + Number(item?.rentalMax_search)) / 2;
                  return (
                    <TableRow className="bg-white" key={index}>
                      <TableCell className="flex flex-col items-center text-xs lg:text-sm">
                        <span className="text-xs font-semibold">
                          {item.name}
                        </span>
                        <span className="text-xs text-muted-foreground">
                          {minArea && maxArea
                            ? `${minArea} - ${maxArea}sq.ft`
                            : "-"}
                        </span>
                        {/* <br /> */}
                       
                      </TableCell>
                      <TableCell className="text-center text-xs lg:text-sm">
                        <span>
                          {rentalMin && rentalMax
                            ? `Rs ${rentalMin} - ${rentalMax}`
                            : "-"}
                        </span>
                        <br/>
                         <span className="text-xs text-muted-foreground">
                          Yield - {item?.rentalYield
                            ? `${item?.rentalYield}%`
                            : "-"}
                        </span>
                        {/* <span className="text-xs text-muted-foreground ">
                        Avg.:
                        {avgRent
                              ? `₹${avgRent}`
                              : "-"}
                        </span> */}
                      </TableCell>
                    </TableRow>
                  );
                })}
              {priceRanges && priceRanges.length === 0 && (
                <TableRow className="bg-white">
                  <TableCell
                    className="text-center text-xs lg:text-sm"
                    colSpan={2}
                  >
                    No rental data available
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TabsContent>

        <TabsContent value="sale">
          <Table className="m-auto mt-2 w-full border-collapse overflow-x-auto border border-[#F3F0F0] md:w-full">
            <TableHeader>
              <TableRow className="bg-[#FAFAF9] text-xs lg:text-sm">
                <TableHead className="text-xs font-semibold text-[#242424] lg:text-sm">
                  <div className="flex items-center justify-center">
                    Configuration
                  </div>
                </TableHead>
                <TableHead className="text-xs font-semibold text-[#242424] lg:text-sm">
                  <div className="flex items-center justify-center">
                    Sale Range
                  </div>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {priceRanges &&
                priceRanges.length > 0 &&
                priceRanges.map((item: PriceRange, index: number) => {
                  const minArea = item?.minArea_search
                    ? item?.minArea_search
                    : "-";
                  const maxArea = item?.maxArea_search
                    ? item?.maxArea_search
                    : "-";
                  const saleMin = item?.saleMin_search
                    ? currencyFormatWithCommas(Number(item?.saleMin_search))
                    : "";
                  const saleMax = item?.saleMax_search
                    ? currencyFormatWithCommas(Number(item?.saleMax_search))
                    : "";

                  // const avgSale =
                  //   (Number(item?.rpsfMin_search) +
                  //     Number(item?.rpsfMax_search)) /
                  //   2;
                  return (
                    <TableRow className="bg-white" key={index}>
                      <TableCell className="flex flex-col items-center text-xs lg:text-sm">
                        <span className="text-xs font-semibold">
                          {item.name}
                        </span>
                        <span className="text-xs text-muted-foreground">
                          {minArea && maxArea
                            ? `${minArea} - ${maxArea}sq.ft`
                            : "-"}
                        </span>
                      </TableCell>
                      <TableCell className="text-center text-xs lg:text-sm">
                        {saleMin && saleMax ? `Rs ${saleMin} - ${saleMax}` : "-"}
                        <br />
                        <span className="text-xs text-muted-foreground">
                          {item?.rpsf_search
                            ? `${currencyFormat(item?.rpsf_search)}/ - psf`
                            : "-"}
                        </span>
                      </TableCell>
                    </TableRow>
                  );
                })}
              {priceRanges && priceRanges.length === 0 && (
                <TableRow className="bg-white">
                  <TableCell
                    className="text-center text-xs lg:text-sm"
                    colSpan={2}
                  >
                    No sale data available
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TabsContent>
      </Tabs>
    );
  };

  const areaRangeContentDesktop = () => {
    const isRentalAvailable = priceRanges.some(
      (priceRange: PriceRange) =>
        priceRange.rentalMin_search && priceRange.rentalMax_search
    );
    return (
      <Table className="m-auto w-full border-collapse overflow-x-auto border border-[#F3F0F0] md:w-full">
        <TableHeader>
          <TableRow className="bg-gray-50 text-xs lg:text-sm">
            <TableHead className="text-xs font-semibold text-[#242424] lg:text-sm">
              <div className="flex">Config.</div>
            </TableHead>
            <TableHead className="text-xs font-semibold text-[#242424] lg:text-sm">
              <div className="flex">Carpet Area</div>
            </TableHead>
            <TableHead className="text-xs font-semibold text-[#242424] lg:text-sm">
              <div className="flex">Sale Range</div>
            </TableHead>
            <TableHead className="text-xs font-semibold text-[#242424] lg:text-sm">
              <div className="flex">Rent Range</div>
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {priceRanges &&
            priceRanges.length > 0 &&
            priceRanges.map((item: PriceRange, index: number) => {
              const minArea = item?.minArea_search
                ? item?.minArea_search
                : "-";
              const maxArea = item?.maxArea_search
                ? item?.maxArea_search
                : "-";
              const rentalMin = item?.rentalMin_search
                ? currencyFormatWithCommas(Number(item?.rentalMin_search))
                : "";
              const rentalMax = item?.rentalMax_search
                ? currencyFormatWithCommas(Number(item?.rentalMax_search))
                : "";
              const saleMin = item?.saleMin_search
                ? currencyFormatWithCommas(Number(item?.saleMin_search))
                : "";
              const saleMax = item?.saleMax_search
                ? currencyFormatWithCommas(Number(item?.saleMax_search))
                : "";

              return (
                <TableRow className="bg-white" key={index}>
                  <TableCell className="text-xs lg:text-sm">
                    {item.name}
                  </TableCell>
                  <TableCell className="text-xs lg:text-sm">
                    {minArea && maxArea ? `${minArea} - ${maxArea}` : "-"}
                  </TableCell>
                  <TableCell className="text-xs lg:text-sm">
                    {saleMin && saleMax ? `₹${saleMin} - ₹${saleMax}` : "-"}
                  </TableCell>
                  <TableCell className="text-xs lg:text-sm">
                    {rentalMin && rentalMax
                      ? `Rs ${rentalMin} - ${rentalMax}`
                      : "-"}
                  </TableCell>
                </TableRow>
              );
            })}
          {priceRanges && priceRanges.length === 0 && (
            <TableRow className="bg-white">
              <TableCell className="text-center text-xs lg:text-sm" colSpan={4}>
                No data available
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    );
  };

  const areaRangeContent = () => {
    return (
      <Table className="m-auto mt-5 w-full border-collapse overflow-x-auto border border-[#F3F0F0] md:w-full">
        <TableHeader>
          <TableRow className="bg-[#FAFAF9] text-xs lg:text-sm">
            <TableHead className="text-xs font-semibold text-[#242424] lg:text-sm">
              <div className="flex">Config.</div>
            </TableHead>
            <TableHead className="text-xs font-semibold text-[#242424] lg:text-sm">
              <div className="flex">Carpet Area</div>
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {priceRanges &&
            priceRanges.length > 0 &&
            priceRanges.map((item: PriceRange, index: number) => {
              const minArea = item?.minArea_search
                ? item?.minArea_search
                : "-";
              const maxArea = item?.maxArea_search
                ? item?.maxArea_search
                : "-";
              return (
                <TableRow className="bg-white" key={index}>
                  <TableCell className="text-xs lg:text-sm">
                    {item.name}
                  </TableCell>
                  <TableCell className="text-xs lg:text-sm">
                    {minArea && maxArea ? `${minArea} - ${maxArea}` : "-"}
                  </TableCell>
                </TableRow>
              );
            })}
          {priceRanges && priceRanges.length === 0 && (
            <TableRow className="bg-white">
              <TableCell className="text-center text-xs lg:text-sm" colSpan={4}>
                No data available
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    );
  };

  const handlePriceRangeDialog = async () => {
    await showDialog({
      title: "Price Range",
      content: priceRangeContent(),
      dialogStyles: "max-w-[700px] lg:rounded-3xl md:rounded-2xl",
      titleStyles: "text-xl font-semibold text-center",
    });
  };

  const handleAreaDialog = async () => {
    await showDialog({
      title: "Area Range",
      content: areaRangeContent(),
      dialogStyles: "max-w-[400px] lg:rounded-3xl md:rounded-2xl",
      titleStyles: "text-xl font-semibold text-center",
    });
  };

  const handleContactDialog = async (projectId: string) => {
    await showDialog({
      title: "",
      content: (
        <ProjectContactCard
          userInfo={userInfo}
          developerName={developerName}
          contact={developerContact}
          email={developerEmail}
          developerId={developerId}
          projectName={projectName}
          projectLocation={projectCityLabel}
          budgetMin={projectBudgetMin}
          budgetMax={projectBudgetMax}
          pageUrl={fullUrl}
        />
      ),
      dialogStyles: "max-w-[1200px] w-full lg:rounded-4xl md:rounded-2xl",
      titleStyles: "text-xl font-semibold text-center",
    });
  };

  const isDesktop = useMediaQuery("(min-width: 992px)");
  // console.log(`${photoBaseURL}${images[0]?.url}`)
  const mobileImage = `${photoBaseURL}${images[0]?.url}`;

  return (
    <>
      {isProjectLoading || isFetching ? (
        <>
          {/* {isMobile ? (
                    <div className="flex flex-col space-y-3 overflow-hidden lg:max-w-screen-sm">
                    <Skeleton className="h-[240px] w-full rounded-xl" />
                    <div className="space-y-2">
                      <Skeleton className="h-4 w-full" />
                      <Skeleton className="h-4 w-full" />
                    </div>
                  </div>
                  ) : (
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
                    
                  )} */}

          <div className="flex flex-col space-y-3 overflow-hidden sm:hidden lg:max-w-screen-sm">
            <Skeleton className="h-[240px] w-full rounded-xl" />
            <div className="space-y-2">
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-full" />
            </div>
          </div>

          <Skeleton className="hidden h-[400px] w-full flex-col gap-4 p-4 sm:flex">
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
      ) : (
        <div className="grid grid-cols-12 grid-rows-1 gap-4">
          {isDesktop ? (
            <TooltipProvider>
              <Card
                className={cn(
                  "col-span-12 overflow-hidden shadow-none",
                  className
                )}
              >
                <CardContent className="px-4 py-4">
                  <div className="relative grid grid-cols-12 gap-6">
                    {/* Left Side Content */}
                    <div className="col-span-3 flex flex-col gap-2">
                      {/* Top Image */}
                      <div
  className={cn(
    "relative overflow-hidden rounded-lg",
    videos?.length > 0 || vrTour ? "h-[200px]" : "h-full"
  )}
>
  {/* ✅ Top-left developer logo */}
  <Link
    href={developerId ? `/developers/${developerId}` : "#"}
    target="_blank"
    className="absolute left-2 top-2 z-20"
  >
    <div className="relative h-6 w-6 overflow-hidden rounded-full border border-gray-200 bg-white sm:h-12 sm:w-12">
      <Image
        src={developerLogo}
        className="object-contain"
        alt={developerName}
        priority
        fill
      />
    </div>
  </Link>

  <CarouselCommon
    data={images}
    linkurl={projectId ? `/project/${projectId}` : "#"}
    imageClassName="object-cover"
    imageContainerClassName="h-[300px]"
  />
</div>

                      {/* Bottom Section */}
                      {(videos?.length > 0 || vrTour) && (
                        <div className="grid grid-cols-2 gap-2">
                          {/* If only video */}
                          {videos?.length > 0 && !vrTour && (
                            <div
                              className="col-span-2 flex cursor-pointer flex-col gap-2"
                              onClick={() => handleVideoDialog(true)}
                            >
                              <div className="relative h-12 flex items-center justify-center bg-gradient-to-r from-gray-500 via-black to-black  overflow-hidden rounded-md">
                                {/* <Image
                                  src={
                                    videoThumbnail ||
                                    `${photoBaseURL}${images[0]?.url}`
                                  }
                                  className="object-cover"
                                  alt="video thumbnail"
                                  priority
                                  fill
                                /> */}
                                <PlayCircle className=" h-10 w-10 text-white" />
                              </div>
                            </div>
                          )}

                          {/* If only VR */}
                          {!videos?.length && vrTour && (
                            <div
                              className="col-span-2 flex cursor-pointer flex-col gap-2"
                              onClick={() => handleVRTourDialog()}
                            >
                              <div className="relative flex items-center justify-center h-12  bg-gradient-to-r from-gray-500 via-black to-black overflow-hidden rounded-md">
                                <TbView360Number className="h-10 w-10 text-white" />
                              </div>
                            </div>
                          )}

                          {/* If both Video + VR */}
                          {videos?.length > 0 && vrTour && (
                            <>
                              {/* Video */}
                              <div
                                className="col-span-1 flex cursor-pointer flex-col gap-2"
                                onClick={() => handleVideoDialog(true)}
                              >
                                <div className="relative h-12 flex items-center justify-center bg-gradient-to-r from-gray-500 via-black to-black overflow-hidden rounded-md">
                                  {/* <Image
                                    src={
                                      videoThumbnail ||
                                      `${photoBaseURL}${images[0]?.url}`
                                    }
                                    className="object-cover"
                                    alt="video thumbnail"
                                    priority
                                    fill
                                  /> */}
                                  <PlayCircle className="h-10 w-10 text-white" />
                                </div>
                              </div>

                              {/* VR */}
                              <div
                                className="col-span-1 flex cursor-pointer flex-col w-full gap-2"
                                onClick={() => handleVRTourDialog()}
                              >
                                <div className="relative flex items-center justify-center h-12 bg-gradient-to-r from-gray-500 via-black to-black overflow-hidden rounded-md">
                                  <TbView360Number className="h-10 w-10 text-white" />
                                </div>
                              </div>
                            </>
                          )}
                        </div>
                      )}
                    </div>

                    {/* Right Side Content */}
                    <div className="col-span-7">
                      <div className="flex items-center justify-between">
                        <div className="mb-2 flex items-center gap-4">
                          {/* <Link
                              href={`${developerId ? "/developers/" + developerId : "#"}`}
                            target="_blank"
                          >
                            <div className="relative h-6 w-6 overflow-hidden rounded-full border border-gray-200 bg-white sm:h-12 sm:w-12">
                              <Image
                                src={developerLogo}
                                className="object-contain"
                                alt={developerName}
                                priority
                                fill
                              />
                            </div>
                          </Link> */}
                          {/* Title */}
                          <div>
                            <h3 className="truncate text-xl font-semibold">
                              <Link
                                href={`${projectId ? "/project/" + projectId : "#"}`}
                                target="_blank"
                              >
                                {projectName}
                              </Link>
                            </h3>
                            <p className="text-sm font-medium text-muted-foreground">
                              {developerName && (
                                <>
                                
                                  <Link
                                    href={
                                      developer
                                        ? "/developers/" + developerId
                                        : "#"
                                    }
                                    className="hover:border-b hover:border-black hover:pb-1"
                                    target="_blank"
                                  >
                                    {developerName}
                                  </Link>
                                  &nbsp;&bull;&nbsp;
                                </>
                              )}
                              {localitySubRegion && (
                                // <Link
                                //   href={
                                //     "/projects/all?searchQuery=" + subRegion
                                //   }
                                //   className="hover:border-b hover:border-black hover:pb-1"
                                //   target="_blank"
                                // >
                                <span>{localitySubRegion}</span>
                                // </Link>
                              )}
                            </p>
                          </div>
                        </div>

                        {/* Actions */}
                        <div className="flex gap-4">
                          {/* Shortlist */}
                          <Button
                            variant={"ghost"}
                            size={"icon"}
                            className={cn("rounded-full bg-gray-50 p-2")}
                            onClick={() => {
                              startTransition(() => handleShortlistBtn());
                            }}
                          >
                            <Icon
                              name="LuHeart"
                              className={cn(
                                "h-6 w-6 stroke-2 text-muted-foreground hover:text-primary",
                                shortlist && "fill-red-500/50",
                                shortlist &&
                                  isShortlisted &&
                                  "fill-red-500 stroke-transparent",
                                !shortlist &&
                                  isShortlisted &&
                                  "fill-gray-600/10"
                              )}
                            />
                          </Button>

                          {/* Compare */}
                          {addingToCompare ? (
                            <Icon
                              name="LuLoaderCircle"
                              className="h-6 w-6 animate-spin"
                            />
                          ) : (
                            <Button
                              variant={"ghost"}
                              size={"icon"}
                              className={cn("rounded-full bg-gray-50 p-2")}
                              onClick={handleCompareBtn}
                            >
                              <Icon
                                name="LuScale"
                                className={cn(
                                  "h-6 w-6 stroke-2 text-muted-foreground hover:text-primary",
                                  userInfo &&
                                    projects &&
                                    projects?.find(
                                      (listing: Record<string, any>) =>
                                        listing._id === projectId
                                    ) &&
                                    "fill-green-500 text-green-500"
                                )}
                              />
                            </Button>
                          )}

                          {/* Share */}
                          <ShareProjectModal
                            photos={images[0]}
                            name={projectName}
                            locality={locality}
                            region={subRegion}
                            id={projectId}
                            fullUrl={fullUrl}
                          >
                            <Button
                              type="button"
                              variant={"ghost"}
                              className={cn("rounded-full bg-gray-50 p-2")}
                            >
                              <Icon
                                name="LuShare2"
                                className="h-4 w-4 stroke-2 text-muted-foreground hover:text-primary"
                              />
                            </Button>
                          </ShareProjectModal>
                        </div>
                      </div>

                      <div>
                        <div>
                          {/* Project price range */}
                          {/* <h3 className={cn("text-2xl font-semibold", !saleRange ? "opacity-0" : "opacity-100")}>
                                                            <span className="mr-2">{saleRange}</span>
                                                            {saleRange && (
                                                                <Button onClick={handlePriceRangeDialog} variant={"ghost"} className="p-0 hover:bg-transparent">
                                                                    <Icon name="TbInfoCircle" className="w-4 h-4 text-black" />
                                                                </Button>
                                                            )}
                                                        </h3> */}

                          {/* Project size */}
                          <div className="flex items-center gap-4 py-2">
                            <div className="inline-block rounded-full bg-gray-50 p-2">
                              <Icon
                                name="LuBuilding"
                                className="h-6 w-6 stroke-2 text-primary"
                              />
                            </div>
                            <div>
                              <p className="text-sm text-muted-foreground">
                                Project Size
                              </p>
                              <div className="flex  items-center gap-4">
                                <p>{acres}</p>
                                {towersCount && <p>&bull;</p>}
                                {/* {towersCount&&<p>&nbsp;</p>} */}
                                {towersCount && <p>{towersCount}</p>}
                                {units && <p>&bull;</p>}
                                {units && <p>{units}</p>}
                              </div>
                            </div>
                          </div>

                          <Separator/>

                          {/* Configurations */}
                          <div className="flex items-start gap-4 py-2">
                            <div className="mt-2 inline-block rounded-full bg-gray-50 p-2">
                              <Icon
                                name="LuLayoutGrid"
                                className="h-6 w-6 stroke-2 text-primary"
                              />
                            </div>
                            <div className="w-full">
                              <div className="flex items-center gap-4">
                                <p className="text-sm text-muted-foreground">
                                  Configurations
                                </p>
                                {priceRanges && priceRanges.length > 0 && (
                                  <Button
                                    onClick={() => setConfigOpen(!configOpen)}
                                    variant={"ghost"}
                                    className="p-0 hover:bg-transparent"
                                  >
                                    <Icon
                                      name={
                                        configOpen
                                          ? "LuChevronUp"
                                          : "LuChevronDown"
                                      }
                                      className="h-4 w-4 text-black"
                                    />
                                  </Button>
                                )}
                              </div>
                              {!configOpen && <p>{bhk}</p>}
                              {configOpen && areaRangeContentDesktop()}
                            </div>
                          </div>

                           <Separator/>

                          {/* Amenities */}
                          <div className="flex items-center gap-4 py-2">
                            <div className="inline-block rounded-full bg-gray-50 p-2">
                              <Icon
                                name="LuHouse"
                                className="h-6 w-6 stroke-2 text-primary"
                              />
                            </div>
                            <div>
                              <p className="text-sm text-muted-foreground">
                                Amenities
                              </p>
                              <p>
                                {amenities
                                  ? amenities?.split(", ")?.join(" • ")
                                  : "-"}
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Project price range card */}
                    {/* <div className="col-span-2 col-start-11">
                      <div className="flex flex-col items-center justify-center gap-2 rounded-lg bg-gray-100 py-8 text-center">
                        <div>
                          <p className="text-sm font-semibold text-silver">
                            Area Range
                          </p>
                          <p className="text-lg font-semibold text-black">
                            {areaRange || "-"}
                          </p>
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-silver">
                            Sale Range 
                          </p>
                          <p className="text-lg font-semibold text-black">
                            {saleRange ? <>{`₹ ${saleRange}`}</> : "-"}
                          </p>
                          <p className="pt-1 text-xs">
                            {getProject?.project?.saleRange?.avgRate
                              ? `( ${currencyFormat(getProject?.project?.saleRange?.avgRate)}/- psf)`
                              : ""}
                          </p>
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-silver">
                            Rent Range
                          </p>
                          <p className="text-lg font-semibold text-black">
                            {rentRange ? `₹ ${rentRange}` : "-"}
                          </p>
                          <p className="pt-1 text-xs">
                            {getProject?.project?.rentRange?.rentalYield
                              ? `(Rental Yield: ${getProject?.project?.rentRange?.rentalYield}%)`
                              : ""}
                          </p>
                        </div>
                        {priceRanges && priceRanges.length > 0 && (
                          <Button
                            onClick={() => setConfigOpen(!configOpen)}
                            variant={"ghost"}
                            className="p-0 uppercase underline hover:bg-transparent"
                          >
                            {configOpen ? "Hide Details" : "Details"}
                          </Button>
                        )}
                      </div>
                    </div> */}

                    <div className="col-span-2 col-start-11 h-full">
  <div className="flex h-full flex-col items-center rounded-lg bg-gray-100 py-8 text-center">
    {/* Metrics wrapper: takes full height and centers its children */}
    <div className="flex flex-1 flex-col items-center justify-center gap-4">
      {/* Area Range */}
      {areaRange?.trim() && (
        <div>
          <p className="text-sm font-semibold text-silver">Area Range</p>
          <p className="text-lg font-semibold text-black">{areaRange}</p>
        </div>
      )}

      {/* Sale Range */}
      {saleRange?.trim() && (
        <div>
          <p className="text-sm font-semibold text-silver">Sale Range</p>
          <p className="text-lg font-semibold text-black">
            ₹ {saleRange}
          </p>
          <p className="pt-1 text-xs">
            {getProject?.project?.saleRange?.avgRate
              ? `( ${currencyFormat(
                  getProject?.project?.saleRange?.avgRate
                )}/- psf)`
              : ""}
          </p>
        </div>
      )}

      {/* Rent Range */}
      {rentRange?.trim() && (
        <div>
          <p className="text-sm font-semibold text-silver">Rent Range</p>
          <p className="text-lg font-semibold text-black">
            ₹ {rentRange}
          </p>
          <p className="pt-1 text-xs">
            {getProject?.project?.rentRange?.rentalYield
              ? `(Rental Yield: ${getProject?.project?.rentRange?.rentalYield}%)`
              : ""}
          </p>
        </div>
      )}
    </div>

    {/* Details button pinned to bottom area */}
    {priceRanges && priceRanges.length > 0 && (
      <Button
        onClick={() => setConfigOpen(!configOpen)}
        variant="ghost"
        className="mt-4 p-0 uppercase underline hover:bg-transparent"
      >
        {configOpen ? "Hide Details" : "Details"}
      </Button>
    )}
  </div>
</div>
                  </div>
                </CardContent>

                {/* Footer */}
                <CardFooter className="flex items-center justify-between border-t border-gray-300 bg-gray-100 p-4">
                  <div className="flex items-center justify-between gap-4">
                    {/* <h3 className="text-base font-medium">{status}</h3> */}
                    <StatusBadge status={status} />
                    <hr className="h-6 border border-gray-300" />
                    {/* <h3 className="text-base font-medium">
                      {isReadyToMove ? "Completed:" : "Possession:"}{" "}
                      {completionDate}
                    </h3> */}

                    <h3 className="flex flex-wrap items-center gap-2 text-base font-medium">
                      <span
                        className={`inline-block rounded-lg bg-gradient-to-r px-4 py-1 text-sm font-medium text-white shadow-sm ${
                          statusColorMap[status] ||
                          "from-[#2ECC71] to-[#17A855]"
                        }`}
                      >
                        {completionDate}
                      </span>
                    </h3>

                    {reraIds && reraIds != "" && !reraIds.includes("NA") && (
                      <>
                        <hr className="h-6 border border-gray-300" />
                        <h3 className="text-base font-medium">
                          RERA &nbsp;
                          <Tooltip>
                            <TooltipTrigger>
                              <Icon
                                name="TbInfoCircle"
                                className="h-4 w-4 text-black"
                              />
                            </TooltipTrigger>
                            <TooltipContent>
                              <p>{reraIds}</p>
                            </TooltipContent>
                          </Tooltip>
                        </h3>
                      </>
                    )}
                  </div>
                  <div className="flex items-center gap-4">
                    <>
                      <Button
                        //  href={'?modal=signIn'}
                        onClick={() => {
                          handleBrochureDownloadWithAuth();
                        }}
                        disabled={downloading}
                        //  variant="outline"
                        className="flex items-center gap-2 rounded-md border border-primary bg-white px-10 py-2 text-black hover:bg-white"
                      >
                        <Icon name="LuDownload" className="font-bold" />
                        <span>
                          {downloading ? "Downloading..." : "Brochure"}
                        </span>
                      </Button>

                      <Button
                        className="flex w-full items-center gap-2 rounded-md border border-primary bg-primary px-10 py-2 text-white hover:bg-primary/90 hover:text-white"
                        onClick={() => handleContactDialog(projectId)}
                      >
                        <Icon name="LuPhone" className="text-white" />
                        <span>Contact</span>
                      </Button>
                    </>
                  </div>
                </CardFooter>
              </Card>
            </TooltipProvider>
          ) : (
            <Card className="col-span-12 overflow-hidden rounded-xl p-0 shadow-none">
              <CardContent className="p-0">
                {/* Top Banner */}
                <div className="flex">
                  <div className="relative h-[15.5rem]  w-full overflow-hidden rounded-t-xl rounded-b-2xl">
                    <div className="relative rounded-xl">
                      {/* <Link
                          href={``}
                          target="_blank"
                        > */}

<div className="absolute left-2 top-2 z-10">
    <div className="relative flex h-10 w-10 items-center justify-center overflow-hidden rounded-full border border-border bg-white">
      <Link
        href={projectId ? `/project/${projectId}` : "#"}
        target="_blank"
        className="block h-full w-full"
      >
        <Image
          src={developerLogo}
          className="h-10 w-10 object-contain"
          alt={developerName}
          priority
          width={100}
          height={100}
        />
      </Link>
    </div>
  </div>
  
                      <Image
                        src={mobileImage}
                        className="h-[15.5rem] w-full object-cover object-center"
                        alt="banner image"
                        // priority
                        width={1000}
                        height={1000}
                      />
                      {/* </Link> */}
                      <div className={cn("absolute top-[12.2rem]  z-30 w-full px-2")}>
                        <div className="flex w-full items-start justify-between">
                          {saleRange && (
                            <div className="">
                              <h3 className="text-sm text-gray-100">
                                Sale Range
                              </h3>

                              <DrawerMenu
                                title="Price and Area Range"
                                contentClassName="max-h-[90vh] h-[60vh]"
                                content={() => (
                                  <div className="mx-auto h-[60vh] w-full max-w-md overflow-auto px-2 pb-2 sm:max-w-full">
                                    {priceRangeContent("sale")}
                                  </div>
                                )}
                              >
                                <div className="flex flex-col gap-0 pb-2">
                                  <h3 className="text-base font-semibold text-gray-100">
                                    {saleRange ? (
                                      <>{`₹ ${saleRange}`}</>
                                    ) : (
                                      "-"
                                    )}
                                  </h3>
                                </div>
                              </DrawerMenu>
                            </div>
                          )}

                          {rentRange && (
                            <div className="">
                              <h3 className={cn("text-sm text-gray-100 ", saleRange ?'text-right':'text-left')}>
                                Rent Range
                              </h3>

                              <DrawerMenu
                                title="Price and Area Range"
                                contentClassName="max-h-[90vh] h-[60vh]"
                                content={() => (
                                  <div className="mx-auto h-[60vh] w-full max-w-md overflow-auto px-2 pb-2 sm:max-w-full">
                                    {priceRangeContent("rental")}
                                  </div>
                                )}
                              >
                                <div>

                                <h3 className="text-base font-semibold text-gray-100">
                                  {rentRange ? (
                                    <>
                                      {rentRange?.minimumPriceRange &&
                                      rentRange?.maximumPriceRange
                                        ? `₹ ${currencyFormatWithCommas(Number(rentRange?.minimumPriceRange))} - ₹ ${currencyFormatWithCommas(Number(rentRange?.maximumPriceRange))}`
                                        : `₹ ${rentRange}`}
                                    </>
                                  ) : (
                                    "-"
                                  )}
                                </h3>
                                </div>
                              </DrawerMenu>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                    <div></div>

                    <div
                      onClick={() =>
                        push(`${projectId ? "/project/" + projectId : "#"}`)
                      }
                      className="absolute bottom-0 rounded-xl left-0 right-0 top-0 h-full w-full bg-black/40 p-4"
                    ></div>
                    <div className="absolute right-2 top-2 z-20 flex h-full flex-col justify-between">
                      <div className="relative z-30 flex items-center justify-end gap-4">
                        {/* Actions */}
                        <div className="flex gap-3">
                          {/* Shortlist */}
                          <Button
                            variant={"ghost"}
                            size={"icon"}
                            className={cn(
                              "h-6 w-6 rounded-full bg-gray-50 p-1.5"
                            )}
                            onClick={() => {
                              startTransition(() =>
                                handleShortlist(!shortlist)
                              );
                            }}
                          >
                            <Icon
                              name="LuHeart"
                              className={cn(
                                "h-4 w-4 stroke-2 text-muted-foreground hover:text-primary",
                                shortlist && "fill-red-500/50",
                                shortlist &&
                                  isShortlisted &&
                                  "fill-red-500 stroke-transparent",
                                !shortlist &&
                                  isShortlisted &&
                                  "fill-gray-600/10"
                              )}
                            />
                          </Button>

                          {/* Compare */}
                          {addingToCompare ? (
                            <Icon
                              name="LuLoaderCircle"
                              className="h-4 w-4 animate-spin"
                            />
                          ) : (
                            <Button
                              variant={"ghost"}
                              size={"icon"}
                              className={cn(
                                "h-6 w-6 rounded-full bg-gray-50 p-1.5"
                              )}
                              onClick={addToCompareHandler}
                            >
                              <Icon
                                name="LuScale"
                                className={cn(
                                  "h-4 w-4 stroke-2 text-muted-foreground hover:text-primary",
                                  userInfo &&
                                    projects &&
                                    projects?.find(
                                      (listing: Record<string, any>) =>
                                        listing._id === projectId
                                    ) &&
                                    "fill-green-500 text-green-500"
                                )}
                              />
                            </Button>
                          )}

                          {/* Share */}
                          <ShareProjectModal
                            photos={images[0]}
                            name={projectName}
                            locality={locality}
                            region={subRegion}
                            id={projectId}
                            fullUrl={fullUrl}
                          >
                            <Button
                              type="button"
                              variant={"ghost"}
                              className={cn(
                                "h-6 w-6 rounded-full bg-gray-50 p-1.5"
                              )}
                            >
                              <Icon
                                name="LuShare2"
                                className="h-4 w-4 stroke-2 text-muted-foreground hover:text-primary"
                              />
                            </Button>
                          </ShareProjectModal>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                {/* video card */}

                <div className={cn("grid grid-cols-2 gap-2 px-2 pt-2 w-full", (!vrTour ||!videos || (videos?.length === 0)) && "grid-cols-1")}>
                  <div
                    className={cn(
                      "col-span-1 flex cursor-pointer flex-col gap-2 w-full",
                      !videos || (videos?.length === 0 && "cursor-default hidden"),
                      !vrTour && "w-full"
                    )}
                    onClick={() =>
                      videos && videos.length > 0 && handleVideoDialog(true)
                    }
                  >
                    {/* {
                      videoThumbnail?(<>
                       <div className={cn("relative h-12 overflow-hidden rounded-md", !vrTour && "w-full")}>
                      <Image
                        src={
                          videoThumbnail


                        }
                        className="object-cover"
                        alt="video thumbnail"
                        priority
                        fill
                      />
                    </div>
                      </>):(<>
                      
                      </>)
                    } */}
                    <div className={cn("relative flex items-center justify-center text-white h-12 bg-gradient-to-r from-gray-500 via-black to-black overflow-hidden rounded-md", !vrTour && "w-full")}>
                      <PlayCircle className="stroke-2 h-10 w-10"/>
                    </div>

                   
                  </div>
                  <div
                    className={cn(
                      "col-span-1 flex cursor-pointer flex-col gap-2 w-full",
                      !vrTour && "cursor-default hidden",
                      !videos || (videos?.length === 0 && "w-full")
                    )}
                    onClick={() => vrTour && handleVRTourDialog()}
                  >
                    
                    <div className={cn("relative bg-gradient-to-r w-full from-gray-500 via-black to-black  flex items-center justify-center h-12 overflow-hidden rounded-md", !videos || (videos?.length === 0 && "w-full"))}>
                      {/* <Image
                        src={
                          vrTour
                            ? "/assets/image/360.png"
                            : `${photoBaseURL}${amenityImages[0]?.url}`
                        }
                        className="object-cover"
                        alt="amenity image"
                        priority
                        fill
                      /> */}
                      <TbView360Number className="h-10 w-10 text-white" />
                    </div>
                  </div>
                </div>

                <div className="px-4 pt-4">
                  {/* Developer */}
                  <div className="flex flex-row items-center justify-between gap-2 pb-4">
                    <div>
                      <h3 className="max-w-64 text-wrap text-lg font-semibold">
                        <Link
                          href={`${projectId ? "/project/" + projectId : "#"}`}
                          target="_blank"
                        >
                          {projectName}
                        </Link>
                      </h3>
                      <p className="text-xs font-medium text-muted-foreground">
                        {" "}
                        <Link
                          href={developerId ? "/developers/" + developerId : "#"}
                          target="_blank"
                        >
                          {developerName}
                        </Link>
                        , {localitySubRegion}
                      </p>
                    </div>
                    {/* <div className="relative flex h-10 w-10 flex-shrink-0 basis-auto items-center justify-center overflow-hidden rounded-full border border-border">
                      <Link
                        href={projectId ? "/project/" + projectId : "#"}
                        target="_blank"
                      >
                        <Image
                          src={developerLogo}
                          className="h-10 w-10 object-contain"
                          alt={developerName}
                          priority
                          width={100}
                          height={100}
                        />
                      </Link>
                    </div> */}
                  </div>

                  {/* Project price range */}
                  {/* {saleRange && (
                    <div className="flex items-center gap-2">
                      <h3 className="text-base font-semibold">{saleRange}</h3>
                      {isMobile ? (
                        <>

              <DrawerMenu
                  title="Price Range"
                  contentClassName="max-h-[90vh] "
                  content={() => (
                    <div className="mx-auto w-full max-w-md sm:max-w-full px-2 pb-2 overflow-auto">
                     
                      {priceRangeContent()}
                    </div>
                  )}
                >
                  <Button 
                   variant={"ghost"}
                   className="h-auto p-0 hover:bg-transparent"
                 
                   >
                  <Icon
                          name="TbInfoCircle"
                          className="h-4 w-4 text-black"
                        />
                  </Button>
                </DrawerMenu>
                        </>

                      ):(

                      <Button
                        onClick={handlePriceRangeDialog}
                        variant={"ghost"}
                        className="h-auto p-0 hover:bg-transparent"
                      >
                        <Icon
                          name="TbInfoCircle"
                          className="h-4 w-4 text-black"
                        />
                      </Button>
                      )}
                    </div>
                  )} */}

                  {/* Project type */}
                  <div className="flex items-center gap-2 pb-4">
                    <p className="text-xs font-medium text-[#0E0E0E]">
                      {status}
                    </p>
                    <hr className="h-4 border border-gray-100" />
                    <p className="text-xs font-medium text-[#0E0E0E]">
                      {isReadyToMove ? "Completed:" : "Possession:"}{" "}
                      {completionDateMobile}
                    </p>
                    {reraIds && <hr className="h-4 border border-gray-100" />}
                    {reraIds && (
                      <p className="text-xs font-medium text-[#0E0E0E]">RERA</p>
                    )}
                    {reraIds && (
                      <Popover>
                        <PopoverTrigger asChild>
                          <Button
                            variant={"ghost"}
                            className="h-auto p-0 hover:bg-transparent"
                          >
                            <Icon
                              name="TbInfoCircle"
                              className="h-4 w-4 text-black"
                            />
                          </Button>
                        </PopoverTrigger>
                        <PopoverContent className="rounded-lg bg-black">
                          <p className="text-white">{reraIds}</p>
                        </PopoverContent>
                      </Popover>
                    )}
                  </div>

                  {/* Project size */}
                  <div className="flex flex-col gap-2 pb-4">
                    <p className="text-sm text-muted-foreground">
                      Project Size
                    </p>
                    <p className="flex gap-1  border-b text-md border-border text-sm font-semibold">
                      {/* {acres}  &nbsp;&bull;  {towersCount}{" "}  &nbsp; {units ? ` •  ${units}` : ""} */}
                      <p>{acres}</p>
                      {towersCount && <p>&nbsp;</p>}

                      {towersCount && <p>&bull;</p>}
                      {towersCount && <p>&nbsp;</p>}
                      {towersCount && <p>{towersCount}</p>}
                      {units && <p>&nbsp;</p>}

                      {units && <p>&bull;</p>}
                      {units && <p>&nbsp;</p>}
                      {units && <p>{units}</p>}
                    </p>
                  </div>

                  {/* Configurations */}
                  <div className="flex flex-col gap-2 pb-4">
                    <p className="text-sm text-muted-foreground">
                      Configurations
                    </p>
                    <div className="flex  items-center gap-1 border-b border-border">
                      <div className="flex flex-wrap items-center">
                      <p className="text-sm text-nowrap font-semibold">{bhk}</p>
                      {areaRange && (
                        <p className="text-sm text-nowrap font-semibold">
                          &nbsp;&bull;&nbsp;{areaRange}&nbsp;
                        </p>
                      )}
                      </div>
                      
                      {areaRange && (
                        <>
                          {/* {isMobile ? ( */}
                          <DrawerMenu
                            title="Price and Area Range"
                            contentClassName="max-h-[90vh] "
                            content={() => (
                              <div className="mx-auto h-[60vh] w-full max-w-md overflow-auto px-2 pb-2">
                                {priceRangeContent()}
                              </div>
                            )}
                          >
                            <Button
                              variant={"ghost"}
                              className="h-auto p-0 hover:bg-transparent"
                            >
                              <Icon
                                name="TbInfoCircle"
                                className="h-4 w-4 text-black"
                              />
                            </Button>
                          </DrawerMenu>

                          {/* ):( */}
                          {/* <Button
                        onClick={handleAreaDialog}
                        variant={"ghost"}
                        className="h-auto p-0 hover:bg-transparent"
                      >
                        <Icon
                          name="TbInfoCircle"
                          className="h-4 w-4 text-black"
                        />
                      </Button> */}
                          {/* )} */}

                          {/* <DrawerMenu
                              title="Area Range"
                              contentClassName="max-h-[90vh] "
                              content={() => (
                                <div className="mx-auto w-full px-2 py-2 max-w-md overflow-auto">
                                  
                                  {areaRangeContent()}
                                </div>
                              )}
                            >
                               <Button 
                              variant={"ghost"}
                              className="h-auto p-0 hover:bg-transparent"
                             
                              >
                              <Icon
                                      name="TbInfoCircle"
                                      className="h-4 w-4 text-black"
                                    />
                              </Button>
                              
                            </DrawerMenu> */}
                        </>
                      )}
                    </div>
                  </div>
                </div>
              </CardContent>
              <CardFooter className="flex w-full items-center justify-between gap-2 border-t border-gray-200 bg-gray-100 py-4 sm:gap-4">
                {!userInfo ? (
                  <>
                    <Button
                      //  href={'?modal=signIn'}
                      // onClick={() => {push(`${pathname}/?modal=signIn`)}}
                      //  variant="outline"
                      className="flex w-full items-center gap-2 rounded-md border border-primary bg-white py-2 text-black hover:bg-white"
                      onClick={handleBrochureDownloadWithAuth}
                      disabled={downloading}
                    >
                      <Icon name="LuDownload" className="font-bold" />
                      <span>
                        {downloading ? "Downloading..." : "Brochure"}
                      </span>
                    </Button>

                    <DrawerMenu
                      title="Contact"
                      contentClassName="max-h-[90vh]"
                      content={() => (
                        <div className="mx-auto h-[60vh] w-full max-w-md overflow-auto overflow-y-auto px-2 pb-2 sm:max-w-full">
                          <ProjectContactCard
                            userInfo={userInfo}
                            developerName={developerName}
                            contact={developerContact}
                            email={developerEmail}
                            developerId={developerId}
                            projectName={projectName}
                            projectLocation={projectCityLabel}
                            budgetMin={projectBudgetMin}
                            budgetMax={projectBudgetMax}
                            pageUrl={fullUrl}
                          />
                        </div>
                      )}
                    >
                      <Button className="flex w-full items-center gap-2 rounded-md border border-primary bg-primary py-2 text-white hover:bg-primary/90 hover:text-white">
                        <Icon name="LuPhone" className="text-white" />
                        <span>Contact</span>
                      </Button>
                    </DrawerMenu>
                  </>
                ) : (
                  <>
                    <Button
                      className="flex w-full items-center gap-2 rounded-md border border-primary bg-white py-2 text-black hover:bg-white hover:text-black focus-visible:bg-white focus-visible:text-black active:bg-white active:text-black disabled:bg-white disabled:text-black"
                      onClick={() => handleBrochureDownloadWithAuth()}
                      disabled={downloading}
                    >
                      <Icon name="LuDownload" className="text-black" />
                      <span>{downloading ? "Downloading..." : "Brochure"}</span>
                    </Button>
                    <DrawerMenu
                      title="Contact"
                      contentClassName="max-h-[90vh]"
                      content={() => (
                        <div className="mx-auto h-[60vh] w-full max-w-md overflow-auto overflow-y-auto px-2 pb-2 sm:max-w-full">
                          <ProjectContactCard
                            userInfo={userInfo}
                            developerName={developerName}
                            contact={developerContact}
                            email={developerEmail}
                            developerId={developerId}
                            projectName={projectName}
                            projectLocation={projectCityLabel}
                            budgetMin={projectBudgetMin}
                            budgetMax={projectBudgetMax}
                            pageUrl={fullUrl}
                          />
                        </div>
                      )}
                    >
                      <Button className="flex w-full items-center gap-2 rounded-md border border-primary bg-primary py-2 text-white hover:bg-primary/90 hover:text-white">
                        <Icon name="LuPhone" className="text-white" />
                        <span>Contact</span>
                      </Button>
                    </DrawerMenu>
                  </>
                )}
              </CardFooter>
            </Card>
          )}
        </div>
      )}
    </>
  );
};
