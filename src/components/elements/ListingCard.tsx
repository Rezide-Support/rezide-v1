"use client";
import React from "react";
import { useRouter, usePathname, useSearchParams } from "next/navigation";
import Link from "next/link";
import { cva, type VariantProps } from "class-variance-authority";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardHeader,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import { Icon } from "./Icon";
import { cn } from "@/lib/utils";
import CarouselCommon from "../carousels/CarouselCommon";
import { AgentModal } from "../modal/AgentModal";
import { useAppSelector, useAppDispatch } from "@/lib/hooks";
import {
  useAddShortlistMutation,
  useGetBrokerQuery,
  useGetListingQuery,
  useGetShortlistedQuery,
  useGetViewedQuery,
} from "@/lib/slice/api/listingApiSlice";
import { addToCompare } from "@/lib/slice/compareSlice";
import { toast } from "sonner";
import { Skeleton } from "../ui/skeleton";
import Image from "next/image";
import { Badge } from "../ui/badge";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "../ui/tooltip";
import { DrawerMenu } from "./DrawerMenu";
import { ShareCard } from "./ShareCard";
import { ShareProjectModal } from "../modal/ShareProjectModal";
import { ShareModal } from "../modal/ShareModal";
import { useIsMobile } from "@/hooks/use-mobile";
import { Modal } from "../modal/Modal";

// import BrokerForm from "../sections/find-broker/BrokerForm";
import { Avatar, AvatarFallback } from "../ui/avatar";
import BrokerForm from "../sections/find-property/BrokerForm";
import { useQueryState } from "nuqs";
import { setPendingDownload } from "@/lib/slice/authSlice";
import { formatListingName } from "@/utils/formatListingName";

const listingCardVariant = cva("", {
  variants: {
    variant: {
      default: "overflow-hidden",
      horizontal: "grid grid-cols-2 overflow-hidden",
    },
    size: {
      default: "max-w-screen-sm",
      xl: "max-w-screen-2xl grid",
    },
  },
  defaultVariants: {
    variant: "default",
    size: "default",
  },
});

export function stringToNumber(name: any) {
  let value = 0;
  if (name === "1 BHK") {
    value = 1;
  }
  if (name === "2 BHK") {
    value = 2;
  }
  if (name === "2.5 BHK") {
    value = 2.5;
  }
  if (name === "3 BHK") {
    value = 3;
  }
  if (name === "3.5 BHK") {
    value = 3.5;
  }
  if (name === "4 BHK") {
    value = 4;
  }
  if (name === "5 BHK") {
    value = 5;
  }

  return value;
}

export function formatNumber(number: any) {
  if (number >= 10000000) {
    return (number / 10000000).toFixed(2) + " Cr.";
  } else if (number >= 100000) {
    return (number / 100000).toFixed(2) + " Lac";
  } else if (number >= 10000) {
    return number.toLocaleString("en-IN");
  }
  return number?.toString();
}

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

const formatCardPrice = (...values: any[]) => {
  const price = getPriceValue(...values);
  return price !== undefined ? formatNumber(price) : "-";
};

const formatCardRent = (...values: any[]) => {
  const price = getPriceValue(...values);
  return price !== undefined ? formatNumber(price) : "-";
};

export interface ListingCardProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof listingCardVariant> {
  listingId?: any;
  show?: boolean;
  brokerData?: any;
  isLoading?: any;
}

