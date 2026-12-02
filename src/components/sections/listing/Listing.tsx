"use client";
import React, { useState, useEffect, useMemo } from "react";
import Section from "@/components/elements/Section";
import Link from "next/link";
import { Icon } from "@/components/elements/Icon";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Image from "next/image";
import { projectData, rent } from "@/data/Data";
import { ProjectCard } from "@/components/elements/ProjectCard";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import SectionTitle from "@/components/elements/SectionTitle";
import { CarouselListing } from "@/components/carousels/CarouselListing";
import Compare from "@/components/elements/Compare";
import { Separator } from "@/components/ui/separator";
import { TabElement } from "@/components/elements/TabElement";
import PropertyCard from "@/components/elements/PropertyCard";
import DimensionCard from "@/components/elements/DimensionCard";
import AmenitiesCard from "@/components/elements/AmenitiesCard";
import ProjectTabCard from "@/components/elements/ProjectTabCard";
import LocalityCard from "@/components/elements/LocalityCard";
import {
  useAddShortlistMutation,
  useAddViewedMutation,
  useGetBrokerByLisitngIdMutation,
  useGetBrokerQuery,
  useGetListingQuery,
  useGetListingsQuery,
  useGetListingsByListingIDMutation,
  useGetProjectBycombineWithMutation,
  useGetShortlistedQuery,
  useGetSimilarListingMutation,
  useGetViewedQuery,
} from "@/lib/slice/api/listingApiSlice";
import { EmblaOptionsType } from "embla-carousel";
import CarouselProjectDetails from "@/components/carousels/CarouselProjectDetails";
import { Nanum_Brush_Script } from "next/font/google";
import { CarouselSimilarListing } from "@/components/carousels/CarouselSimilarListing";
import { useGetListingAvailableMutation } from "@/lib/slice/api/projectApiSlice";
import { useGetProjectsByIDQuery } from "@/lib/slice/api/projectApiSlice";
import { formatNumber, stringToNumber } from "@/components/elements/ListingCard";
import { formatListingName } from "@/utils/formatListingName";
import Loader from "@/components/elements/Loader";
import { useAppDispatch, useAppSelector } from "@/lib/hooks";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import axios from "axios";
import { format } from "date-fns";
import {
  addToCompare,
  compareOnLoad,
  removeFromCompare,
} from "@/lib/slice/compareSlice";
import { ScheduleModal } from "@/components/modal/ScheduleModal";
import { ShareModal } from "@/components/modal/ShareModal";
import Rent from "../compare/Rent";
import Sale from "../compare/Sale";
import SaleTransaction from "./SaleTransaction";
import RentTransaction from "./RentTransaction";
import { Badge } from "@/components/ui/badge";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import BrokerForm from "./BrokerForm";
import CarouselProjectDetailsMobile from "@/components/carousels/CarouselProjectDetailsMobile";
import { DrawerMenu } from "@/components/elements/DrawerMenu";
import { ShareCard } from "@/components/elements/ShareCard";
import StickyNav from "../listing-option/StickyNav";
import RequestVisit from "@/components/elements/RequestVisit";
import { ProjectCard2 } from "@/components/elements/ProjectCard2";
import { setPendingDownload } from "@/lib/slice/authSlice";
import { useQueryState } from "nuqs";
import { useIsMobile } from "@/hooks/use-mobile";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { CheckCircle2 } from "lucide-react";
// import { setTimeout } from "timers/promises";
interface ListingProps {
  params: any;
}

const EMPTY_LISTING = {
  commercial_details: {},
  listing_details: {
    unit_no: {},
    project: {
      configuration: [],
      media: {
        sample_flats: [],
        images: [],
        amenities: [],
      },
      locality_and_address: {
        address: {},
      },
    },
  },
  images: {
    apartment: [],
    ext_view_day: [],
    ext_view_night: [],
    amenities: [],
    plans: [],
  },
  broker_and_agent: {},
  key_features: [],
  apartmentAmenities: [],
  furnishingAmenities: [],
  video: "",
  vrTour: "",
};

const formatCurrency = (value: unknown) => {
  if (typeof value !== "number" && typeof value !== "string") {
    return "";
  }

  const numericValue = Number(value);
  return Number.isFinite(numericValue)
    ? numericValue.toLocaleString("en-IN")
    : "";
};

const getPriceValue = (...values: any[]) => {
  let zeroValue: number | undefined;
  for (const value of values) {
    if (value === null || value === undefined || value === "") continue;
    const numericValue = Number(value);
    if (!Number.isFinite(numericValue)) {
      continue;
    }
    if (numericValue > 0) {
      return numericValue;
    }
    if (numericValue === 0 && zeroValue === undefined) {
      zeroValue = 0;
    }
  }
  return zeroValue;
};

const formatListingPrice = (...values: any[]) => {
  const price = getPriceValue(...values);
  return price !== undefined ? price.toLocaleString("en-IN") : "-";
};

const formatAbbrevPrice = (...values: any[]) => {
  const price = getPriceValue(...values);
  return price !== undefined ? formatNumber(price) : "-";
};

const normalizeFeatureText = (
  value: unknown,
  purpose?: string | null | undefined
) : string => {
  if (typeof value !== "string") {
    return "";
  }

  if (purpose !== "rent") {
    return value;
  }

  return value.replace(/(rent\s*rs\.?\s*)([\d,]+)/i, (_match, prefix, amount) => {
    const numericAmount = Number(String(amount).replace(/,/g, ""));
    return `${prefix}${Number.isFinite(numericAmount) ? formatNumber(numericAmount) : amount}`;
  });
};

const createSafeListing = (data: any) => {
  const listingData = data ?? {};
  const listingDetails = listingData.listing_details ?? {};
  const project = listingDetails.project ?? {};
  const projectMedia = project.media ?? {};
  const localityAndAddress = project.locality_and_address ?? {};
  const safeArray = (value: unknown, fallback: any[] = []) =>
    Array.isArray(value) ? value : fallback;

  return {
    ...EMPTY_LISTING,
    ...listingData,
    commercial_details: {
      ...EMPTY_LISTING.commercial_details,
      ...(listingData.commercial_details ?? {}),
    },
    listing_details: {
      ...EMPTY_LISTING.listing_details,
      ...listingDetails,
      unit_no: {
        ...EMPTY_LISTING.listing_details.unit_no,
        ...(listingDetails.unit_no ?? {}),
        combineWith: safeArray(listingDetails.unit_no?.combineWith),
      },
      project: {
        ...EMPTY_LISTING.listing_details.project,
        ...project,
        configuration: safeArray(project.configuration),
        media: {
          ...EMPTY_LISTING.listing_details.project.media,
          ...projectMedia,
          sample_flats: safeArray(projectMedia.sample_flats),
          images: safeArray(projectMedia.images),
          amenities: safeArray(projectMedia.amenities),
        },
        locality_and_address: {
          ...EMPTY_LISTING.listing_details.project.locality_and_address,
          ...localityAndAddress,
          address: {
            ...EMPTY_LISTING.listing_details.project.locality_and_address.address,
            ...(localityAndAddress.address ?? {}),
          },
        },
      },
    },
    images: {
      ...EMPTY_LISTING.images,
      ...(listingData.images ?? {}),
      apartment: safeArray(listingData.images?.apartment),
      ext_view_day: safeArray(listingData.images?.ext_view_day),
      ext_view_night: safeArray(listingData.images?.ext_view_night),
      amenities: safeArray(listingData.images?.amenities),
      plans: safeArray(listingData.images?.plans),
    },
    broker_and_agent: {
      ...EMPTY_LISTING.broker_and_agent,
      ...(listingData.broker_and_agent ?? {}),
    },
    key_features: Array.isArray(listingData.key_features)
      ? listingData.key_features
      : [],
    apartmentAmenities: Array.isArray(listingData.apartmentAmenities)
      ? listingData.apartmentAmenities
      : [],
    furnishingAmenities: Array.isArray(listingData.furnishingAmenities)
      ? listingData.furnishingAmenities
      : [],
  };
};