const ListingCard = React.forwardRef<HTMLButtonElement, ListingCardProps>(
  (
    { listingId, show, className, size, variant, brokerData, isLoading },
    ref
  ) => {
    const [imageLoaded, setImageLoaded] = React.useState(false);
    const [downloading, setDownloading] = React.useState(false);
    const [contactModalOpen, setContactModalOpen] = React.useState(false);
    const [modalOpen, setModalOpen] = useQueryState("modal");
    const { push, refresh } = useRouter();
    const pathname = usePathname();
    const searchParams = useSearchParams();
    const dispatch = useAppDispatch();
    const [isCompared, setIsCompared] = React.useState(false);
    const [addingToCompare, setAddingToCompare] = React.useState(false);
    const router = useRouter();
    const { isAuthenticated } = useAppSelector((state) => state.auth);

    // console.log(listingId)

    const { data: listing, isLoading: isDataLoading } =
      useGetListingQuery(listingId);

      console.log("listing in",listing)
    // console.log("listing details:", listing);

    const { userInfo } = useAppSelector((state) => state.auth);
    const { listings } = useAppSelector((state) => state.compare);

    const isMobile = useIsMobile();

    const sample_flats =
      listing && listing?.images?.apartment.length > 0
        ? ""
        : listing?.listing_details?.project?.media?.sample_flats.length > 0
          ? "Sample Flat"
          : "";
    const availableFromDate =
      listing &&
      listing?.commercial_details &&
      listing?.commercial_details.available_from &&
      new Date(listing?.commercial_details.available_from);

    const currentDate = new Date();
    const localityAddress =
      listing?.listing_details?.project?.locality_and_address?.address;
    const localityName = localityAddress?.locality;
    const subRegionName = localityAddress?.sub_region;
    const regionName = localityAddress?.region;
    const locationDisplay =
      (localityName ? [localityName, subRegionName] : [subRegionName, regionName])
        .filter(Boolean)
        .join(", ") || "";

    const _availability =
      listing &&
      listing?.commercial_details?.availablility_status?.name === "Available"
        ? availableFromDate > currentDate
          ? `Available: ${new Date(
              listing?.commercial_details?.available_from
            ).toLocaleDateString("en-US", {
              day: "2-digit",
              month: "short",
              year: "numeric",
            })}`
          : `${listing?.commercial_details?.availablility_status?.name}`
        : listing?.commercial_details?.availablility_status?.name;

    const photos =
      listing && listing?.images?.apartment.length > 0
        ? listing?.images?.apartment
        : listing?.listing_details?.project?.media?.sample_flats.length > 0
          ? listing?.listing_details?.project?.media?.sample_flats
          : listing?.listing_details?.project?.media?.images.length > 0
            ? listing?.listing_details?.project?.media?.images
            : [];

    const listingDate =
      new Date(listing?.createdAt).toDateString() ===
      new Date(listing?.updatedAt).toDateString() ? (
        <>
          <span className="flex">Listing Date</span>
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
          <span className="flex">Last Updated</span>
          <span className="font-semibold text-primary">
            {new Date(listing?.updatedAt).toLocaleDateString("en-US", {
              day: "2-digit",
              month: "short",
              year: "numeric",
            })}
          </span>
        </>
      );

    const {
      data: shortlisted,
      isLoading: isShortlistLoading,
      refetch: refetchShortlist,
    } = useGetShortlistedQuery(`${userInfo?.data?.id}`, {
      skip: !userInfo?.data,
      refetchOnMountOrArgChange: userInfo?.data,
    });

    React.useEffect(() => {
      if (!userInfo?.data) {
        refresh();
      }
    }, [userInfo?.data, refresh]);

    const isShortlisted = shortlisted?.result?.shortlist?.some(
      (item: Record<string, any>) => {
        if (pathname.includes("project")) {
          return item?.project_id === listing?._id;
        } else {
          return item?.listing_id === listing?._id;
        }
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

    const downloadPDF = async () => {
      setDownloading(true);
      const url = `https://cdn.rezide.in/images/${listing._id}_brochure.pdf`;
      const filename = `${listing._id}_brochure.pdf`;

      const pdfUrl = url;
      const link = document.createElement("a");
      link.href = pdfUrl;
      link.setAttribute("download", filename);
      link.setAttribute("target", "_blank");
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setDownloading(false);
      await fetch(url, {
        method: "GET",
        headers: {
          "Content-Type": "application/pdf",
        },
      })
        .then((response) => response.blob())
        .then((blob) => {
          const url = window.URL.createObjectURL(new Blob([blob]));
          const link = document.createElement("a");
          link.href = url;
          link.setAttribute("download", filename);
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
          setDownloading(false);
        });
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

    const handleShortlist = async (shortlist: boolean) => {
      try {
        addShortlist(shortlist);

        // if (userInfo?.data) {
        const args = new URLSearchParams();
        args.set("listing_id", listing?._id);
        args.set("action", isShortlisted ? "remove" : "add");
        args.set(
          "type",
          pathname.includes("project")
            ? "project"
            : pathname.includes("sale")
              ? "sale"
              : "rent"
        );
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

    const addToCompareHandler = () => {
      try {
        setAddingToCompare(true);
        // if (userInfo?.data) {
        const compare =
          listings &&
          listings?.find(
            (item: Record<string, any>) =>
              item._id === listing?._id &&
              item.property_purpose ===
                listing?.commercial_details?.property_purpose
          );
        if (!compare) {
          const compareLength = listings?.filter(
            (item: Record<string, any>) =>
              item.property_purpose ===
              listing?.commercial_details?.property_purpose
          );
          if (compareLength && compareLength?.length >= 3) {
            toast.error("You can only compare 3 listings at a time");
            return;
          }
        }
        dispatch(addToCompare({ listing: listing }));
        setIsCompared(!isCompared);
        if (isCompared) {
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

    React.useEffect(() => {
      if (!userInfo?.data) {
        refresh();
      }
      setIsCompared(
        listings?.some(
          (item: Record<string, any>) => item._id === listing?._id
        ) || false
      );
    }, [userInfo?.data, refresh, listings, listing?._id]);

    const image =
      photos && photos?.length > 0
        ? `https://api.rezide.in/v1/admin/file/upload/${photos[0]?.url}`
        : "/assets/image/empty.gif";

    const handleImageLoad = () => {
      setImageLoaded(true);
    };

    const listingNameRaw = listing?.listing_details?.listing_name;
    const listingName = formatListingName(listingNameRaw) || listingNameRaw || "";

    const message = `Hi,
    I’m interested in your property ${listingName}. I would like to know more details about this property.
    ~${userInfo?.data?.firstname} ${userInfo?.data?.lastname}`;

    const brokerImage = brokerData?.logo
      ? `https://api.rezide.in/v1/admin/file/upload/${brokerData?.logo}`
      : "";

    const { data: saleViewed, isLoading: isSaleShortlistLoading } =
      useGetViewedQuery(`${userInfo?.data?.id}`, {
        skip: !userInfo?.data,
      });

    const viewed = saleViewed?.result?.visits?.some(
      (item: Record<string, any>) => item?.listing_id === listing?._id
    );

    return (
      <>
        {isDataLoading ? (
          <>
            <div className="flex w-full flex-col space-y-3 lg:grid lg:grid-cols-2 lg:place-content-center lg:gap-4 xl:flex xl:flex-col xl:gap-0">
              <Skeleton className="h-[200px] w-full rounded-xl xl:h-[240px]" />
              <div className="grid content-center space-y-2 md:space-y-4 xl:space-y-2">
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="hidden h-4 w-full md:block xl:hidden" />
                <Skeleton className="hidden h-4 w-full md:block xl:hidden" />
              </div>
            </div>
          </>
        ) : (
          <>
            <Card
              className={cn(listingCardVariant({ variant, size, className }))}
            >
              <CardHeader className="p-0">
                <div className="relative grid">
                  <div className="col-start-1 row-start-1 flex h-[240px] w-auto items-center overflow-hidden">
                    {show ? (
                      <CarouselCommon
                        data={photos}
                        linkurl={`${listing?._id ? "/listing/" + listing?._id : "#"}`}
                        targetBlank="_blank"
                        height={240}
                        label={sample_flats}
                      />
                    ) : imageLoaded ? (
                      <Link
                        href={`${listing?._id ? "/listing/" + listing?._id : "#"}`}
                        target="_blank"
                      >
                        <Image
                          src={image}
                          fill
                          className="h-full w-full bg-secondary object-cover"
                          alt=""
                          priority
                          onLoad={handleImageLoad}
                        />
                        {sample_flats && (
                          <div className="bottom-13.25 absolute right-4 flex w-full justify-end">
                            <Badge className="">{sample_flats}</Badge>
                          </div>
                        )}
                      </Link>
                    ) : (
                      <Image
                        src={"/assets/image/gray-bg.png"}
                        fill
                        className="h-full w-full bg-secondary object-cover"
                        alt=""
                        priority
                        onLoad={handleImageLoad}
                      />
                    )}
                  </div>

                  <div className="absolute right-5 top-5 flex gap-3">
                    <button
                      className="rounded-full bg-opacity-80"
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
                          "h-6 w-6 rounded-full bg-white stroke-gray-700 stroke-2 p-1 transition hover:scale-110",
                          shortlist && "fill-red-500/50",
                          shortlist && isShortlisted && "fill-red-500",
                          !shortlist && isShortlisted && "fill-gray-600/10"
                        )}
                      />
                    </button>

                    {addingToCompare ? (
                      <Icon
                        name="LuLoaderCircle"
                        className="h-6 w-6 animate-spin md:hidden"
                      />
                    ) : (
                      <button
                        className={"rounded-full bg-opacity-80"}
                        onClick={handleCompareBtn}
                      >
                        <Icon
                          name="LuScale"
                          className={cn(
                            "h-6 w-6 rounded-full bg-white stroke-2 p-1 text-muted-foreground hover:text-primary",
                            isCompared &&
                              "fill-green-500 stroke-green-500 text-green-500"
                          )}
                        />
                      </button>
                    )}

                    <ShareModal
                      photos={photos[0]}
                      name={listingName}
                      bhk={listing?.listing_details?.bhk?.name}
                      id={listingId}
                      fullUrl={
                        typeof window !== "undefined"
                          ? `${window.location.host}/listing/` + listingId
                          : ""
                      }
                      price={
                        listing?.commercial_details?.property_purpose ===
                        "rent" ? (
                          <>
                            <b>Rent</b> ₹{" "}
                            {formatCardRent(
                              listing?.commercial_details?.monthly_rent,
                              listing?.commercial_details?.property_price,
                              listing?.commercial_details?.sale_considration
                            )}
                            / - p.m.
                          </>
                        ) : listing?.commercial_details?.discount_price ? (
                          <>
                            <b>Sale</b> ₹
                            {formatListingPrice(
                              listing?.commercial_details?.discount_price,
                              listing?.commercial_details?.property_price,
                              listing?.commercial_details?.sale_considration
                            )}
                            /-
                          </>
                        ) : (
                          <>
                            <b>Sale</b> ₹{" "}
                            {formatListingPrice(
                              listing?.commercial_details?.sale_considration,
                              listing?.commercial_details?.property_price,
                              listing?.commercial_details?.discount_price
                            )}{" "}
                            /-
                          </>
                        )
                      }
                    >
                      <button
                        type="button"
                        className={cn("hidden rounded-full sm:block")}
                      >
                        <Icon
                          name="LuShare2"
                          className="h-6 w-6 rounded-full bg-white stroke-2 p-1 text-muted-foreground hover:text-primary"
                        />
                      </button>
                    </ShareModal>

                    <DrawerMenu
                      title="Share this property"
                      contentClassName="max-h-[90vh]"
                      content={() => (
                        <div className="mx-auto w-full max-w-md overflow-auto">
                          <ShareCard
                            photos={photos[0]}
                            name={listingName}
                            id={listing?._id}
                            bhk={listing?.listing_details?.bhk?.name}
                            fullUrl={
                              typeof window !== "undefined"
                                ? `${window.location.host}/listing/` + listingId
                                : ""
                            }
                            price={
                              listing?.commercial_details?.property_purpose ===
                              "rent" ? (
                                <>
                            <b>Rent</b> ₹{" "}
                            {formatCardRent(
                              listing?.commercial_details?.monthly_rent,
                              listing?.commercial_details?.property_price,
                              listing?.commercial_details?.sale_considration
                            )}
                                  / - p.m.
                                </>
                              ) : listing?.commercial_details
                                  ?.discount_price ? (
                                <>
                                  <b>Sale</b> ₹
                                  {formatListingPrice(
                                    listing?.commercial_details?.discount_price,
                                    listing?.commercial_details?.property_price,
                                    listing?.commercial_details?.sale_considration
                                  )}
                                  /-
                                </>
                              ) : (
                                <>
                                  <b>Sale</b> ₹{" "}
                                  {formatListingPrice(
                                    listing?.commercial_details?.sale_considration,
                                    listing?.commercial_details?.property_price,
                                    listing?.commercial_details?.discount_price
                                  )}{" "}
                                  /-
                                </>
                              )
                            }
                          />
                        </div>
                      )}
                    >
                      <button
                        type="button"
                        className="rounded-full bg-opacity-80 sm:hidden"
                      >
                        <Icon
                          name="LuShare2"
                          className="h-6 w-6 rounded-full bg-white stroke-2 p-1 transition hover:scale-110"
                        />
                      </button>
                    </DrawerMenu>
                  </div>

                  <div className="absolute left-3 top-5 flex items-center gap-0.5 sm:gap-2">
                    <Badge className="">{_availability}</Badge>

                    <div>
                      {viewed && (
                        <div className="relative left-0 top-0.5">
                          <TooltipProvider>
                            <Tooltip>
                              <TooltipTrigger>
                                <Icon
                                  name="LuEye"
                                  className="h-5 w-5 fill-gray-600/50 stroke-white stroke-2"
                                />
                              </TooltipTrigger>
                              <TooltipContent>
                                <p>Already Viewed</p>
                              </TooltipContent>
                            </Tooltip>
                          </TooltipProvider>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </CardHeader>

              <CardContent
                className={cn("px-4 py-2", listingCardVariant({ size }))}
              >
                <div className="mb-2 flex flex-wrap justify-between">
                  <div className="flex w-full justify-between overflow-hidden">
                    <div>
                      <Link
                        href={`${listing?._id ? "/listing/" + listing?._id : "#"}`}
                        target="_blank"
                      >
                        <h3 className="truncate font-semibold">
                          {listingName}
                        </h3>
                        <p className="text-xs font-medium text-muted-foreground">
                          {locationDisplay}
                        </p>
                      </Link>
                    </div>
                    <div>
                      {/* {!userInfo ? (
                        <Link
                        href={'?modal=signIn'}
                        type="button"
                        className="flex items-center rounded-full p-2 text-sm border  text-[#242424]"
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
                    </div>
                  </div>
                  <div className="hidden lg:block"></div>
                </div>
                <Link
                  href={`${listing?._id ? "/listing/" + listing?._id : "#"}`}
                  target="_blank"
                >
                <div className="mb-2 flex flex-wrap items-center justify-between">
                  <div>
                    <p className="text-lg font-semibold md:text-lg">
                      {`${
                        listing?.commercial_details?.property_purpose ===
                        "rent"
                          ? `₹ ${formatListingPrice(
                              listing?.commercial_details?.monthly_rent,
                              listing?.commercial_details?.property_price,
                              listing?.commercial_details?.discount_price,
                              listing?.commercial_details?.sale_considration
                            )}
                p.m.`
                          : `₹ ${formatCardPrice(
                              listing?.commercial_details?.discount_price,
                              listing?.commercial_details?.property_price,
                              listing?.commercial_details?.sale_considration
                            )}`
                      }`}
                    </p>
                    <p className="text-xs font-medium text-muted-foreground">
                      {`${
                        listing?.commercial_details?.property_purpose ===
                        "rent"
                          ? `Deposit: ₹ ${formatNumber(
                              listing?.commercial_details?.security_amount
                            )}`
                          : `₹ ${formatNumber(
                              listing?.commercial_details?.avg_rate_per_sqft
                            )} per sqft`
                      }`}
                    </p>
                  </div>
                    <div className="rounded-md bg-gray-100 px-2 py-1 text-[.65rem] font-medium lg:text-sm">
                      {`${listing?.listing_details?.area ? `Carpet: ${listing?.listing_details?.area} sqft` : null}`}
                    </div>
                  </div>
                </Link>
                <div className="flex justify-between rounded-md bg-gray-100 py-2">
                  <div className="flex flex-col items-center justify-center gap-y-1 px-2">
                    <div className="flex items-center">
                      <Icon name="LuBedDouble" className="h-6 w-6" />
                    </div>

                    <div className="text-center text-xs">
                      {listing?.listing_details?.bhk?.name
                        ? listing?.listing_details?.bhk?.name?.split(" ")[0]
                        : null}
                      &nbsp; BHK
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
                      {listing?.commercial_details?.furnishing !== null &&
                        listing?.commercial_details?.furnishing !== undefined &&
                        listing?.commercial_details?.furnishing?.name}
                    </div>
                  </div>
                </div>

                <div className="mt-2">
                  <div className="flex items-center justify-between">
                    <div className="flex flex-col gap-x-2 text-xs text-muted-foreground">
                      {!userInfo ? (
                        <>
                          <span className="flex">Listing Agent</span>

                          <Link
                            href={"?modal=signIn"}
                            className="cursor-pointer font-semibold text-primary"
                          >
                            <span className="cursor-pointer font-semibold text-primary">
                              {listing && listing?.firm_name}
                            </span>
                          </Link>
                        </>
                      ) : (
                        <>
                          <span className="flex">Listing Agent</span>
                          <AgentModal
                            brokers={listing?.broker_and_agent?.broker_id}
                          >
                            <span className="cursor-pointer font-semibold text-primary">
                              {listing && listing?.firm_name}
                            </span>
                          </AgentModal>
                        </>
                      )}
                    </div>
                    <div className="flex flex-col gap-x-2 text-xs text-muted-foreground">
                      {listingDate && listingDate}
                    </div>
                  </div>
                </div>
              </CardContent>
              {brokerData && (
                <CardFooter className="flex w-full items-center gap-2 bg-gray-100 px-3 py-5">
                  {!userInfo ? (
                    <>
                      {isMobile ? (
                        <>
                          <Link
                            href={`?modal=signIn`}
                            className="flex w-full items-center justify-center gap-2 rounded border-2 border-gray-300 bg-transparent bg-white py-1.5 text-sm font-semibold text-black"
                          >
                            <Icon
                              name="FaWhatsapp"
                              className="text-green-400"
                            />
                            Whatsapp
                          </Link>

                          <DrawerMenu
                            contentClassName=""
                            content={() => (
                              <>
                                <div className="flex items-center justify-between px-3 pt-5">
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
                                          <>
                                            <AvatarFallback>
                                              {brokerData &&
                                                `${brokerData?.fname.charAt(0)}` +
                                                  `${brokerData?.lname.charAt(0)}`}
                                            </AvatarFallback>
                                          </>
                                        )}
                                      </Avatar>
                                    </div>
                                    <div>
                                      <h3 className="text-base font-semibold text-[#242424]">
                                        {listing?.broker_name}
                                      </h3>
                                      <p className="text-xs font-medium text-[#6D6D6D]">
                                        {listing?.firm_name}
                                      </p>
                                    </div>
                                  </div>
                                </div>
                                <div className="pb-5">
                                  <BrokerForm
                                    firstname={`${userInfo ? userInfo?.data?.firstname : ``}`}
                                    lastname={`${userInfo ? userInfo?.data?.lastname : ``}`}
                                    phone={`${userInfo ? userInfo?.data?.phone : ``}`}
                                    data={listing}
                                  />
                                </div>
                              </>
                            )}
                            title="Contact"
                          >
                            <Button className="w-full py-2">
                              <Icon name="MdCall" className="text-white" />
                              Contact
                            </Button>
                          </DrawerMenu>
                        </>
                      ) : (
                        <>
                          <Link
                            target="_blank"
                            href={`https://wa.me/${brokerData?.full_mobile_no}?text=${message}`}
                            className="flex w-full items-center justify-center gap-2 rounded border-2 border-gray-300 bg-white py-1.5 text-sm font-semibold text-black"
                          >
                            <Icon
                              name="FaWhatsapp"
                              className="text-green-400"
                            />
                            Whatsapp
                          </Link>
                          <Modal
                            trigger={
                              <Button className="w-full py-2">
                                <Icon name="MdCall" className="text-white" />
                                Contact
                              </Button>
                            }
                            openModal={contactModalOpen}
                            setOpenModal={setContactModalOpen}
                            content={
                              <div>
                                <BrokerForm
                                  firstname={`${userInfo ? userInfo?.data?.firstname : ``}`}
                                  lastname={`${userInfo ? userInfo?.data?.lastname : ``}`}
                                  phone={`${userInfo ? userInfo?.data?.phone : ``}`}
                                  data={listing}
                                />
                              </div>
                            }
                            title={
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
                                        <>
                                          <AvatarFallback>
                                            {brokerData &&
                                              `${brokerData?.fname.charAt(0)}` +
                                                `${brokerData?.lname.charAt(0)}`}
                                          </AvatarFallback>
                                        </>
                                      )}
                                    </Avatar>
                                  </div>
                                  <div>
                                    <h3 className="text-base font-semibold text-[#242424]">
                                      {brokerData &&
                                        `${brokerData?.fname}` +
                                          " " +
                                          `${brokerData?.lname}`}
                                    </h3>
                                    <p className="text-xs font-medium text-[#6D6D6D]">
                                      {listing?.firm_name}
                                    </p>
                                  </div>
                                </div>
                              </div>
                            }
                          />
                        </>
                      )}
                    </>
                  ) : (
                    <>
                      <Link
                        target="_blank"
                        href={`https://wa.me/${brokerData?.full_mobile_no}?text=${message}`}
                        className="flex w-full items-center justify-center gap-2 rounded border-2 border-gray-300 bg-white py-1.5 text-sm font-semibold text-black"
                      >
                        <Icon name="FaWhatsapp" className="text-green-400" />
                        Whatsapp
                      </Link>

                      {isMobile ? (
                        <Button
                          className="w-full py-2"
                          onClick={() => {
                            window.location.href = `tel:${brokerData?.full_mobile_no}`;
                          }}
                        >
                          <Icon name="MdCall" className="text-white" />
                          Contact
                        </Button>
                      ) : (
                        <Modal
                          trigger={
                            <Button className="w-full py-2">
                              <Icon name="MdCall" className="text-white" />
                              Contact
                            </Button>
                          }
                          openModal={contactModalOpen}
                          setOpenModal={setContactModalOpen}
                          content={
                            <div>
                              <BrokerForm
                                firstname={`${userInfo ? userInfo?.data?.firstname : ``}`}
                                lastname={`${userInfo ? userInfo?.data?.lastname : ``}`}
                                phone={`${userInfo ? userInfo?.data?.phone : ``}`}
                                data={listing}
                              />
                            </div>
                          }
                          title={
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
                                      <>
                                        <AvatarFallback>
                                          {brokerData &&
                                            `${brokerData?.fname.charAt(0)}` +
                                              `${brokerData?.lname.charAt(0)}`}
                                        </AvatarFallback>
                                      </>
                                    )}
                                  </Avatar>
                                </div>
                                <div>
                                  <h3 className="text-base font-semibold text-[#242424]">
                                    {brokerData &&
                                      `${brokerData?.fname}` +
                                        " " +
                                        `${brokerData?.lname}`}
                                  </h3>
                                  <p className="text-xs font-medium text-[#6D6D6D]">
                                    {listing?.firm_name}
                                  </p>
                                </div>
                              </div>
                            </div>
                          }
                        />
                      )}
                    </>
                  )}
                </CardFooter>
              )}
            </Card>
          </>
        )}
      </>
    );
  }
);

ListingCard.displayName = "ListingCard";

export { ListingCard, listingCardVariant };

export const Skelet = () => {
  return <Skeleton className="h-[240px] w-full rounded-xl" />;
};