const Listing = ({ params }: ListingProps) => {
  const [downloading, setDownloading] = useState(false);
  const [combineWidth, setCombineWidth] = useState<any[]>([]);
  const [hasTransactions, setHasTransactions] = useState(false);
  const listingId = params.id ? params.id : "";
  const [modalOpen, setModalOpen] = useQueryState("modal");
  const [scheduleModal, setScheduleModal] = useState(false);
  const [scheduleDrawer, setScheduleDrawer] = useState(false);
  const [confirmModal, setConfirmModal] = useState({
    open: false,
    title: "Request sent",
    message: "",
  });

  const { data: listingData, isLoading } = useGetListingQuery(listingId);
  // console.log('listingData',listingData);
  const listing = React.useMemo(
    () => createSafeListing(listingData),
    [listingData]
  );
  const visitDetails = listing?.commercial_details;
  useEffect(() => {
    if (!visitDetails) return;
    const {
      available_from,
      visit_day,
      particular_day,
      start_time,
      end_time,
      current_occupation_status,
    } = visitDetails;

    console.log("Visit Details", {
      available_from,
      visit_day,
      particular_day,
      start_time,
      end_time,
      current_occupation_status,
    });
  }, [visitDetails]);

  const listingNameRaw = listing?.listing_details?.listing_name;
  const listingName = formatListingName(listingNameRaw) || listingNameRaw || "";
  const missingValueDisplay = "-";
  const normalizePropertyDetailsValue = (value: unknown): string => {
    if (value === null || value === undefined) {
      return "";
    }
    if (typeof value === "string" || typeof value === "number") {
      return String(value).trim();
    }
    if (typeof value === "object") {
      const typedValue = value as {
        label?: string | number;
        value?: string | number;
        name?: string | number;
      };
      if (
        typedValue.label === undefined &&
        typedValue.value === undefined &&
        typedValue.name === undefined
      ) {
        return "";
      }
      return (
        String(
          typedValue.label ?? typedValue.value ?? typedValue.name ?? ""
        ).trim() || ""
      );
    }
    return "";
  };

  const listingNameForEnquiry = useMemo(() => {
    const propertyDetails = listing?.property_details;
    if (!propertyDetails) {
      return listingName;
    }

    const unitNo = normalizePropertyDetailsValue(propertyDetails.unit_no);
    const tower = normalizePropertyDetailsValue(propertyDetails.tower);
    const projectName = normalizePropertyDetailsValue(
      propertyDetails.project_name
    );

    const towerUnit =
      tower && unitNo ? `${tower}-${unitNo}` : tower || unitNo || "";

    const composedName = [towerUnit, projectName].filter(Boolean).join(", ");
    return composedName || listingName;
  }, [listing, listingName]);

  const listingReferenceSuffix = listingNameForEnquiry
    ? ` for ${listingNameForEnquiry}`
    : "";
  const listingAddress = listing?.listing_address ?? {};
  const localityAddress =
    listing?.listing_details?.project?.locality_and_address?.address ?? {};
  const localityName = listingAddress?.locality ?? localityAddress?.locality;
  const subRegionName =
    listingAddress?.sub_region ?? listingAddress?.subregion ?? localityAddress?.sub_region;
  const regionName = listingAddress?.region ?? localityAddress?.region;
  const locationDisplay =
    (localityName ? [localityName, subRegionName] : [subRegionName, regionName])
      .filter(Boolean)
      .join(", ") || "-";
  const { push } = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const dispatch = useAppDispatch();
  const { userInfo } = useAppSelector((state) => state.auth);
  const listings = useAppSelector((state) => state.compare?.listings);
  const filterTab = useAppSelector((state) => state.filterTab);
  const { isAuthenticated } = useAppSelector((state) => state.auth);
  const router = useRouter();
  const VISIT_INTEREST_VALUE = " I want to visit the property";
  const OFFER_INTEREST_VALUE = "I want to make an offer";
  const [enquiryAction, setEnquiryAction] = useState<null | "offer" | "visit">(
    null
  );
  const autoOpenedScheduleVisitRef = React.useRef(false);

  let configuration: any = {};
  //visit
  const type =
    listing.commercial_details?.property_purpose === "sale" ? "sale" : "rent";

  const textType: any =
    listing.commercial_details?.property_purpose === "rent" ? "Rental" : "Sale";

  const isLoggedIn = userInfo !== null;

  // get full url
  const fullUrl = typeof window !== "undefined" ? window.location.href : "";
  const projectHide = listingData?.listing_details?.projectHide;
  const projectID = listing?.listing_details?.project?._id ?? null;
  const { data: projectDetails } = useGetProjectsByIDQuery(
    { projectIds: [projectID] },
    {
      skip: !projectID,
    }
  );
  const hasProjectDetails = Boolean(projectDetails?.data?.length > 0);
  // console.log('projectHide', projectHide);

  const SharePrice =
    listing &&
    listing.commercial_details?.property_purpose &&
    listing.commercial_details?.property_purpose === "rent" ? (
      <>
        <b>Rent</b> ₹{" "}
        {formatAbbrevPrice(listing.commercial_details?.monthly_rent)}/ -
        p.m.
      </>
    ) : (
      <>
        <b>Sale</b> ₹{" "}
        {formatCurrency(listing.commercial_details?.sale_considration)}{" "}
        /-
      </>
    );

  listing &&
    listing.listing_details?.project?.configuration?.map((item: any) => {
      configuration[item._id] = item;
    });

  const unitConfigId = listing?.listing_details?.unit_no?.config_id;
  const selectedConfiguration =
    unitConfigId && configuration ? configuration[unitConfigId] : undefined;

  const [addView] = useAddViewedMutation();

  React.useEffect(() => {
    if (isLoggedIn && listing.commercial_details?.property_purpose) {
      const args = new URLSearchParams({
        listing_id: listingId,
        type: listing.commercial_details.property_purpose,
      });

      const url = `${userInfo?.data?.id}?${args.toString()}`;

      const addData = async () => {
        try {
          await addView(url);
        } catch (error) {
          console.error("Error adding view:", error);
        }
      };

      addData();
    }
  }, [
    isLoggedIn,
    listingId,
    listing.commercial_details?.property_purpose,
    userInfo?.data?.id,
    addView,
  ]);

  const photos =
    listing && listing?.images?.apartment.length > 0
      ? listing?.images?.apartment
      : listing?.listing_details?.project?.media?.sample_flats.length > 0
        ? listing?.listing_details?.project?.media?.sample_flats
        : listing?.listing_details?.project?.media?.images.length > 0
          ? listing?.listing_details?.project?.media?.images
          : [];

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
      return item?.listing_id === listingId;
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
      const storedUserInfo = JSON.parse(
        localStorage.getItem("userInfo") as any
      );

      // if (userInfo?.data) {
      const args = new URLSearchParams();
      args.set("listing_id", listingId);
      args.set("action", isShortlisted ? "remove" : "add");
      args.set(
        "type",
        pathname.includes("project")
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

  const addToCompareHandler = () => {
    try {
      // if (userInfo?.data) {
      const compare =
        listings &&
        listings?.find(
          (list: Record<string, any>) =>
            list._id === listingId &&
            list.property_purpose ===
              listing.commercial_details.property_purpose
        );
      if (!compare) {
        const compareLength = listings?.filter(
          (list: Record<string, any>) =>
            list.property_purpose ===
            listing.commercial_details.property_purpose
        );
        if (compareLength && compareLength?.length >= 3) {
          toast.error("You can only compare 3 listings at a time");
          return;
        }
      }
      setTimeout(() => {
        dispatch(addToCompare({ listing: listing }));
      }, 0);
      const checkCompare = listings?.some(
        (list: any) => list._id === listingId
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

  React.useEffect(() => {
    if (userInfo?.data) {
      const compare =
        listings &&
        listings.find(
          (list: Record<string, any>) =>
            list._id === listingId &&
            list.property_purpose ===
              listing?.commercial_details?.property_purpose
        );
      if (!compare) {
        const compareLength = listings.filter(
          (list: Record<string, any>) =>
            list.property_purpose ===
            listing?.commercial_details?.property_purpose
        );
        if (compareLength && compareLength.length >= 3) {
          toast.error("You can only compare 3 listings at a time");
          return;
        } else {
          const handleCompareOnLoad = () => {
            dispatch(compareOnLoad({ listing: listing }));
          };
          handleCompareOnLoad();
        }
      }
    }

    const handleUnload = () => {
      return dispatch(removeFromCompare({ listing: listing._id }));
    };

    // Remove from compare on page unload or change route
    window.addEventListener("beforeunload", handleUnload);

    return () => {
      window.removeEventListener("beforeunload", handleUnload);
    };
  }, [listing, dispatch, listingId, listings, userInfo?.data]);

  const projectImage =
    listing?.listing_details?.project?.media?.images ?? ([] as any[]);
  const amenitiesImage =
    listing?.listing_details?.project?.media?.amenities ?? ([] as any[]);
  const complexImages =
    projectImage.length || amenitiesImage.length
      ? [...projectImage, ...amenitiesImage]
      : [];
  const complexSlides = complexImages.filter(
    (item: any) =>
      item?.url != undefined &&
      item?.url != null &&
      String(item.url).trim().length > 0
  );
  const hasComplexImages = complexSlides.length > 0;

  const plansImages: Array<{ label: string; url: string }> = [];
  if (selectedConfiguration?.unit_plan) {
    plansImages.push({
      label: "Unit Plan",
      url: `${selectedConfiguration.unit_plan}`,
    });
  }
  const towerZones = listing?.listing_details?.tower?.zones ?? [];
  const levelName = listing?.listing_details?.unit_no?.levelName
    ? String(listing.listing_details.unit_no.levelName).toLowerCase()
    : "";
  if (levelName) {
    towerZones.forEach((zone: any) => {
      const ranges = zone?.range ?? [];
      const hasMatchingLevel = ranges.some(
        (range: any) =>
          range?.label &&
          String(range.label).toLowerCase() === levelName
      );

      if (hasMatchingLevel && zone?.floorPlan) {
        plansImages.push({
          label: "Floor Plan",
          url: `${zone.floorPlan}`,
        });
      }
    });
  }

  const { data: getBroker } = useGetBrokerQuery(
    listing?.broker_and_agent?.broker_id
  );

  const broker = getBroker !== undefined ? getBroker : "";

  // combine width
  const [getCombineWithData] = useGetProjectBycombineWithMutation();

  useEffect(() => {
    const fetchData = async () => {
      if (listing && listing.listing_details?.unit_no?.combineWith) {
        try {
          const promises = listing.listing_details.unit_no.combineWith.map(
            async (item: any) => {
              const data = await getCombineWithData({
                project_id: listing.listing_details.unit_no.project_id,
                tower_name: listing.listing_details.unit_no.tower_name,
                unit_number: item,
              });
              return data;
            }
          );

          const combinedData = await Promise.all(promises);
          setCombineWidth(combinedData);
        } catch (error) {
          console.error("Error fetching data:", error);
        }
      }
    };

    fetchData();
  }, [listing, getCombineWithData]);
  useEffect(() => {
    setHasTransactions(false);
  }, [listingId, listing?.commercial_details?.property_purpose]);

  // similar listing
  const {
    data: getSimilarListing,
    isError,
    status,
  } = useGetListingsQuery({
    bhk: listing?.listing_details?.bhk?._id,
    pageSize: 10,
    property_purpose: listing?.commercial_details?.property_purpose,
  });

  const simliarListings =
    getSimilarListing && getSimilarListing.data.length > 0
      ? getSimilarListing.data
      : "";
  const similarListingsArray = Array.isArray(simliarListings)
    ? simliarListings
    : [];
  const listingProjectId = listing?.listing_details?.project?._id;
  const validSimilarListings = similarListingsArray.filter(
    (item: any) =>
      item?._id !== listingId &&
      item?.listing_details?.project?._id === listingProjectId
  );
  const hasSimilarListings = validSimilarListings.length > 0;

  // avaialble rent and sale
  const { data: getAvailables } = useGetListingsQuery({
    project_id: listing.listing_details?.project?._id,
  });

  const availables = getAvailables !== undefined ? getAvailables : "";

  // video check if youtube or not
  let video = listing && listing.video ? listing.video : "";

  const isYouTubeURL = (video: any) => {
    // const dummy_video = "https://www.youtube.com/watch?v=gi1K7Gor1CY";
    const regex =
      /(?:https?:\/\/)?(?:www\.)?(?:youtube\.com\/(?:[^/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([a-zA-Z0-9_-]{11})/;
    const match = video.match(regex);

    if (match) {
      const videoId = match[1];
      return videoId; // Output: gi1K7Gor1CY
    } else {
    }
  };

  const isYouTubeVideo = isYouTubeURL(video);
  const hasVideo = Boolean(video && `${video}`.trim().length);
  const vrTour = listing?.vrTour ?? "";
  const hasVRTour =
    typeof vrTour === "string" ? vrTour.trim().length > 0 : Boolean(vrTour);
  const hasPlans = plansImages.length > 0;
  const baseConfigId = listing?.listing_details?.unit_no?.config_id;
  const baseConfiguration =
    baseConfigId && configuration[baseConfigId]
      ? configuration[baseConfigId]
      : null;
  const getConfigurationById = (configId: string | number | undefined) =>
    configId && configuration[configId] ? configuration[configId] : null;
  const getConfigurationName = (configId: string | number | undefined) =>
    getConfigurationById(configId)?.config_name || "";
  const combinedConfigurations =
    combineWidth && combineWidth.length > 0
      ? combineWidth
          .map((item: any) =>
            item?.data?.config_id
              ? getConfigurationById(item.data.config_id)
              : null
          )
          .filter(Boolean)
      : [];
  const dimensionConfigs = [
    baseConfiguration,
    ...combinedConfigurations,
  ].filter(Boolean);
  const hasDimensions = dimensionConfigs.some(
    (config: any) =>
      config?.layout === "Habitable" &&
      Array.isArray(config?.partitions) &&
      config.partitions.length > 0
  );
  const hasAmenities =
    (listing?.apartmentAmenities?.length ?? 0) > 0 ||
    (listing?.furnishingAmenities?.length ?? 0) > 0;
  const hasLocality = Boolean(
    listing?.listing_details?.project?.locality_and_address &&
      listing?.listing_details?.project?._id
  );
  const desktopTabCount =
    1 +
    (hasComplexImages ? 1 : 0) +
    (hasVideo ? 1 : 0) +
    (hasVRTour ? 1 : 0) +
    (hasPlans ? 1 : 0);
  const desktopTabsGridClass =
    desktopTabCount === 2
      ? "grid-cols-2"
      : desktopTabCount === 3
        ? "grid-cols-3"
        : desktopTabCount === 4
          ? "grid-cols-4"
          : "grid-cols-5";
  const propertyTabsCount =
    1 +
    (hasDimensions ? 1 : 0) +
    (hasAmenities ? 1 : 0) +
    (!projectHide && hasProjectDetails ? 1 : 0) +
    (hasLocality ? 1 : 0);
  const propertyTabsGridClass =
    propertyTabsCount === 1
      ? "grid-cols-1"
      : propertyTabsCount === 2
        ? "grid-cols-2"
        : propertyTabsCount === 3
          ? "grid-cols-3"
          : propertyTabsCount === 4
            ? "grid-cols-4"
            : "grid-cols-5";
  const desktopMediaTabsClass =
    desktopTabCount === 1
      ? "mx-auto w-fit gap-0 overflow-hidden rounded-lg border border-[#D4D4D4] bg-transparent p-0"
      : "w-full border bg-transparent p-0";
  const desktopMediaTriggerClass =
    desktopTabCount === 1
      ? "w-auto min-w-[180px] px-8"
      : "";
  const mobileMediaTabsClass =
    desktopTabCount === 1
      ? "mx-auto flex w-fit items-center justify-center gap-0 overflow-hidden rounded-lg border border-[#C6C6C6] bg-transparent p-0"
      : "mt-4 flex w-full items-center justify-between bg-transparent p-0";
  const mobileMediaTriggerClass =
    desktopTabCount === 1
      ? "w-auto min-w-[180px] px-8"
      : "";

  //slider
  const OPTIONS: EmblaOptionsType = {};
  const SLIDE_COUNT = 5;
  const SLIDES = Array.from(Array(SLIDE_COUNT).keys());

  //download
  const downloadPDF = async () => {
    setDownloading(true);
    const url = `https://cdn.rezide.in/images/${listingId}_brochure.pdf`;
    const filename = `${listingId}_brochure.pdf`;

    const pdfUrl = url;
    const link = document.createElement("a");
    link.href = pdfUrl;
    link.setAttribute("download", filename);
    link.setAttribute("target", "_blank");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setDownloading(false);
    // await fetch(url, {
    //   method: "GET",
    //   headers: {
    //     "Content-Type": "application/pdf",
    //   },
    // })
    //   .then((response) => response.blob())
    //   .then((blob) => {
    //     const url = window.URL.createObjectURL(new Blob([blob]));
    //     const link = document.createElement("a");
    //     link.href = url;
    //     link.setAttribute("download", filename);
    //     document.body.appendChild(link);
    //     link.click();
    //     document.body.removeChild(link);
    //     setDownloading(false);
    //   });
  };

  const handleDownloadBtn = () => {
    if (isAuthenticated) {
      downloadPDF();
    } else {
      dispatch(setPendingDownload(downloadPDF));
      // router.push('?modal=signIn')
      setModalOpen("signIn");
    }
  };

  const isMobile = useIsMobile();
  const shouldAutoOpenScheduleVisit =
    searchParams.get("openScheduleVisit") === "true";

  React.useEffect(() => {
    if (!shouldAutoOpenScheduleVisit) {
      autoOpenedScheduleVisitRef.current = false;
      return;
    }

    if (autoOpenedScheduleVisitRef.current) {
      return;
    }

    autoOpenedScheduleVisitRef.current = true;

    const isMobileViewport =
      typeof window !== "undefined" && window.innerWidth < 768;

    if (isAuthenticated) {
      if (isMobileViewport) {
        setScheduleDrawer(true);
      } else {
        setScheduleModal(true);
      }
      return;
    }

    if (isMobileViewport) {
      dispatch(setPendingDownload(() => setScheduleDrawer(true)));
    } else {
      dispatch(setPendingDownload(() => setScheduleModal(true)));
    }
    setModalOpen("signIn");
  }, [dispatch, isAuthenticated, setModalOpen, shouldAutoOpenScheduleVisit]);

  const handleScheduleModal = () => {
    if (isAuthenticated) {
      if (isMobile) {
        setScheduleDrawer(true);
      } else {
        setScheduleModal(true);
      }
    } else {
      if (isMobile) {
        dispatch(setPendingDownload(() => setScheduleDrawer(true)));
      } else {
        dispatch(setPendingDownload(() => setScheduleModal(true)));
      }
      setModalOpen("signIn");
    }
  };

  const getUserDisplayName = () => {
    const firstName = userInfo?.data?.firstname || "";
    const lastName = userInfo?.data?.lastname || "";
    return `${firstName} ${lastName}`.trim();
  };

  const submitQuickEnquiry = async (
    enquiryType: string,
    options?: {
      notes?: string;
      action?: "offer" | "visit";
      useNotesAsEnquiryType?: boolean;
    }
  ) => {
    if (!isAuthenticated) {
      setModalOpen("signIn");
      return false;
    }

    if (!brokerContactId || !brokerFirmId || !listingData?._id) {
      toast.error(
        "Broker details are unavailable right now. Please try again."
      );
      return false;
    }

    const userPhone = userInfo?.data?.phone;
    if (!userPhone) {
      toast.error("Add a phone number to your profile to continue.");
      return false;
    }

    if (options?.action) {
      setEnquiryAction(options.action);
    }

    const payload: Record<string, any> = {
      name: getUserDisplayName() || "Rezide User",
      firm_id: brokerFirmId,
      phone: userPhone,
      brokerId: brokerContactId,
      listing_id: listingData?._id,
      enquiryType,
    };

    if (options?.notes) {
      payload.notes = options.notes;
      if (options.useNotesAsEnquiryType) {
        payload.enquiryType = options.notes;
      }
    }

    try {
      const response = await axios.post(
        "https://api.rezide.in/v1/contact/form",
        payload
      );
      if (response.status === 200) {
        const confirmTitle =
          options?.action === "offer"
            ? "Offer submitted"
            : options?.action === "visit"
              ? "Visit request submitted"
              : "Request submitted";
        setConfirmModal({
          open: true,
          title: confirmTitle,
          message: response.data?.message || "Your request has been submitted.",
        });
        toast.success(
          response.data?.message || "Your request has been submitted."
        );
        return true;
      }
      toast.error("Unable to submit your request. Please try again.");
      return false;
    } catch (error) {
      console.log(error);
      toast.error("Unable to submit your request. Please try again.");
      return false;
    } finally {
      if (options?.action) {
        setEnquiryAction((current) =>
          current === options.action ? null : current
        );
      }
    }
  };

  const handleMakeOfferClick = () => {
    void submitQuickEnquiry(
      `${OFFER_INTEREST_VALUE}${listingReferenceSuffix}`,
      { action: "offer" }
    );
  };

  const handleVisitScheduleSubmit = async ({
    date,
    slot,
  }: {
    date: Date;
    slot: string;
  }) => {
    const displayName = getUserDisplayName() || "The user";
    const notes = `${displayName} wants to visit on ${format(
      date,
      "dd MMM yyyy"
    )} at ${slot}${listingReferenceSuffix}. Please contact them.`;
    const success = await submitQuickEnquiry(VISIT_INTEREST_VALUE, {
      notes,
      action: "visit",
      useNotesAsEnquiryType: true,
    });
    if (success) {
      setScheduleModal(false);
      setScheduleDrawer(false);
    }
  };

  const brokerImage =
    broker && broker.agent !== null && broker.agent !== undefined
      ? broker?.agent?.logo
        ? `https://api.rezide.in/v1/admin/file/upload/${broker.agent.logo}`
        : ""
      : broker?.manager?.logo
        ? `https://api.rezide.in/v1/admin/file/upload/${broker.manager.logo}`
        : "";

  const brokerName =
    broker && broker.agent !== null && broker.agent !== undefined
      ? `${broker?.agent?.fname} ${broker?.agent?.lname}`
      : `${broker?.manager?.fname} ${broker?.manager?.lname}`;

  const brokerContactId =
    broker && broker.agent !== null && broker.agent !== undefined
      ? broker?.agent?._id
      : broker?.manager?._id;

  const brokerEmail =
    broker && broker.agent !== null && broker.agent !== undefined
      ? broker?.agent?.email
      : broker?.manager?.email;

  const brokerFirmId = broker?.firm_id;

  const { data: saleViewed, isLoading: isSaleShortlistLoading } =
    useGetViewedQuery(`${userInfo?.data?.id}`, {
      skip: !userInfo?.data,
    });

  const viewed = saleViewed?.result?.visits?.some((item: any) => {
    return item?.listing_id === listingId;
  });

  const listingDate =
    new Date(listing?.createdAt).toDateString() ===
    new Date(listing?.updatedAt).toDateString() ? (
      <>
        <span>Listing Date: </span>
        <span className="font-semibold text-primary">
          {new Date(listing?.createdAt).toLocaleDateString("en-US", {
            day: "2-digit",
            month: "short",
            year: "numeric",
          })}
        </span>
      </>
    ) : (
      <>
        <span>Last Updated: </span>
        <span className="font-semibold text-primary">
          {new Date(listing?.updatedAt).toLocaleDateString("en-US", {
            day: "2-digit",
            month: "short",
            year: "numeric",
          })}
        </span>
      </>
    );

  const availableFromDate =
    listing &&
    listing.commercial_details &&
    listing.commercial_details.available_from &&
    new Date(listing.commercial_details.available_from);

  const currentDate = new Date();

  // console.log('similar listing:', listing);
  let available_status =
    listing?.commercial_details?.availablility_status?.name;
  // console.log('available_status:', listing?.commercial_details?.availablility_status?.name);
  const isAvailable = !(
    available_status?.toLowerCase() === "sold" ||
    available_status?.toLowerCase() === "rented"
  );
  // console.log('isAvailable:', isAvailable);

  const AvailabilityOption =
    availableFromDate && availableFromDate > currentDate
      ? `Available from ${new Date(
          listing.commercial_details?.available_from
        ).toLocaleDateString("en-US", {
          day: "2-digit",
          month: "short",
          year: "numeric",
        })}`
      : "Available";

  // console.log(listing);
  const hasListing = Boolean(listingData?._id);

  if (!isLoading && !hasListing) {
    return (
      <Section className="py-20">
        <div className="mx-auto max-w-xl rounded-xl border border-dashed border-[#D4D4D4] bg-white p-8 text-center shadow-sm">
          <h2 className="text-xl font-semibold text-[#242424]">
            Listing not available
          </h2>
          <p className="mt-2 text-sm text-[#6D6D6D]">
            We could not load this listing right now. Please try again in a
            moment.
          </p>
        </div>
      </Section>
    );
  }

  return (
    <>
      {isLoading ? (
        <Loader />
      ) : (
        <>
          {/* <div className="fixed top-0 z-20 block w-full border-b border-[#D4D4D4] bg-[#fff] lg:hidden">
            <div className="flex items-center justify-between px-2 py-5">
              <div className="flex items-center gap-4">
                <Link href="/">
                  <Icon name="FaChevronLeft" className="fill-[#0803FF]" />
                </Link>
                <div>
                  <SectionTitle
                    title={listingName}
                    className="text-sm"
                  />
                  <p className="text-xs font-normal text-[#6D6D6D] md:text-sm">
                    {`${
                      listing &&
                      listing.listing_details?.project?.locality_and_address
                        ?.address?.locality &&
                      listing.listing_details?.project?.locality_and_address
                        ?.address?.locality
                    }`}
                    ,&nbsp;
                    {`${
                      listing &&
                      listing.listing_details?.project?.locality_and_address
                        ?.address?.sub_region &&
                      listing.listing_details?.project?.locality_and_address
                        ?.address?.sub_region
                    }`}
                  </p>
                </div>
              </div>
              <div className="h-9 w-9">
                <Image
                  src="/assets/icons/dots.svg"
                  alt=""
                  width={50}
                  height={50}
                  priority
                />
              </div>
            </div>
          </div> */}
          <Section className="mobile mt-2 block lg:hidden">
            <div className="rounded-sm border border-[#C6C6C6]">
              <Tabs defaultValue="Photos" className="">
                <TabsList className={mobileMediaTabsClass}>
                  <TabsTrigger
                    value="Photos"
                    className={cn(
                      "h-15 grid grid-cols-1 items-center justify-center gap-1 rounded-none border-b-2 bg-[#fff] p-3 text-xs text-[#6D6D6D] data-[state=active]:border-[#000000] data-[state=active]:bg-[#fff] data-[state=active]:text-[#000000] data-[state=active]:shadow-none",
                      mobileMediaTriggerClass
                    )}
                  >
                    <Icon name="FaPhotoVideo" className="m-auto" />
                    <span className="text-center">Photos</span>
                  </TabsTrigger>
                  {hasVideo && (
                    <TabsTrigger
                      value="Videos"
                      className={cn(
                        "h-15 grid grid-cols-1 items-center justify-center gap-1 rounded-none border-b-2 bg-[#fff] p-3 text-xs text-[#6D6D6D] data-[state=active]:border-[#000000] data-[state=active]:bg-[#fff] data-[state=active]:text-[#000000] data-[state=active]:shadow-none",
                        mobileMediaTriggerClass
                      )}
                    >
                      <Icon name="LuVideo" className="m-auto" />
                      <span>Videos</span>
                    </TabsTrigger>
                  )}
                  {hasVRTour && (
                    <TabsTrigger
                      value="VR-tour"
                      className={cn(
                        "h-15 grid grid-cols-1 items-center justify-center gap-1 rounded-none border-b-2 bg-[#fff] p-3 text-xs text-[#6D6D6D] data-[state=active]:border-[#000000] data-[state=active]:bg-[#fff] data-[state=active]:text-[#000000] data-[state=active]:shadow-none",
                        mobileMediaTriggerClass
                      )}
                    >
                      <Icon name="FaVimeoSquare" className="m-auto" />{" "}
                      <span>360</span>
                    </TabsTrigger>
                  )}
                  {hasComplexImages && (
                    <TabsTrigger
                      value="complex"
                      className={cn(
                        "h-15 grid grid-cols-1 items-center justify-center gap-1 rounded-none border-b-2 bg-[#fff] p-3 text-xs text-[#6D6D6D] data-[state=active]:border-[#000000] data-[state=active]:bg-[#fff] data-[state=active]:text-[#000000] data-[state=active]:shadow-none",
                        mobileMediaTriggerClass
                      )}
                    >
                      <Icon name="LuBuilding" className="m-auto" />{" "}
                      <span>Complex</span>
                    </TabsTrigger>
                  )}
                  {hasPlans && (
                    <TabsTrigger
                      value="Plans"
                      className={cn(
                        "h-15 grid grid-cols-1 items-center justify-center gap-1 rounded-none border-b-2 bg-[#fff] p-3 text-xs text-[#6D6D6D] data-[state=active]:border-[#000000] data-[state=active]:bg-[#fff] data-[state=active]:text-[#000000] data-[state=active]:shadow-none",
                        mobileMediaTriggerClass
                      )}
                    >
                      <Icon name="LuLayoutGrid" className="m-auto" />{" "}
                      <span>Plans</span>
                    </TabsTrigger>
                  )}
                </TabsList>
                <TabsContent value="Photos">
                  <div className="mt-[14px]">
                    <CarouselProjectDetailsMobile
                      data={listing}
                      slides={
                        photos
                          ? photos.filter((item: any) => item.url != undefined)
                          : []
                      }
                      options={OPTIONS}
                      listingId={listingId}
                    />
                  </div>
                </TabsContent>
                {hasVideo && (
                  <TabsContent value="Videos">
                    <div className="mt-[14px] max-h-[500px] w-full">
                      {isYouTubeVideo ? (
                        <iframe
                          src={`https://www.youtube.com/embed/${listing && isYouTubeVideo}`}
                          name="TOUR NAME"
                          width="100%"
                          height="100%"
                          allow="fullscreen; accelerometer; gyroscope; magnetometer; vr"
                        ></iframe>
                      ) : (
                        video && (
                          <video
                            controls
                            src={`https://cdn.rezide.in/images/${listing && video}.mp4`}
                            // width="100%"
                            // height="100%"
                            className="h-[200px] max-h-[200px] w-full object-contain"
                          ></video>
                        )
                      )}
                    </div>
                  </TabsContent>
                )}
                {hasVRTour && (
                  <TabsContent value="VR-tour">
                    <div className="mt-[14px]">
                      <iframe
                        src={`${vrTour}`}
                        name="TOUR NAME"
                        width="100%"
                        height="100%"
                        allow="fullscreen; accelerometer; gyroscope; magnetometer; vr"
                        style={{ height: "400px", width: "100%" }}
                      ></iframe>
                    </div>
                  </TabsContent>
                )}
                {hasComplexImages && (
                  <TabsContent value="complex">
                    <div className="mt-[14px]">
                      <CarouselProjectDetailsMobile
                        data={listing}
                        slides={complexSlides}
                        options={OPTIONS}
                      />
                    </div>
                  </TabsContent>
                )}
                {hasPlans && (
                  <TabsContent value="Plans">
                    <div className="mt-[14px]">
                      <CarouselProjectDetailsMobile
                        data={listing}
                        slides={
                          listing && plansImages
                            ? plansImages.filter(
                                (item) => item.url != undefined
                              )
                            : []
                        }
                        options={OPTIONS}
                      />
                    </div>
                  </TabsContent>
                )}
              </Tabs>
              <div
                id="overview"
                className={cn("flex items-center justify-between px-4 pt-3")}
              >
                <div>
                  <SectionTitle
                    title={listingName}
                    className="w-[180px] truncate text-sm uppercase"
                  />
                  <Link
                    href={`https://www.google.com/maps?q=${
                      listing &&
                      listing.listing_details?.project?.locality_and_address
                        ?.coordinates?.latitude
                    },${
                      listing &&
                      listing.listing_details?.project?.locality_and_address
                        ?.coordinates?.longitude
                    }`}
                    target="_blank"
                    className="flex items-center gap-2 text-xs font-medium text-[#0077B6]"
                  >
                    {locationDisplay}
                  </Link>
                </div>
                <div>
                  <ul className="flex items-center gap-2">
                    <li className="">
                      <DrawerMenu
                        title="Share this property"
                        contentClassName="max-h-[90vh]"
                        content={() => (
                          <div className="mx-auto w-full max-w-md overflow-auto">
                            <ShareCard
                              photos={photos[0]}
                              name={listingName}
                              id={listingId}
                              bhk={listing?.listing_details?.bhk?.name}
                              fullUrl={fullUrl}
                              price={SharePrice}
                            />
                          </div>
                        )}
                      >
                        <Button
                          type="button"
                          variant={"outline"}
                          className="flex items-center rounded-full p-2 text-sm text-[#242424]"
                        >
                          <Icon name="LuShare2" />
                        </Button>
                      </DrawerMenu>
                    </li>
                    <li>
                      <Button
                        type="button"
                        variant={"outline"}
                        className="flex items-center rounded-full p-2 text-sm text-[#242424]"
                        onClick={handleCompareBtn}
                      >
                        <Icon
                          name="LuScale"
                          className={cn(
                            "",
                            listings &&
                              listings?.find(
                                (listing: Record<string, any>) =>
                                  listing._id === listingId
                              ) &&
                              "fill-green-500 text-green-500"
                          )}
                        />
                      </Button>
                    </li>
                    <li>
                      {/* {!userInfo ? (
                        <Link
                        href={'?modal=signIn'}
                        type="button"
                        className="flex items-center rounded-full p-2 text-sm border border-gray-200 bg-transparent text-[#242424]"
                        // onClick={handleClick}
                        // disabled={downloading}
                      >
                        <Icon name="MdPictureAsPdf" />
                      </Link>
                      ):( */}

                      <Button
                        type="button"
                        variant={"outline"}
                        className="flex items-center rounded-full p-2 text-sm text-[#242424]"
                        onClick={handleDownloadBtn}
                        disabled={downloading}
                      >
                        <Icon name="MdPictureAsPdf" />
                      </Button>
                      {/* )} */}
                      {/* <Button
                        type="button"
                        variant={"outline"}
                        className="flex items-center rounded-full p-2 text-sm text-[#242424]"
                        onClick={() => {
                          startTransition(() => handleShortlist(!shortlist));
                        }}
                      >
                        <Icon
                          name="LuHeart"
                          className={cn(
                            "",
                            shortlist && "fill-red-500/50",
                            shortlist && isShortlisted && "fill-red-500",
                            !shortlist && isShortlisted && "fill-gray-600/10"
                          )}
                        />
                      </Button> */}
                    </li>
                  </ul>
                </div>
              </div>
              <div className="mt-3 flex items-center gap-2 px-4">
                <span className="rounded-sm bg-[#5C8984] px-[8px] py-[6px] text-xs uppercase text-[#fff]">
                  {listing &&
                  listing.commercial_details?.property_purpose &&
                  listing.commercial_details?.property_purpose === "rent"
                    ? "Rental"
                    : "Sale"}
                </span>
                <span className="rounded-sm bg-[#EFFFF3] px-[8px] py-[6px] text-xs font-semibold uppercase text-[#6D6D6D]">
                  {AvailabilityOption}
                </span>
              </div>
              <div className="flex items-start justify-between px-4 pt-3">
                <div className="">
                  <SectionTitle
                    title={`${
                      listing &&
                      listing.commercial_details?.property_purpose &&
                      listing.commercial_details?.property_purpose === "rent"
                        ? `₹ ${formatAbbrevPrice(
                            listing.commercial_details?.monthly_rent,
                            listing.commercial_details?.property_price,
                            listing.commercial_details?.discount_price,
                            listing.commercial_details?.sale_considration
                          )} p.m.`
                        : `₹ ${formatNumber(
                            listing.commercial_details?.discount_price ||
                              listing.commercial_details?.property_price ||
                              listing.commercial_details?.sale_considration
                          )}`
                    }`}
                    className="font-semibold"
                  />
                  <div className="text-xs font-medium text-muted-foreground">
                    {listing &&
                    listing.commercial_details?.property_purpose &&
                    listing.commercial_details?.property_purpose === "rent" ? (
                      <div className="flex items-baseline gap-1">
                        <span>
                          ₹ {formatNumber(listing.commercial_details?.security_amount)}/-
                        </span>
                        <span>S.D.</span>
                      </div>
                    ) : (
                      <span className="text-xs font-medium text-muted-foreground">
                        ₹ {formatNumber(listing.commercial_details?.avg_rate_per_sqft)}
                        /-&nbsp;per sqft
                      </span>
                    )}
                  </div>
                </div>
                <div>
                  <div className="rounded-md bg-[#F3F0F0] px-2 py-1 text-[.65rem] font-medium lg:text-sm">
                    {`${listing?.listing_details?.area ? `CARPET: ${listing?.listing_details?.area} SQFT` : null}`}
                  </div>
                </div>
              </div>
              <div className="mx-4 mt-2 flex justify-between rounded-md bg-[#F3F0F0] py-2">
                <div className="flex flex-col items-center justify-center gap-y-1 px-2">
                  <div className="flex items-center">
                    <Icon name="LuBedDouble" className="h-6 w-6" />
                  </div>

                  <div className="text-center text-xs">
                    {listing?.listing_details?.bhk?.name
                      ? stringToNumber(listing?.listing_details?.bhk?.name)
                      : null}
                    &nbsp; Beds
                  </div>
                </div>
                <div className="flex flex-col items-center justify-center gap-y-1 px-2">
                  <div className="flex items-center">
                    <Icon name="LuBath" className="h-6 w-6" />
                  </div>

                  <div className="text-center text-xs">
                    {listing?.listing_details?.no_of_bathrooms}
                    &nbsp; Baths
                  </div>
                </div>
                <div className="flex flex-col items-center justify-center gap-y-1 px-2">
                  <div className="flex items-center">
                    <Icon name="LuCar" className="h-6 w-6" />
                  </div>

                  <div className="text-center text-xs">
                    {listing?.listing_details?.no_of_parkings}
                    &nbsp; Parks
                  </div>
                </div>
                <div className="flex flex-col items-center justify-center gap-y-1 px-2">
                  <div className="flex items-center">
                    <Icon name="LuSofa" className="h-6 w-6" />
                  </div>

                  <div className="text-center text-xs">
                    {listing?.commercial_details?.furnishing?.name ||
                      missingValueDisplay}
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-between px-4 pb-2 pt-2">
                <div className="flex gap-1 text-xs text-muted-foreground">
                  <span className="">Listed on: </span>
                  <span className="font-semibold text-primary">
                    {listing && listing?.createdAt
                      ? ` ${new Date(listing?.createdAt).toLocaleDateString(
                          "en-US",
                          {
                            day: "2-digit",
                            month: "short",
                            year: "numeric",
                          }
                        )}`
                      : missingValueDisplay}
                  </span>
                </div>
                <div className="flex gap-1 text-xs text-muted-foreground">
                  <span className="">Last Updated: </span>
                  <span className="font-semibold text-primary">
                    {listing && listing?.updatedAt
                      ? ` ${new Date(listing?.updatedAt).toLocaleDateString(
                          "en-US",
                          {
                            day: "2-digit",
                            month: "short",
                            year: "numeric",
                          }
                        )}`
                      : missingValueDisplay}
                  </span>
                </div>
              </div>
              {isAvailable && (
                <>
                  <Separator className="mb-2" />
                  <div className="my-4 flex gap-2 px-4">
                    {!(available_status?.toLowerCase() === "rented") && (
                      <Button
                        variant={"outline"}
                        className="flex w-full flex-col items-center justify-center gap-y-1 px-1 text-xs"
                        onClick={handleMakeOfferClick}
                        disabled={enquiryAction === "offer"}
                      >
                        {/* <Link
                    href="#"
                    
                  > */}
                        {enquiryAction === "offer"
                          ? "Submitting..."
                          : "Make an offer"}
                        {/* </Link> */}
                      </Button>
                    )}
                    {/* {userInfo ? ( */}
                    <DrawerMenu
                      title="Select date and time"
                      contentClassName="max-h-[90vh] "
                      content={() => (
                        <div className="mx-auto w-full max-w-md overflow-auto sm:max-w-full">
                          <RequestVisit
                            particularDay={
                              listing["commercial_details"]["particular_day"] ||
                              null
                            }
                            dayType={
                              listing["commercial_details"]["visit_day"] ||
                              "Everyday"
                            }
                            startTime={
                              new Date(
                                listing["commercial_details"]["start_time"]
                              )
                            }
                            endTime={
                              new Date(
                                listing["commercial_details"]["end_time"]
                              )
                            }
                            onSubmit={handleVisitScheduleSubmit}
                            submitting={enquiryAction === "visit"}
                          />
                        </div>
                      )}
                      isOpen={scheduleDrawer}
                      setIsOpen={setScheduleDrawer}
                    />
                    {/* </DrawerMenu> */}
                    <Button
                      onClick={handleScheduleModal}
                      className="flex w-full flex-col items-center justify-center gap-y-1 bg-black px-1 text-xs text-white"
                      disabled={enquiryAction === "visit"}
                    >
                      {enquiryAction === "visit"
                        ? "Submitting..."
                        : "Request Visit"}
                    </Button>
                    {/* ):(
                  <Button onClick={()=>{
                    router.push('?modal=signIn')
                  }}
                   className="flex flex-col w-full items-center justify-center gap-y-1 px-1 text-xs bg-black text-white">
                   
                      Request Visit
                    
                  </Button>

                )} */}
                  </div>
                </>
              )}
            </div>
          </Section>
          <Section className="desktop hidden pt-5 lg:block">
            <div className="flex items-center justify-between gap-4">
              <div className="w-auto lg:w-3/4">
                <div className="">
                  <div>
                    <div className="flex items-center gap-4">
                      <h1 className="mb-2 font-semibold text-[#000000] md:text-xl lg:text-2xl">
                        {listingName}
                      </h1>
                      {viewed && (
                        <TooltipProvider>
                          <Tooltip>
                            <TooltipTrigger>
                              <Icon
                                name="LuEye"
                                className="h-6 w-6 fill-primary stroke-white stroke-2"
                              />
                            </TooltipTrigger>
                            <TooltipContent>
                              <p>Already Viewed</p>
                            </TooltipContent>
                          </Tooltip>
                        </TooltipProvider>
                      )}
                    </div>
                    <div className="flex w-full items-center justify-between">
                      <div className="flex items-center gap-4">
                        <p className="font-medium text-[#6D6D6D]">
                          {locationDisplay}
                        </p>
                        <span className="rounded-sm bg-[#5C8984] px-[8px] py-[6px] text-xs uppercase text-[#fff]">
                          {listing &&
                          listing.commercial_details?.property_purpose &&
                          listing.commercial_details?.property_purpose ===
                            "rent"
                            ? "Rental"
                            : "Sale"}
                        </span>
                        <span className="rounded-sm bg-[#EFFFF3] px-[8px] py-[6px] text-xs font-semibold uppercase text-[#6D6D6D]">
                          {/* AVAILABLE FROM JAN 24, 2024 */}
                          {listing?.commercial_details?.availablility_status
                            ?.name === "Available"
                            ? AvailabilityOption
                            : listing?.commercial_details?.availablility_status
                                ?.name}
                        </span>
                      </div>
                      <div>
                        <ul className="flex items-center gap-x-4">
                          <li className="w-[76px]">
                            <ShareModal
                              photos={photos[0]}
                              name={listingName}
                              id={listingId}
                              bhk={listing?.listing_details?.bhk?.name}
                              fullUrl={fullUrl}
                              price={SharePrice}
                            >
                              <Button
                                type="button"
                                variant={"ghost"}
                                className="flex items-center p-2 text-sm font-medium text-[#242424] hover:rounded-full hover:bg-[#FAFAF9] hover:shadow-md"
                              >
                                <Icon
                                  name="LuShare2"
                                  className="mr-1 h-4 w-4"
                                />
                                <span>Share</span>
                              </Button>
                            </ShareModal>
                          </li>
                          <li className="w-[111px]">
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
                                  listings &&
                                    listings?.find(
                                      (listing: Record<string, any>) =>
                                        listing._id === listingId
                                    ) &&
                                    "fill-green-500 text-green-500"
                                )}
                              />
                              Compare
                              {listings &&
                                listings?.find(
                                  (listing: Record<string, any>) =>
                                    listing._id === listingId
                                ) &&
                                "d"}
                            </Button>
                          </li>
                          <li className="w-[113px]">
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
                          {/* <li className="w-[113px]">
                          <ShareModal
                              photos={photos[0]}
                              name={listingName}
                              id={listingId}
                              bhk={listing?.listing_details?.bhk?.name}
                              fullUrl={fullUrl}
                              price={SharePrice}
                            >
                              <Button
                                type="button"
                                variant={"ghost"}
                                className="flex items-center p-2 text-sm font-medium text-[#242424] hover:rounded-full hover:bg-[#FAFAF9] hover:shadow-md"
                              >
                                <Icon name="LuShare" className="mr-1 h-4 w-4" />
                                <span>Share</span>
                              </Button>
                            </ShareModal>
                          </li> */}
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="w-auto lg:w-1/4">
                <div className="flex justify-end">
                  <div className="text-right">
                    <h1 className="mb-1 text-xl font-semibold text-[#000000]">
                      {listing &&
                      listing.commercial_details?.property_purpose &&
                      listing.commercial_details?.property_purpose === "rent"
                        ? `₹ ${formatAbbrevPrice(
                            listing.commercial_details?.monthly_rent,
                            listing.commercial_details?.property_price,
                            listing.commercial_details?.discount_price,
                            listing.commercial_details?.sale_considration
                          )} p.m.`
                        : `₹ ${formatNumber(
                            listing.commercial_details?.discount_price ||
                              listing.commercial_details?.property_price ||
                              listing.commercial_details?.sale_considration
                          )}`}
                    </h1>
                    <div className="text-xs font-medium text-[#6D6D6D]">
                      {listing &&
                      listing.commercial_details?.property_purpose &&
                      listing.commercial_details?.property_purpose ===
                        "rent" ? (
                        <span>
                          <strong>
                            {listing.commercial_details?.security_amount
                              ? `₹ ${formatNumber(listing.commercial_details?.security_amount)}/-`
                              : ""}
                          </strong>
                          &nbsp;S.D.
                        </span>
                      ) : (
                        <span>
                          <strong>₹ {formatNumber(listing.commercial_details?.avg_rate_per_sqft)}/-</strong>
                          &nbsp;per sqft
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Section>
          <Section className="pt-0 lg:pt-5">
            <div className="lg:flex lg:justify-between lg:gap-4">
              <div className="hidden lg:block lg:w-3/4">
                <div className="grid h-full grid-cols-1">
                  <Tabs defaultValue="Photos" className="">
                    <TabsList
                      className={cn(
                        "border-md relative grid bg-transparent p-0",
                        desktopTabCount === 1
                          ? desktopMediaTabsClass
                          : cn("border", desktopTabsGridClass)
                      )}
                    >
                      <TabsTrigger
                        value="Photos"
                        className={cn(
                          "flex h-9 gap-2 border border-transparent bg-transparent font-medium text-[#6D6D6D] data-[state=active]:bg-[#000000] data-[state=active]:font-semibold data-[state=active]:text-[#fff] data-[state=active]:shadow-none md:text-sm",
                          desktopMediaTriggerClass
                        )}
                      >
                        <Icon name="FaPhotoVideo" className="" />
                        <span>Photos</span>
                      </TabsTrigger>
                      {hasVideo && (
                        <TabsTrigger
                          value="Videos"
                          className={cn(
                            "flex h-9 gap-2 border-l border-border bg-transparent font-medium text-[#6D6D6D] data-[state=active]:bg-[#000000] data-[state=active]:font-semibold data-[state=active]:text-[#fff] data-[state=active]:shadow-none md:text-sm",
                            desktopMediaTriggerClass
                          )}
                        >
                          <Icon name="LuVideo" />
                          <span>Video</span>
                        </TabsTrigger>
                      )}
                      {hasVRTour && (
                        <TabsTrigger
                          value="VR-tour"
                          className={cn(
                            "flex h-9 gap-2 border-l border-border bg-transparent font-medium text-[#6D6D6D] data-[state=active]:bg-[#000000] data-[state=active]:font-semibold data-[state=active]:text-[#fff] data-[state=active]:shadow-none md:text-sm",
                            desktopMediaTriggerClass
                          )}
                        >
                          <Icon name="FaVimeoSquare" />
                          <span>VR tour</span>
                        </TabsTrigger>
                      )}
                      {hasComplexImages && (
                        <TabsTrigger
                          value="complex"
                          className={cn(
                            "flex h-9 gap-2 border-l border-border bg-transparent font-medium text-[#6D6D6D] data-[state=active]:bg-[#000000] data-[state=active]:font-semibold data-[state=active]:text-[#fff] data-[state=active]:shadow-none md:text-sm",
                            desktopMediaTriggerClass
                          )}
                        >
                          <Icon name="LuBuilding" /> <span>Complex</span>
                        </TabsTrigger>
                      )}
                      {hasPlans && (
                        <TabsTrigger
                          value="Plans"
                          className={cn(
                            "flex h-9 gap-2 border-l border-border bg-transparent font-medium text-[#6D6D6D] data-[state=active]:bg-[#000000] data-[state=active]:font-semibold data-[state=active]:text-[#fff] data-[state=active]:shadow-none md:text-sm",
                            desktopMediaTriggerClass
                          )}
                        >
                          <Icon name="LuLayoutGrid" />
                          <span>Plans</span>
                        </TabsTrigger>
                      )}
                    </TabsList>
                    <TabsContent value="Photos" className="">
                      <CarouselProjectDetails
                        slides={
                          photos
                            ? photos.filter(
                                (item: any) => item.url != undefined
                              )
                            : []
                        }
                        options={OPTIONS}
                      />
                    </TabsContent>
                    {hasVideo && (
                      <TabsContent value="Videos">
                        <div className="grid h-full w-full grid-cols-1">
                          {isYouTubeVideo ? (
                            <iframe
                              src={`https://www.youtube.com/embed/${listing && isYouTubeVideo}`}
                              name="TOUR NAME"
                              width="100%"
                              height="100%"
                              allow="fullscreen; accelerometer; gyroscope; magnetometer; vr"
                            ></iframe>
                          ) : (
                            video && (
                              <video
                                controls
                                src={`https://cdn.rezide.in/images/${listing && video}.mp4`}
                                width="100%"
                                height="100%"
                                className="max-h-[500px] object-contain"
                              ></video>
                            )
                          )}
                        </div>
                      </TabsContent>
                    )}
                    {hasVRTour && (
                      <TabsContent value="VR-tour">
                        <iframe
                          src={`${vrTour}`}
                          name="TOUR NAME"
                          width="100%"
                          height="100%"
                          allow="fullscreen; accelerometer; gyroscope; magnetometer; vr"
                          style={{ height: "700px" }}
                        ></iframe>
                      </TabsContent>
                    )}
                    {hasComplexImages && (
                      <TabsContent value="complex">
                        <CarouselProjectDetails
                          slides={complexSlides}
                          options={OPTIONS}
                        />
                      </TabsContent>
                    )}
                    {hasPlans && (
                      <TabsContent value="Plans">
                        <CarouselProjectDetails
                          slides={
                            listing && plansImages
                              ? plansImages.filter(
                                  (item) =>
                                    item.url != undefined && item.url != null
                                )
                              : []
                          }
                          options={OPTIONS}
                        />
                      </TabsContent>
                    )}
                  </Tabs>
                </div>
              </div>
              <div id="key" className={cn("block pt-4 lg:hidden lg:pt-0")}>
                <div className="mb-2 block p-2 lg:hidden">
                  <SectionTitle
                    title="Key Features"
                    className="text-sm uppercase"
                  />
                </div>
                <Card className="shadow-md before:blur-3xl">
                  <CardContent>
                    <ul className="list-none space-y-2.5 pr-5 pt-4">
                          {listing &&
                        listing["key_features"] &&
                        listing["key_features"].length > 0 &&
                        listing["key_features"].map(
                          (item: any, index: number) => (
                            <li
                              key={index}
                              className="flex gap-2 text-sm font-normal text-[#242424]"
                            >
                              <Icon
                                name="LuMinus"
                                className="h-4 w-4 fill-black"
                              />
                              <span>
                                {normalizeFeatureText(
                                  item,
                                  listing?.commercial_details?.property_purpose
                                )}
                              </span>
                            </li>
                          )
                        )}
                    </ul>
                  </CardContent>
                </Card>
              </div>
              <div id="visit" className={cn("block pt-4 lg:hidden lg:pt-0")}>
                <div className="mb-2 block p-2 lg:hidden">
                  <SectionTitle
                    title="Visit Details"
                    className="text-sm uppercase"
                  />
                </div>
                <Card className="shadow-md before:blur-3xl">
                  <CardContent>
                    <div className="my-5 grid grid-cols-2 gap-4">
                      <div className="border-b border-[#BDBDBD]">
                        <h3 className="mb-2 text-sm font-normal text-[#6D6D6D] md:text-sm">
                          Available From
                        </h3>
                        <p className="text-sm font-normal text-[#242424]">
                          {listing &&
                          listing["commercial_details"]["available_from"]
                            ? `${new Date(
                                listing["commercial_details"]["available_from"]
                              ).toLocaleDateString("en-US", {
                                day: "2-digit",
                                month: "short",
                                year: "numeric",
                              })}`
                            : missingValueDisplay}
                        </p>
                      </div>
                      <div className="border-b border-[#BDBDBD]">
                        <h3 className="mb-2 text-sm font-normal text-[#6D6D6D] md:text-sm">
                          Visit Days
                        </h3>
                        <p className="text-sm font-normal text-[#242424]">
                          {listing &&
                          listing["commercial_details"]["visit_day"] !=
                            "Particular Day"
                            ? listing["commercial_details"]["visit_day"]
                            : listing["commercial_details"]["particular_day"] ||
                                listing["commercial_details"]["visit_day"] ==
                                  null ||
                                listing["commercial_details"]["visit_day"] == ""
                              ? "Everyday"
                              : listing["commercial_details"]["visit_day"]}
                        </p>
                      </div>
                      <div className="border-b border-[#BDBDBD]">
                        <h3 className="mb-2 text-sm font-normal text-[#6D6D6D] md:text-sm">
                          Visit Timings
                        </h3>
                        <p className="text-sm font-normal text-[#242424]">
                          {listing &&
                          listing["commercial_details"]["start_time"]
                            ? `${new Date(
                                listing["commercial_details"]["start_time"]
                              ).toLocaleString("en-US", {
                                hour: "2-digit",
                                minute: "2-digit",
                                hour12: true,
                              })}`.replace(":00", "")
                            : ""}{" "}
                          -{" "}
                          {listing && listing["commercial_details"]["end_time"]
                            ? `${new Date(
                                listing["commercial_details"]["end_time"]
                              ).toLocaleString("en-US", {
                                hour: "2-digit",
                                minute: "2-digit",
                                hour12: true,
                              })}`.replace(":00", "")
                            : ""}{" "}
                        </p>
                      </div>
                      <div className="border-b border-[#BDBDBD]">
                        <h3 className="mb-2 text-sm font-normal text-[#6D6D6D] md:text-sm">
                          Showing Status
                        </h3>
                        <p className="text-sm font-normal text-[#242424]">
                          {listing &&
                            listing["commercial_details"][
                              "current_occupation_status"
                            ]}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
              <div className="w-auto lg:w-1/4">
                <div className="grid h-full grid-cols-1 gap-3">
                  <Card className="hidden items-center rounded-xl border border-[#BDBDBD] bg-[#FAFAF9] p-4 lg:grid">
                    <div className="flex items-center justify-between">
                      <h2 className="text-base font-semibold uppercase text-[#000000]">
                        Key features
                      </h2>
                      {/* {!userInfo ? (
                        <Link
                        href={'?modal=signIn'}
                        type="button"
                        className="flex items-center rounded  gap-1 p-2 text-sm bg-gray-100 border border-gray-300 text-[#242424]"
                        // onClick={handleClick}
                        // disabled={downloading}
                      >
                        <Icon name="MdPictureAsPdf" />
                        <span>
                          {downloading ? "Downloading..." : "Brochure"}
                        </span>
                      </Link>
                      ):( */}

                      <Button
                        variant="outline"
                        className="flex gap-2 bg-[#fff] text-xs"
                        onClick={handleDownloadBtn}
                        disabled={downloading}
                      >
                        <Icon name="MdPictureAsPdf" />
                        <span>
                          {downloading ? "Downloading..." : "Brochure"}
                        </span>
                      </Button>
                      {/* )} */}

                      {/* <Button
                        variant="outline"
                        className=" flex gap-2 bg-[#fff] text-xs"
                        onClick={handleClick}
                        disabled={downloading}
                      >
                        <Icon name="MdPictureAsPdf" />
                        <span>
                          {downloading ? "Downloading..." : "Brochure"}
                        </span>
                      </Button> */}
                    </div>
                    <Separator className="mt-4" />
                    <div className="mt-5 h-[200px]">
                      <ScrollArea className="h-[200px]">
                        <ul className="list-none space-y-2.5 pr-5">
                          {listing &&
                            listing["key_features"] &&
                            listing["key_features"].length > 0 &&
                            listing["key_features"].map(
                              (item: any, index: number) => (
                                <li
                                  key={index}
                                  className="flex gap-2 text-sm font-normal text-[#242424]"
                                >
                                  <Icon
                                    name="LuMinus"
                                    className="h-4 w-4 fill-black"
                                  />
                                  <span>
                                    {normalizeFeatureText(
                                      item,
                                      listing?.commercial_details
                                        ?.property_purpose
                                    )}
                                  </span>
                                </li>
                              )
                            )}
                        </ul>
                      </ScrollArea>
                    </div>
                    <Separator className="my-4" />
                    <div className="flex items-center justify-between">
                      <div className="grid text-sm text-muted-foreground">
                        <span className="flex justify-start">Listing Date</span>
                        <span className="flex justify-start font-semibold text-primary">
                          {listing && listing?.createdAt
                            ? `${new Date(
                                listing?.createdAt
                              ).toLocaleDateString("en-US", {
                                day: "2-digit",
                                month: "short",
                                year: "numeric",
                              })}`
                            : missingValueDisplay}
                        </span>
                      </div>
                      <div className="grid justify-end gap-x-2 text-sm text-muted-foreground">
                        <span className="flex justify-end">Last Updated</span>
                        <span className="flex justify-end font-semibold text-primary">
                          {listing && listing?.updatedAt
                            ? `${new Date(
                                listing?.updatedAt
                              ).toLocaleDateString("en-US", {
                                day: "2-digit",
                                month: "short",
                                year: "numeric",
                              })}`
                            : missingValueDisplay}
                        </span>
                      </div>
                    </div>
                  </Card>
                  <Card className="hidden items-end rounded-xl border border-[#BDBDBD] bg-[#FAFAF9] p-4 lg:grid">
                    <h2 className="text-base font-semibold uppercase text-[#000000]">
                      Visit Details 
                    </h2>
                    <div className="my-5 grid grid-cols-2 gap-4">
                      <div className="border-b border-[#BDBDBD]">
                        <h3 className="mb-2 text-sm font-normal text-[#6D6D6D] md:text-sm">
                          Available From
                        </h3>
                        <p className="text-sm font-normal text-[#242424]">
                          {listing &&
                          listing["commercial_details"]["available_from"]
                            ? `${new Date(
                                listing["commercial_details"]["available_from"]
                              ).toLocaleDateString("en-US", {
                                day: "2-digit",
                                month: "short",
                                year: "numeric",
                              })}`
                            : missingValueDisplay}
                        </p>
                      </div>
                      <div className="border-b border-[#1f1515]">
                        <h3 className="mb-2 text-sm font-normal text-[#6D6D6D] md:text-sm">
                          Visit Days
                        </h3>
                        <p className="text-sm font-normal text-[#242424]">
                          {listing &&
                          listing["commercial_details"]["visit_day"] !=
                            "Particular Day"
                            ? listing["commercial_details"]["visit_day"]
                            : listing["commercial_details"]["particular_day"]}
                        </p>
                      </div>
                      <div className="border-b border-[#BDBDBD]">
                        <h3 className="mb-2 text-sm font-normal text-[#6D6D6D] md:text-sm">
                          Visit Timings
                        </h3>
                        <p className="text-sm font-normal text-[#242424]">
                          {listing &&
                          listing["commercial_details"]["start_time"]
                            ? `${new Date(
                                listing["commercial_details"]["start_time"]
                              ).toLocaleString("en-US", {
                                hour: "2-digit",
                                minute: "2-digit",
                                hour12: true,
                              })}`.replace(":00", "")
                            : ""}{" "}
                          -{" "}
                          {listing && listing["commercial_details"]["end_time"]
                            ? `${new Date(
                                listing["commercial_details"]["end_time"]
                              ).toLocaleString("en-US", {
                                hour: "2-digit",
                                minute: "2-digit",
                                hour12: true,
                              })}`.replace(":00", "")
                            : ""}{" "}
                        </p>
                      </div>
                      <div className="border-b border-[#BDBDBD]">
                        <h3 className="mb-2 text-sm font-normal text-[#6D6D6D] md:text-sm">
                          Showing Status
                        </h3>
                        <p className="text-sm font-normal text-[#242424]">
                          {listing &&
                            listing["commercial_details"][
                              "current_occupation_status"
                            ]}
                        </p>
                      </div>
                    </div>
                    {isAvailable && (
                      <div className="flex items-center gap-4">
                        {!(available_status?.toLowerCase() === "rented") && (
                          <Button
                            variant="outline"
                            className="hidden w-full bg-[#fff] text-xs lg:flex"
                            onClick={handleMakeOfferClick}
                            disabled={enquiryAction === "offer"}
                          >
                            {enquiryAction === "offer"
                              ? "Submitting..."
                              : "Make an offer"}
                          </Button>
                        )}

                        {/* {userInfo?(
                        <>
                        <ScheduleModal dayType={listing['commercial_details']['visit_day']||"Everyday"} particularDay={listing['commercial_details']['particular_day']||null} startTime={new Date(listing['commercial_details']['start_time'])} endTime={new Date(listing['commercial_details']['end_time'])}>
                        <Button
                          variant="outline"
                          className="hidden w-full bg-[#fff] text-xs lg:flex"
                        >
                          Request Visit
                        </Button>
                      </ScheduleModal>
                        </>
                      ):( */}
                        <>
                          <Button
                            variant="outline"
                            onClick={handleScheduleModal}
                            className="hidden w-full bg-[#fff] text-xs lg:flex"
                            disabled={enquiryAction === "visit"}
                          >
                            {enquiryAction === "visit"
                              ? "Submitting..."
                              : "Request Visit"}
                          </Button>
                        </>

                        <ScheduleModal
                          open={scheduleModal}
                          setOpen={setScheduleModal}
                          dayType={
                            listing["commercial_details"]["visit_day"] ||
                            "Everyday"
                          }
                          particularDay={
                            listing["commercial_details"]["particular_day"] ||
                            null
                          }
                          startTime={
                            new Date(
                              listing["commercial_details"]["start_time"]
                            )
                          }
                          endTime={
                            new Date(listing["commercial_details"]["end_time"])
                          }
                          onSubmit={handleVisitScheduleSubmit}
                          submitting={enquiryAction === "visit"}
                        />
                        {/* <Button
                          variant="outline"
                          className="hidden w-full bg-[#fff] text-xs lg:flex"
                        >
                          Request Visit
                        </Button> */}

                        {/* )} */}

                        {/* <ScheduleModal startTime={new Date(listing['commercial_details']['start_time'])} endTime={new Date(listing['commercial_details']['end_time'])}>
                        <Button
                          variant="outline"
                          className="hidden w-full bg-[#fff] text-xs lg:flex"
                        >
                          Request Visit
                        </Button>
                      </ScheduleModal> */}
                      </div>
                    )}
                  </Card>
                  <div id="brokers" className={cn("pt-4 lg:pt-0")}>
                    <Card className="block rounded-xl bg-[#FAFAF9] shadow-md before:blur-3xl lg:hidden">
                      <CardHeader className="p-3">
                        <CardTitle>
                          <div className="flex items-center justify-between">
                            <div className="flex gap-4">
                              <div>
                                <Avatar>
                                  {brokerImage ? (
                                    <Image
                                      src={brokerImage}
                                      alt=""
                                      fill
                                      priority
                                      crossOrigin="anonymous"
                                      className="h-full w-full object-cover"
                                    />
                                  ) : (
                                    <AvatarFallback>
                                      {broker &&
                                      broker.agent !== null &&
                                      broker.agent !== undefined
                                        ? `${broker?.agent?.fname.charAt(
                                            0
                                          )}${broker?.agent?.lname.charAt(0)}`
                                        : `${broker?.manager?.fname.charAt(
                                            0
                                          )}${broker?.manager?.lname.charAt(0)}`}
                                    </AvatarFallback>
                                  )}
                                </Avatar>
                              </div>
                              <div>
                                <h3 className="text-base font-semibold text-[#242424]">
                                  {broker &&
                                  broker.agent !== null &&
                                  broker.agent !== undefined
                                    ? `${(broker?.agent?.salutation?.label || "") + " " + broker?.agent?.fname + " " + broker?.agent?.lname}`
                                    : `${(broker?.manager?.salutation?.label || "") + " " + broker?.manager?.fname + " " + broker?.manager?.lname}`}
                                </h3>
                              <p className="text-xs font-medium text-[#6D6D6D]">
                              {listingData?.firm_name ?? "-"}
                            </p>
                          </div>
                        </div>
                          </div>
                        </CardTitle>
                      </CardHeader>
                      <BrokerForm
                        firstname={`${userInfo ? userInfo?.data?.firstname : ``}`}
                        lastname={`${userInfo ? userInfo?.data?.lastname : ``}`}
                        phone={`${userInfo ? userInfo?.data?.phone : ``}`}
                        agentEmail={brokerEmail}
                        firm_id={brokerFirmId}
                        listing_id={listingData._id}
                        broker_id={brokerContactId}
                      />
                    </Card>
                  </div>
                </div>
              </div>
            </div>
          </Section>
          <Section className="pt-0 lg:pt-10">
            <div className="lg:flex lg:justify-between lg:gap-4">
              <div className="hidden lg:block lg:w-3/4">
                <Tabs defaultValue="Property" className="">
                  <div className="grid h-full w-full grid-cols-1 gap-4">
                    <Tabs defaultValue="property" className="">
                      <TabsList
                        className={cn(
                          "border-md relative grid border bg-transparent p-0",
                          propertyTabsGridClass
                        )}
                      >
                        <TabsTrigger
                          value="property"
                          className="flex h-9 gap-2 border border-transparent bg-transparent px-[20px] py-[8px] font-medium text-[#6D6D6D] data-[state=active]:bg-[#000000] data-[state=active]:font-semibold data-[state=active]:text-[#fff] data-[state=active]:shadow-none md:text-sm"
                        >
                          {listing &&
                          listing.listing_details?.unit_no?.combineWith ? (
                            <DropdownMenu>
                              <DropdownMenuTrigger asChild>
                                <div className="flex w-full cursor-pointer items-center justify-center gap-1">
                                  <span>Property</span>
                                  <Icon name="LuChevronDown" />
                                </div>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent className="w-40">
                                <TabsTrigger
                                  value="property"
                                  className="flex h-9 gap-2 border border-transparent bg-transparent font-medium text-[#6D6D6D] data-[state=active]:bg-[#000000] data-[state=active]:font-semibold data-[state=active]:text-[#fff] data-[state=active]:shadow-none md:w-full md:px-[5px] md:py-[8px] md:text-sm"
                                >
                                  {selectedConfiguration?.config_name ||
                                    "Property"}
                                </TabsTrigger>
                                {combineWidth &&
                                  combineWidth.map(
                                    (item: any, index: number) => (
                                      <TabsTrigger
                                        key={index}
                                        value={
                                          configuration[item.data.config_id]
                                            ?.config_name
                                        }
                                        className="flex h-9 gap-2 border border-transparent bg-transparent font-medium text-[#6D6D6D] data-[state=active]:bg-[#000000] data-[state=active]:font-semibold data-[state=active]:text-[#fff] data-[state=active]:shadow-none md:w-full md:px-[5px] md:py-[8px] md:text-sm"
                                      >
                                        {
                                          configuration[item.data.config_id]
                                            ?.config_name
                                        }
                                      </TabsTrigger>
                                    )
                                  )}
                              </DropdownMenuContent>
                            </DropdownMenu>
                          ) : (
                            <span>Property Details</span>
                          )}
                        </TabsTrigger>
                        {hasDimensions && (
                          <TabsTrigger
                            value="dimensions"
                            className="flex h-9 gap-2 border border-transparent bg-transparent px-[20px] py-[8px] font-medium text-[#6D6D6D] data-[state=active]:bg-[#000000] data-[state=active]:font-semibold data-[state=active]:text-[#fff] data-[state=active]:shadow-none md:text-sm"
                          >
                            {listing &&
                            listing.listing_details.unit_no.combineWith ? (
                              <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                  <div className="flex w-full cursor-pointer items-center justify-center gap-1">
                                    <span>Dimensions</span>
                                    <Icon name="LuChevronDown" />
                                  </div>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent className="w-40">
                                  <TabsTrigger
                                    value="dimensions"
                                    className="flex h-9 gap-2 border border-transparent bg-transparent font-medium text-[#6D6D6D] data-[state=active]:bg-[#000000] data-[state=active]:font-semibold data-[state=active]:text-[#fff] data-[state=active]:shadow-none md:w-full md:px-[5px] md:py-[8px] md:text-sm"
                                  >
                                    {
                                      configuration[
                                        listing.listing_details.unit_no
                                          .config_id
                                      ].config_name
                                    }
                                  </TabsTrigger>
                                  {combineWidth &&
                                    combineWidth.map(
                                      (item: any, index: number) => (
                                        <TabsTrigger
                                          key={index}
                                          value={`dimensions-${index}`}
                                          className="flex h-9 gap-2 border border-transparent bg-transparent font-medium text-[#6D6D6D] data-[state=active]:bg-[#000000] data-[state=active]:font-semibold data-[state=active]:text-[#fff] data-[state=active]:shadow-none md:w-full md:px-[5px] md:py-[8px] md:text-sm"
                                        >
                                          {
                                            configuration[item.data.config_id]
                                              ?.config_name
                                          }
                                        </TabsTrigger>
                                      )
                                    )}
                                </DropdownMenuContent>
                              </DropdownMenu>
                            ) : (
                              <span>Dimensions</span>
                            )}
                          </TabsTrigger>
                        )}
                        {hasAmenities && (
                          <TabsTrigger
                            value="amenities"
                            className="flex h-9 gap-2 border-l border-border bg-transparent px-[20px] py-[8px] font-medium text-[#6D6D6D] data-[state=active]:bg-[#000000] data-[state=active]:font-semibold data-[state=active]:text-[#fff] data-[state=active]:shadow-none md:text-sm"
                          >
                            Amenities
                          </TabsTrigger>
                        )}
                        {!projectHide && hasProjectDetails && (
                          <TabsTrigger
                            value="project"
                            className="flex h-9 gap-2 border-l border-border bg-transparent px-[20px] py-[8px] font-medium text-[#6D6D6D] data-[state=active]:bg-[#000000] data-[state=active]:font-semibold data-[state=active]:text-[#fff] data-[state=active]:shadow-none md:text-sm"
                          >
                            Project
                          </TabsTrigger>
                        )}
                        {hasLocality && (
                          <TabsTrigger
                            value="locality"
                            className="flex h-9 gap-2 border-l border-border bg-transparent px-[20px] py-[8px] font-medium text-[#6D6D6D] data-[state=active]:bg-[#000000] data-[state=active]:font-semibold data-[state=active]:text-[#fff] data-[state=active]:shadow-none md:text-sm"
                          >
                            Locality
                          </TabsTrigger>
                        )}
                      </TabsList>
                      <TabsContent value="property">
                        <PropertyCard
                          data={listing}
                          configuration={
                            configuration[
                              listing.listing_details?.unit_no?.config_id
                            ]
                          }
                        />
                      </TabsContent>
                      {combineWidth &&
                        combineWidth.map((item: any, index: number) => (
                          <TabsContent
                            value={getConfigurationName(item.data.config_id)}
                            key={index}
                          >
                            <PropertyCard
                              data={listing}
                              configuration={getConfigurationById(
                                item.data.config_id
                              )}
                            />
                          </TabsContent>
                        ))}
                      {hasDimensions && (
                        <>
                          <TabsContent value="dimensions">
                            <DimensionCard
                              data={listing}
                              configuration={
                                configuration[
                                  listing.listing_details?.unit_no?.config_id
                                ]
                              }
                            />
                          </TabsContent>
                          {combineWidth &&
                            combineWidth.map((item: any, index: number) => (
                              <TabsContent
                                value={`dimensions-${index}`}
                                key={index}
                              >
                                <DimensionCard
                                  data={listing}
                                  configuration={
                                    configuration[item.data.config_id]
                                  }
                                />
                              </TabsContent>
                            ))}
                        </>
                      )}
                      {hasAmenities && (
                        <TabsContent value="amenities">
                          <AmenitiesCard data={listing} />
                        </TabsContent>
                      )}
                      {!projectHide && hasProjectDetails && (
                        <TabsContent value="project">
                          <ProjectTabCard data={listing} />
                        </TabsContent>
                      )}
                      {hasLocality && (
                        <TabsContent value="locality">
                          <LocalityCard data={listing} />
                        </TabsContent>
                      )}
                    </Tabs>
                  </div>
                </Tabs>
              </div>
              <div className="grid w-auto grid-cols-1 gap-4 pt-4 lg:w-1/4 lg:pt-0">
                {!projectHide && hasProjectDetails && (
                  <div className="hidden lg:block">
                    <div className="block p-2 lg:hidden">
                      <SectionTitle
                        title="About Project"
                        className="text-sm uppercase"
                      />
                    </div>
                    <ProjectCard2
                      data={
                        listing && listing.listing_details?.project
                          ? listing.listing_details?.project
                          : ``
                      }
                      show={true}
                    />
                  </div>
                )}

                <Card className="hidden h-fit rounded-xl bg-[#FAFAF9] lg:block">
                  <CardHeader className="p-3">
                    <CardTitle>
                      <div className="flex items-center justify-between">
                        <div className="flex gap-4">
                          <div>
                            <Avatar>
                              {brokerImage ? (
                                <Image
                                  src={brokerImage}
                                  alt=""
                                  fill
                                  priority
                                  crossOrigin="anonymous"
                                  className="h-full w-full object-cover"
                                />
                              ) : (
                                <AvatarFallback>
                                  {broker &&
                                  broker.agent !== null &&
                                  broker.agent !== undefined
                                    ? `${broker?.agent?.fname.charAt(
                                        0
                                      )}${broker?.agent?.lname.charAt(0)}`
                                    : `${broker?.manager?.fname.charAt(
                                        0
                                      )}${broker?.manager?.lname.charAt(0)}`}
                                </AvatarFallback>
                              )}
                            </Avatar>
                          </div>
                          <div>
                            <h3 className="text-base font-semibold text-[#242424]">
                              {broker &&
                              broker.agent !== null &&
                              broker.agent !== undefined
                                ? `${(broker?.agent?.salutation?.label || "") + " " + broker?.agent?.fname + " " + broker?.agent?.lname}`
                                : `${(broker?.manager?.salutation?.label || "") + " " + broker?.manager?.fname + " " + broker?.manager?.lname}`}
                            </h3>
                              <p className="text-xs font-medium text-[#6D6D6D]">
                              {listingData?.firm_name ?? "-"}
                            </p>
                          </div>
                        </div>
                      </div>
                    </CardTitle>
                  </CardHeader>
                  <BrokerForm
                    firstname={`${userInfo ? userInfo?.data?.firstname : ``}`}
                    lastname={`${userInfo ? userInfo?.data?.lastname : ``}`}
                    phone={`${userInfo ? userInfo?.data?.phone : ``}`}
                    agentEmail={brokerEmail}
                    firm_id={brokerFirmId}
                    listing_id={listing._id}
                    broker_id={brokerContactId}
                  />
                </Card>
              </div>
            </div>
          </Section>
          <div
            id="property"
            className={cn(
              "container mx-auto block px-2 pt-4 md:px-8 lg:hidden lg:pt-0"
            )}
          >
            <div className="block p-2 lg:hidden">
              <SectionTitle
                title="Property Detail"
                className="text-sm uppercase"
              />
            </div>
            {/* ------------condition here--- */}
            {listing?.listing_details?.unit_no?.combineWith ? (
              <Tabs defaultValue="Property" className="">
                <ScrollArea className="w-[300px]">
                  <TabsList className="flex justify-start overflow-hidden rounded-none border-b border-[#BDBDBD] bg-transparent">
                    <TabsTrigger
                      value="Property"
                      className="flex h-9 gap-2 rounded-none border-b border-transparent bg-transparent font-medium text-[#6D6D6D] data-[state=active]:border-b data-[state=active]:border-[#000000] data-[state=active]:bg-transparent data-[state=active]:font-semibold data-[state=active]:text-[#000000] data-[state=active]:shadow-none md:px-[5px] md:py-[8px] md:text-sm"
                    >
                      {selectedConfiguration?.config_name || "Property"}
                    </TabsTrigger>
                    {combineWidth &&
                      combineWidth.map((item: any, index: number) => (
                        <TabsTrigger
                          key={index}
                          value={
                            configuration[item.data.config_id]?.config_name
                          }
                          className="flex h-9 gap-2 rounded-none border-b border-transparent bg-transparent font-medium text-[#6D6D6D] data-[state=active]:border-b data-[state=active]:border-[#000000] data-[state=active]:bg-transparent data-[state=active]:font-semibold data-[state=active]:text-[#000000] data-[state=active]:shadow-none md:px-[5px] md:py-[8px] md:text-sm"
                        >
                          {configuration[item.data.config_id]?.config_name}
                        </TabsTrigger>
                      ))}
                  </TabsList>
                  <ScrollBar orientation="horizontal" />
                </ScrollArea>
                <TabsContent value="Property">
                  <PropertyCard
                    data={listing}
                    configuration={selectedConfiguration}
                  />
                </TabsContent>
                {combineWidth &&
                  combineWidth.map((item: any, index: number) => (
                    <TabsContent
                      value={configuration[item.data.config_id]?.config_name}
                      key={index}
                    >
                      <PropertyCard
                        data={listing}
                        configuration={configuration[item.data.config_id]}
                      />
                    </TabsContent>
                  ))}
              </Tabs>
            ) : (
              <PropertyCard
                className=""
                data={listing}
                configuration={selectedConfiguration}
              />
            )}
            {/* ------------close condition here--- */}
          </div>
          {hasDimensions && (
            <div
              id="dimensions"
              className={cn(
                "container mx-auto block px-2 pt-4 md:px-8 lg:hidden lg:pt-0"
              )}
            >
              <div className="block p-2 lg:hidden">
                <SectionTitle
                  title="Room Dimensions"
                  className="text-sm uppercase"
                />
              </div>
              {/* ------------condition here--- */}
              {listing?.listing_details?.unit_no?.combineWith ? (
                <Tabs defaultValue="Dimensions" className="">
                  <ScrollArea className="w-[300px]">
                    <TabsList className="flex justify-start overflow-hidden rounded-none border-b border-[#BDBDBD] bg-transparent">
                      <TabsTrigger
                        value="Dimensions"
                        className="flex h-9 gap-2 rounded-none border-b border-transparent bg-transparent font-medium text-[#6D6D6D] data-[state=active]:border-b data-[state=active]:border-[#000000] data-[state=active]:bg-transparent data-[state=active]:font-semibold data-[state=active]:text-[#000000] data-[state=active]:shadow-none md:px-[5px] md:py-[8px] md:text-sm"
                      >
                        {selectedConfiguration?.config_name || "Dimensions"}
                      </TabsTrigger>
                      {combineWidth &&
                        combineWidth.map((item: any, index: number) => (
                          <TabsTrigger
                            key={index}
                            value={getConfigurationName(item.data.config_id)}
                            className="flex h-9 gap-2 rounded-none border-b border-transparent bg-transparent font-medium text-[#6D6D6D] data-[state=active]:border-b data-[state=active]:border-[#000000] data-[state=active]:bg-transparent data-[state=active]:font-semibold data-[state=active]:text-[#000000] data-[state=active]:shadow-none md:px-[5px] md:py-[8px] md:text-sm"
                          >
                            {getConfigurationName(item.data.config_id)}
                          </TabsTrigger>
                        ))}
                    </TabsList>
                    <ScrollBar orientation="horizontal" />
                  </ScrollArea>
                  <TabsContent value="Dimensions">
                    <DimensionCard
                      data={listing}
                      configuration={selectedConfiguration}
                    />
                  </TabsContent>
                  {combineWidth &&
                    combineWidth.map((item: any, index: number) => (
                      <TabsContent
                        value={getConfigurationName(item.data.config_id)}
                        key={index}
                      >
                        <div>
                          <DimensionCard
                            data={listing}
                            configuration={getConfigurationById(
                              item.data.config_id
                            )}
                          />
                        </div>
                      </TabsContent>
                    ))}
                </Tabs>
              ) : (
                <DimensionCard
                  data={listing}
                  configuration={selectedConfiguration}
                />
              )}
              {/* ------------close condition here--- */}
            </div>
          )}
          {hasAmenities && (
            <div
              id="amenities"
              className={cn(
                "container mx-auto block px-2 pt-4 md:px-8 lg:hidden lg:pt-0"
              )}
            >
              <div className="block p-2 lg:hidden">
                <SectionTitle title="Amenities" className="text-sm uppercase" />
              </div>
              <AmenitiesCard data={listing} />
            </div>
          )}
          {/* <Link href={} target="_blank" className="" > */}
          {!projectHide && hasProjectDetails && (
            <>
              <div
                id="project"
                className={cn(
                  "container mx-auto block px-2 pt-4 md:px-8 lg:hidden lg:pt-0"
                )}
              >
                <div className="block p-2 lg:hidden">
                  <SectionTitle title="Project" className="text-sm uppercase" />
                </div>
                <ProjectTabCard
                  data={listing}
                  link={
                    listing && listing.listing_details?.project
                      ? `/project/${listing.listing_details?.project?._id}`
                      : ""
                  }
                />
              </div>
            </>
          )}

          {/* </Link> */}
          {hasLocality && (
            <div
              id="neighborhood"
              className={cn(
                "container mx-auto block px-2 pt-4 md:px-8 lg:hidden lg:pt-0"
              )}
            >
              <div className="block p-2 lg:hidden">
                <SectionTitle title="Locality" className="text-sm uppercase" />
              </div>
              <LocalityCard data={listing} />
            </div>
          )}
          <div id="recent" className={cn("pt-4 lg:pt-0")}>
            <Section className="py-0 lg:pt-10">
              <>
                {!projectHide && hasProjectDetails && (
                  <div className={cn(!hasTransactions && "hidden")}>
                    <SectionTitle
                      title={`${textType} TRANSACTIONS IN ${listing?.listing_details?.project?.general_information?.project_name}`}
                      className="mb-5 hidden text-center uppercase lg:block"
                    />
                    <div className="mb-3 block p-2 lg:hidden">
                      <SectionTitle
                        title={`${textType} Transactions`}
                        className="text-sm uppercase"
                      />
                    </div>
                    {/* ------transaction---- */}
                    {listing.commercial_details?.property_purpose === "rent" ? (
                      <>
                        <RentTransaction
                          data={listing}
                          onDataAvailabilityChange={setHasTransactions}
                        />
                      </>
                    ) : (
                      <>
                        <SaleTransaction
                          data={listing}
                          onDataAvailabilityChange={setHasTransactions}
                        />
                      </>
                    )}
                    {userInfo?.data && (
                      <div className="mt-4 grid w-full items-center justify-between lg:flex">
                        <p className="text-xs">
                          <b>Disclaimer </b>* - The Transaction Data has been
                          sourced from IndexTap and is available for
                          informational purposes only. No representation or
                          warranty is expressly or impliedly given as to its
                          accuracy. You are advised to visit the relevant IGR
                          Maharashtra website to know more.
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
                  </div>
                )}
              </>
            </Section>
          </div>
          {hasSimilarListings && (
            <div id="similar" className={cn("pt-4 lg:p-0")}>
              <Section
                className={cn("", userInfo ? `lg:pt-10` : `pb-32 lg:py-10`)}
              >
                <SectionTitle
                  title={`OTHER ${textType} UNITS IN ${listing?.listing_details?.project?.general_information?.project_name}`}
                  className="mb-5 hidden text-center uppercase lg:block"
                />
                <div className="mb-3 block p-2 lg:hidden">
                  <SectionTitle
                    title={`Other ${textType} Units`}
                    className="block text-sm uppercase"
                  />
                </div>
                <CarouselSimilarListing
                  data={validSimilarListings}
                  listingId={listingId}
                  projectID={
                    listing && listing.listing_details?.project?._id
                      ? listing.listing_details?.project?._id
                      : ``
                  }
                />
              </Section>
            </div>
          )}

          {userInfo ? (
            <div id="compare" className={cn("")}>
              <Section className="pb-32 pt-4 lg:pb-10 lg:pt-10">
                <SectionTitle
                  title="COMPARE THIS APARTMENT"
                  className="mb-5 hidden text-center lg:block"
                />
                <div className="mb-3 block p-2 lg:hidden">
                  <SectionTitle
                    title="COMPARE THIS APARTMENT"
                    className="text-sm uppercase"
                  />
                </div>
                {listing.commercial_details?.property_purpose === "rent" ? (
                  <React.Suspense>
                    <Rent projectHide={projectHide} />
                  </React.Suspense>
                ) : (
                  <React.Suspense>
                    <Sale projectHide={projectHide} />
                  </React.Suspense>
                )}
              </Section>
            </div>
          ) : (
            ``
          )}
        </>
      )}
      <Dialog
        open={confirmModal.open}
        onOpenChange={(open) =>
          setConfirmModal((prev) => ({ ...prev, open }))
        }
      >
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="text-center">{confirmModal.title}</DialogTitle>
          </DialogHeader>
          <div className="flex flex-col items-center gap-3 py-2 text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100">
              <CheckCircle2 className="h-10 w-10 text-emerald-600" />
            </div>
            {confirmModal.message && (
              <p className="text-sm text-muted-foreground">
                {confirmModal.message}
              </p>
            )}
            <Button
              type="button"
              className="mt-2 w-full"
              onClick={() =>
                setConfirmModal((prev) => ({ ...prev, open: false }))
              }
            >
              OK
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default Listing;
