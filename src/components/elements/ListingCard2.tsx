"use client";
import React, { useCallback } from "react";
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
import { toast, Toaster } from "sonner";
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
import { useQueryState } from "nuqs";

// import BrokerForm from "../sections/find-broker/BrokerForm";
import { Avatar, AvatarFallback } from "../ui/avatar";
import BrokerForm from "../sections/find-property/BrokerForm";
import { setPendingDownload } from "@/lib/slice/authSlice";
import { AnyAaaaRecord } from "dns";
import { formatListingName } from "@/utils/formatListingName";

const ListingCard2Variant = cva("", {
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

const formatCardRent = (...values: any[]) => {
  const price = getPriceValue(...values);
  return price !== undefined ? formatNumber(price) : "-";
};

export interface ListingCard2Props
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof ListingCard2Variant> {
  listing?: any;
  show?: boolean;
  brokerData?: any;
  isLoading?: any;
  shortlisted?: any;
  refetchShortlist?: any;
}

const ListingCard2 = React.forwardRef<HTMLButtonElement, ListingCard2Props>(
  (
    {
      listing,
      show,
      className,
      size,
      variant,
      brokerData,
      isLoading,
      shortlisted,
      refetchShortlist,
    },
    ref
  ) => {
    const [imageLoaded, setImageLoaded] = React.useState(false);
    const [open, setOpen] = React.useState(false);

    const [downloading, setDownloading] = React.useState(false);
    const [contactModalOpen, setContactModalOpen] = React.useState(false);
    const [whatsappModalOpen, setWhatsappModalOpen] = React.useState(false);
    const [whatsappDrawerOpen, setWhatsappDrawerOpen] = React.useState(false);
    const [contactDrawerOpen, setContactDrawerOpen] = React.useState(false);
    const [modalOpen, setModalOpen] = useQueryState("modal");
    const { push, refresh } = useRouter();
    const pathname = usePathname();
    const searchParams = useSearchParams();
    const dispatch = useAppDispatch();
    const [isCompared, setIsCompared] = React.useState(false);
    const [addingToCompare, setAddingToCompare] = React.useState(false);
    const router = useRouter();

    // const { data, isLoading: isDataLoadning } = useGetListingQuery(listingID);
    // console.log('listing details:',listing?.firm_name);
    //  const broker=listing?.data

    //  console.log('broker:', broker)

    const { userInfo } = useAppSelector((state) => state.auth);
    const { listings } = useAppSelector((state) => state.compare);
    const { isAuthenticated } = useAppSelector((state) => state.auth);

    const isMobile = useIsMobile();

    const sample_flats = listing && listing.sampleFlat ? "Sample Flat" : "";
    const availableFromDate =
      listing &&
      listing?.availableFrom &&
      new Date(listing?.availableFrom.toString());

    const currentDate = new Date();

    const _availability =
      listing && listing?.availablilityStatus === "Available"
        ? availableFromDate > currentDate
          ? `Available: ${availableFromDate.toLocaleDateString("en-US", {
              day: "2-digit",
              month: "short",
              year: "numeric",
            })}`
          : listing && `${listing?.availablilityStatus}`
        : listing?.availablilityStatus;

    const photos =
      listing && listing?.images?.length > 0 ? listing?.images : [];
    const listingNameRaw = listing?.listingName;
    const listingName =
      formatListingName(listingNameRaw) || listingNameRaw || "";
    const rawListingLocation = listing?.listingLocation || "";
    const cleanedListingLocation = rawListingLocation
      .replace(/^\s*,\s*/, "")
      .trim();
    const listingLocationDisplay = cleanedListingLocation;

    const getValidDate = (value: any) => {
      if (!value) return undefined;

      if (value instanceof Date) {
        return isNaN(value.getTime()) ? undefined : value;
      }

      const rawValue =
        typeof value === "string" || typeof value === "number"
          ? value
          : value?.$date ?? value;
      const parsed = new Date(rawValue);

      return isNaN(parsed.getTime()) ? undefined : parsed;
    };

    const lastUpdatedDate =
      getValidDate(listing?.lastUpdated) ?? getValidDate(listing?.updatedAt);

    const listingDate = (
      <div className="flex flex-col">
        <span className="flex">Last Updated</span>
        <span className="font-semibold text-primary">
          {lastUpdatedDate
            ? lastUpdatedDate.toLocaleDateString("en-US", {
                day: "2-digit",
                month: "short",
                year: "numeric",
              })
            : "--"}
        </span>
      </div>
    );

    //   [];

    React.useEffect(() => {
      if (!userInfo?.data) {
        refresh();
      }
    }, [userInfo?.data, refresh]);

    const isShortlisted = !userInfo
      ? false
      : shortlisted?.result?.shortlist?.some((item: Record<string, any>) => {
          if (pathname.includes("project")) {
            return item?.project_id === listing?._id;
          } else {
            return item?.listing_id === listing?._id;
          }
        });

    const [isPending, startTransition] = React.useTransition();
    const [shortlist, addShortlist] = React.useOptimistic(
      isShortlisted || false,
      (state, newValue) => {
        return newValue;
      }
    );
    // const link=usePathname();

    const [toggleShortlist, { isLoading: isShortlisting }] =
      useAddShortlistMutation();

    const downloadPDF = async () => {
      setDownloading(true);
      const url = `https://api.rezide.in/v1/admin/file/upload/${listing._id}_brochure_firmmark.pdf`;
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

    const listingSaleDetails = {
      listingName,
      listingLocation: listing.listingLocation,
      images: listing.images,
      propertyPurpose: listing.propertyPurpose,
      // discountPrice: listing.discountPrice,
      // price: listing.price,
      _id: listing._id,
    };

    const listingRentDetails = {
      listingName,
      listingLocation: listing.listingLocation,
      images: listing.images,
      propertyPurpose: listing.propertyPurpose,
      // rentPrice: listing.price,
      // price: listing.securityAmount,
      _id: listing._id,
    };

    const details =
      listing.propertyPurpose === "sale"
        ? {
            ...listingSaleDetails,
            price: listing.price,
            discountPrice: listing.discountPrice,
          }
        : listing.propertyPurpose === "rent"
          ? {
              ...listingRentDetails,
              discountPrice: listing.price,
              price: listing.securityAmount,
            }
          : "";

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

        // await new Promise((resolve) => setTimeout(resolve, 2000));
        const storedUserInfo = JSON.parse(
          localStorage.getItem("userInfo") as any
        );
        // console.log('userinfo in shortlist',userInfo?.data?.id);

        // if (userInfo?.data) {
        console.log("listingid", listing?._id);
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
        // setTimeout(async()=>{

        const url = `${storedUserInfo?.data?.id}?${args.toString()}`;

        let res: { data?: { status: string } } | undefined;

        // setTimeout(async()=>{
        res = await toggleShortlist(url);
        // },0)

        if ("data" in res && res.data?.status === "success") {
          if (isShortlisted) {
            toast.success("Removed from shortlist");
          } else {
            toast.success("Shortlisted successfully");
          }
          refetchShortlist();
        }
        // },1500)
        // } else {
        //   push(`${pathname}?modal=signIn&${searchParams.toString()}`);
        // }
      } catch (error) {
        console.error("An unexpected error happened:", error);
      }
    };

    const addToCompareHandler = () => {
      console.log(listing);

      try {
        setAddingToCompare(true);
        // if (userInfo?.data) {
        const compare =
          listings &&
          listings?.find(
            (item: Record<string, any>) =>
              item._id === listing?._id &&
              item.propertyPurpose === listing?.propertyPurpose
          );

        if (!compare) {
          const compareLength = listings?.filter(
            (item: Record<string, any>) =>
              item.propertyPurpose === listing?.propertyPurpose
          );
          if (compareLength && compareLength?.length >= 3) {
            toast.error("You can only compare 3 listings at a time");
            return;
          }
        }

        setTimeout(() => {
          dispatch(addToCompare({ listing: details }));
        }, 1500);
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

    // const push = (href: string) => {
    //   router.push(href);
    // };
    // console.log(data?.brokerData)

    const image =
      photos && photos?.length > 0
        ? `https://cdn.rezide.in/images/${photos[0]?.url}.jpeg`
        : "/assets/image/empty.gif";

    const handleImageLoad = () => {
      setImageLoaded(true);
    };

    const message = `Hi,
      I'm interested in your property ${listingName}. I would like to know more details about this property.
      ~${userInfo?.data?.firstname} ${userInfo?.data?.lastname}`;

    const brokerImage = brokerData?.logo
      ? `https://api.rezide.in/v1/admin/file/upload/${brokerData?.logo}`
      : "";

    // const message = encodeURIComponent(`
    //   Hi,

    //   I'm interested in your property ${data?.listing_details?.listing_name}. I would like to know more details about this property.

    //   ${userInfo?.data?.firstname + ' ' + userInfo?.data?.lastname}
    //   `);

    const { data: saleViewed, isLoading: isSaleShortlistLoading } =
      useGetViewedQuery(`${userInfo?.data?.id}`, {
        skip: !userInfo?.data,
      });

    const viewed = saleViewed?.result?.visits?.some(
      (item: Record<string, any>) => item?.listing_id === listing?._id
    );

    return (
      <>
        {isLoading ? (
          <>
            <div className="flex flex-col space-y-3 overflow-hidden lg:max-w-screen-sm">
              <Skeleton className="h-[240px] w-full rounded-xl" />
              <div className="space-y-2">
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-full" />
              </div>
            </div>
          </>
        ) : (
          <>
            <Card
              className={cn(ListingCard2Variant({ variant, size, className }))}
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

                  {/* <CarouselCommon
                      data={photos}
                      linkurl={`${data?._id ? "/listing/" + data?._id : "#"}`}
                      targetBlank="_blank"
                      height={240}
                    /> */}

                  <div className="absolute right-5 top-5 flex gap-3">
                    <button
                      // variant={"ghost"}
                      // size={"icon"}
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
                      // locality={locality}
                      // region={subRegion}
                      bhk={listing?.bhk}
                      id={listing?._id}
                      fullUrl={
                        typeof window !== "undefined"
                          ? `${window.location.host}/listing/` + listing._id
                          : ""
                      }
                      price={
                        listing?.propertyPurpose === "rent" ? (
                          <>
                            <b>Rent</b> ₹{" "}
                            {formatCardRent(
                              listing?.price,
                              listing?.property_price,
                              listing?.monthly_rent
                            )}
                            / - p.m.
                          </>
                        ) : listing?.discountPrice ? (
                          <>
                            <b>Sale</b> ₹
                            {formatListingPrice(
                              listing?.discountPrice,
                              listing?.property_price,
                              listing?.sale_considration
                            )}
                            /-
                          </>
                        ) : (
                          <>
                            <b>Sale</b> ₹{" "}
                            {formatListingPrice(
                              listing?.price,
                              listing?.property_price,
                              listing?.sale_considration
                            )}{" "}
                            /-
                          </>
                        )
                      }
                    >
                      <button
                        type="button"
                        // variant={"ghost"}
                        // size={"icon"}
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
                            bhk={listing?.bhk}
                            fullUrl={
                              typeof window !== "undefined"
                                ? `${window.location.host}/listing/` +
                                  listing._id
                                : ""
                            }
                            price={
                              listing?.propertyPurpose === "rent" ? (
                                <>
                                  <b>Rent</b> ₹{" "}
                                  {formatCardRent(
                                    listing?.price,
                                    listing?.property_price,
                                    listing?.monthly_rent
                                  )}
                                  / -
                                  p.m.
                                </>
                              ) : listing?.discountPrice ? (
                                <>
                                  <b>Sale</b> ₹
                                  {formatListingPrice(
                                    listing?.discountPrice,
                                    listing?.property_price,
                                    listing?.sale_considration
                                  )}
                                  /-
                                </>
                              ) : (
                                <>
                                  <b>Sale</b> ₹{" "}
                                  {formatListingPrice(
                                    listing?.price,
                                    listing?.property_price,
                                    listing?.sale_considration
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
                        // variant={"ghost"}
                        // size={"icon"}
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
                    {_availability?<Badge className="">{_availability}</Badge>:null}

                    {/* <span className="absolute left-3 top-3.5 rounded-sm bg-[#EFFFF3] px-[8px] py-[6px] text-xs font-semibold uppercase text-[#6D6D6D]">
                          {_availability}
                        </span> */}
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
                className={cn("px-4 py-2", ListingCard2Variant({ size }))}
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
                          {listingLocationDisplay}
                        </p>
                      </Link>
                    </div>
                    <div>
                      {/* {!userInfo ? (
                        <Link
                          href={"?modal=signIn"}
                          type="button"
                          className="flex items-center rounded-full border p-2 text-sm text-[#242424]"
                          // onClick={handleClick}
                          // disabled={downloading}
                        >
                          <Icon name="MdPictureAsPdf" />
                        </Link>
                      ) : ( */}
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
                  <div className="hidden lg:block">
                    {/* {addingToCompare ? (
                    <Icon
                      name="LuLoaderCircle"
                      className="h-6 w-6 animate-spin"
                    />
                  ) : (
                    <Button
                      variant={"ghost"}
                      size={"icon"}
                      className={cn("rounded-full  p-1")}
                      onClick={addToCompareHandler}
                    >
                      <Icon
                        name="LuScale"
                        className={cn(
                          "h-96 w-96 stroke-2   text-muted-foreground hover:text-primary",
                          userInfo &&
                            listings &&
                            listings?.find(
                              (listing: Record<string, any>) =>
                                listing._id === listing?._id
                            ) &&
                            "fill-green-500 text-green-500"
                        )}
                      />
                    </Button>
                  )} */}
                  </div>
                </div>
                <Link
                  href={`${listing?._id ? "/listing/" + listing?._id : "#"}`}
                  target="_blank"
                >
                  <div className="mb-2 flex flex-wrap items-center justify-between">
                    <div>
                      <p className="text-lg font-semibold md:text-lg">
                        {`${
                          listing?.propertyPurpose === "rent"
                            ? `₹ ${formatNumber(listing?.price)}
                p.m.`
                            : `₹ ${formatNumber(listing?.price)}`
                        }`}
                      </p>
                      <p className="text-xs font-medium text-muted-foreground">
                        {`${
                          listing?.propertyPurpose === "rent"
                            ? `Deposit: ₹ ${formatNumber(
                                listing?.securityAmount
                              )}`
                            : `₹ ${formatNumber(listing?.rpsf)} per sqft`
                        }`}
                      </p>
                    </div>
                    <div className="rounded-md bg-gray-100 px-2 py-1 text-[.65rem] font-medium lg:text-sm">
                      {`${listing?.area ? `Carpet: ${listing?.area} sqft` : null}`}
                    </div>
                  </div>
                </Link>
                <div className="flex justify-between rounded-md bg-gray-100 py-2">
                  <div className="flex flex-col items-center justify-center gap-y-1 px-2">
                    <div className="flex items-center">
                      <Icon name="LuBedDouble" className="h-6 w-6" />
                    </div>

                    <div className="text-center text-xs">
                      {listing?.bhk ? listing?.bhk?.split(" ")[0] : null}
                      &nbsp; BHK
                    </div>
                  </div>
                  <div className="flex flex-col items-center justify-center gap-y-1 px-2">
                    <div className="flex items-center">
                      <Icon name="LuBath" className="h-6 w-6" />
                    </div>

                    <div className="text-center text-xs">
                      {listing?.bathrooms}
                      &nbsp; Baths
                    </div>
                  </div>
                  <div className="flex flex-col items-center justify-center gap-y-1 px-2">
                    <div className="flex items-center">
                      <Icon name="LuCar" className="h-6 w-6" />
                    </div>

                    <div className="text-center text-xs">
                      {listing?.parking}
                      &nbsp; Parks
                    </div>
                  </div>
                  <div className="flex flex-col items-center justify-center gap-y-1 px-2">
                    <div className="flex items-center">
                      <Icon name="LuSofa" className="h-6 w-6" />
                    </div>

                    <div className="text-center text-xs">
                      {listing?.furnishing !== null && listing?.furnishing}
                    </div>
                  </div>
                </div>

                <div className="mt-2">
                  <div className="flex items-center justify-between">
                    <div className="grid gap-x-2 text-xs text-muted-foreground">
                      {!userInfo ? (
                        <>
                          <span className="flex">
                            Listing Realtor{" "}
                            {/* <span className="hidden sm:block">:</span> */}
                          </span>

                          <Link
                            href={"?modal=signIn"}
                            className="flex cursor-pointer flex-col font-semibold text-primary"
                          >
                            {/* <span className="cursor-pointer font-semibold text-primary">
                              {listing && listing?.brokerName}
                            </span> */}
                            <span className="cursor-pointer font-semibold text-black">
                              {listing && listing?.firmName}
                            </span>
                          </Link>
                        </>
                      ) : (
                        <>
                          <span className="flex">
                            Listing Realtor{" "}
                            {/* <span className="hidden sm:block">:</span> */}
                          </span>
                          <AgentModal brokers={listing?.brokerData?.broker_id}>
                            <div className="flex flex-col">
                              {/* <span className="cursor-pointer font-semibold text-primary">
                              {listing && listing?.brokerName}
                            </span> */}
                              <p
                                className="max-w-52 cursor-pointer truncate font-semibold text-black lg:max-w-full"
                                onClick={() => {
                                  setOpen(false);
                                }}
                              >
                                {listing && listing?.firmName}
                              </p>
                            </div>
                          </AgentModal>
                        </>
                      )}
                    </div>
                    <div className="grid gap-x-2 text-xs text-muted-foreground lg:flex">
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
                          <DrawerMenu
                            isOpen={whatsappDrawerOpen}
                            setIsOpen={setWhatsappDrawerOpen}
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
                                              {listing.brokerName &&
                                                brokerData?.fname &&
                                                brokerData?.lname &&
                                                `${brokerData?.fname.charAt(0)}` +
                                                  `${brokerData?.lname.charAt(0)}`}
                                            </AvatarFallback>
                                          </>
                                          // <AvatarFallback>
                                          //   {broker &&
                                          //   broker.agent !== null &&
                                          //   broker.agent !== undefined
                                          //     ? `${broker?.agent?.fname.charAt(
                                          //         0
                                          //       )}${broker?.agent?.lname.charAt(0)}`
                                          //     : `${broker?.manager?.fname.charAt(
                                          //         0
                                          //       )}${broker?.manager?.lname.charAt(0)}`}
                                          // </AvatarFallback>
                                        )}
                                      </Avatar>
                                    </div>
                                    <div>
                                      <h3 className="text-base font-semibold text-[#242424]">
                                        {listing?.brokerName}
                                      </h3>
                                      <p className="text-xs font-medium text-[#6D6D6D]">
                                        {listing?.firmName}
                                      </p>
                                    </div>
                                  </div>
                                </div>
                                <div className="pb-5">
                                  <BrokerForm
                                    firstname={`${userInfo ? userInfo?.data?.firstname : ``}`}
                                    lastname={`${userInfo ? userInfo?.data?.lastname : ``}`}
                                    phone={`${userInfo ? userInfo?.data?.phone : ``}`}
                                    data={listing?.brokerData}
                                    message={message}
                                    listingName={listingName}
                                    isOpen={whatsappDrawerOpen}
                                    setIsOpen={setWhatsappDrawerOpen}
                                  />
                                </div>
                              </>
                            )}
                            title="Contact"
                          >
                            <button
                              // onClick={() => window.location.href = '?modal=signIn'}
                              className="flex w-full items-center justify-center gap-2 rounded border-2 border-gray-300 bg-transparent bg-white py-1.5 text-sm font-semibold text-black"
                            >
                              <Icon
                                name="FaWhatsapp"
                                className="text-green-400"
                              />
                              Whatsapp
                            </button>
                          </DrawerMenu>

                          <DrawerMenu
                            isOpen={contactDrawerOpen}
                            setIsOpen={setContactDrawerOpen}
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
                                              {listing.brokerName &&
                                                brokerData?.fname &&
                                                brokerData?.lname &&
                                                `${brokerData?.fname.charAt(0)}` +
                                                  `${brokerData?.lname.charAt(0)}`}
                                            </AvatarFallback>
                                          </>
                                          // <AvatarFallback>
                                          //   {broker &&
                                          //   broker.agent !== null &&
                                          //   broker.agent !== undefined
                                          //     ? `${broker?.agent?.fname.charAt(
                                          //         0
                                          //       )}${broker?.agent?.lname.charAt(0)}`
                                          //     : `${broker?.manager?.fname.charAt(
                                          //         0
                                          //       )}${broker?.manager?.lname.charAt(0)}`}
                                          // </AvatarFallback>
                                        )}
                                      </Avatar>
                                    </div>
                                    <div>
                                      <h3 className="text-base font-semibold text-[#242424]">
                                        {listing?.brokerName}
                                      </h3>
                                      <p className="text-xs font-medium text-[#6D6D6D]">
                                        {listing?.firmName}
                                      </p>
                                    </div>
                                  </div>
                                </div>
                                <div className="pb-5">
                                  <BrokerForm
                                    firstname={`${userInfo ? userInfo?.data?.firstname : ``}`}
                                    lastname={`${userInfo ? userInfo?.data?.lastname : ``}`}
                                    phone={`${userInfo ? userInfo?.data?.phone : ``}`}
                                    data={listing?.brokerData}
                                    isCall={true}
                                    listingName={listingName}
                                    isOpen={contactDrawerOpen}
                                    setIsOpen={setContactDrawerOpen}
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
                          <Modal
                            trigger={
                              <button className="flex w-full items-center justify-center gap-2 rounded border-2 border-gray-300 bg-transparent bg-white py-1.5 text-sm font-semibold text-black">
                                <Icon
                                  name="FaWhatsapp"
                                  className="text-green-400"
                                />
                                Whatsapp
                              </button>
                            }
                            openModal={whatsappModalOpen}
                            setOpenModal={setWhatsappModalOpen}
                            content={
                              <>
                                <div className="pb-5">
                                  <BrokerForm
                                    firstname={`${userInfo ? userInfo?.data?.firstname : ``}`}
                                    lastname={`${userInfo ? userInfo?.data?.lastname : ``}`}
                                    phone={`${userInfo ? userInfo?.data?.phone : ``}`}
                                    data={listing?.brokerData}
                                    message={message}
                                    listingName={listingName}
                                    isOpen={whatsappModalOpen}
                                    setIsOpen={setWhatsappModalOpen}
                                  />
                                </div>
                              </>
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
                                            {listing.brokerName &&
                                              brokerData?.fname &&
                                              brokerData?.lname &&
                                              `${brokerData?.fname.charAt(0)}` +
                                                `${brokerData?.lname.charAt(0)}`}
                                          </AvatarFallback>
                                        </>
                                        // <AvatarFallback>
                                        //   {broker &&
                                        //   broker.agent !== null &&
                                        //   broker.agent !== undefined
                                        //     ? `${broker?.agent?.fname.charAt(
                                        //         0
                                        //       )}${broker?.agent?.lname.charAt(0)}`
                                        //     : `${broker?.manager?.fname.charAt(
                                        //         0
                                        //       )}${broker?.manager?.lname.charAt(0)}`}
                                        // </AvatarFallback>
                                      )}
                                    </Avatar>
                                  </div>
                                  <div>
                                    {/* <h3 className="text-base font-semibold text-[#242424]">
                            {broker &&
                            broker.agent !== null &&
                            broker.agent !== undefined
                              ? `${broker?.agent?.salutation?.label + " " + broker?.agent?.fname + " " + broker?.agent?.lname}`
                              : `${broker?.manager?.salutation?.label + " " + broker?.manager?.fname + " " + broker?.manager?.lname}`}
                          </h3>
                          <p className="text-xs font-medium text-[#6D6D6D]">
                            {broker?.general_information?.firm_name}
                          </p> */}
                                    <h3 className="text-base font-semibold text-[#242424]">
                                      {listing.brokerName &&
                                        brokerData?.fname &&
                                        brokerData?.lname &&
                                        `${brokerData?.fname}` +
                                          ` ${brokerData?.lname}`}
                                    </h3>
                                    <p className="text-xs font-medium text-[#6D6D6D]">
                                      {listing?.firmName}
                                    </p>
                                  </div>
                                </div>
                              </div>
                            }
                          />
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
                                  data={listing?.brokerData}
                                  isCall={true}
                                  listingName={listingName}
                                  isOpen={contactModalOpen}
                                  setIsOpen={setContactModalOpen}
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
                                            {listing.brokerName &&
                                              brokerData?.fname &&
                                              brokerData?.lname &&
                                              `${brokerData?.fname.charAt(0)}` +
                                                `${brokerData?.lname.charAt(0)}`}
                                          </AvatarFallback>
                                        </>
                                        // <AvatarFallback>
                                        //   {broker &&
                                        //   broker.agent !== null &&
                                        //   broker.agent !== undefined
                                        //     ? `${broker?.agent?.fname.charAt(
                                        //         0
                                        //       )}${broker?.agent?.lname.charAt(0)}`
                                        //     : `${broker?.manager?.fname.charAt(
                                        //         0
                                        //       )}${broker?.manager?.lname.charAt(0)}`}
                                        // </AvatarFallback>
                                      )}
                                    </Avatar>
                                  </div>
                                  <div>
                                    {/* <h3 className="text-base font-semibold text-[#242424]">
                            {broker &&
                            broker.agent !== null &&
                            broker.agent !== undefined
                              ? `${broker?.agent?.salutation?.label + " " + broker?.agent?.fname + " " + broker?.agent?.lname}`
                              : `${broker?.manager?.salutation?.label + " " + broker?.manager?.fname + " " + broker?.manager?.lname}`}
                          </h3>
                          <p className="text-xs font-medium text-[#6D6D6D]">
                            {broker?.general_information?.firm_name}
                          </p> */}
                                    <h3 className="text-base font-semibold text-[#242424]">
                                      {listing.brokerName &&
                                        brokerData?.fname &&
                                        brokerData?.lname &&
                                        `${brokerData?.fname}` +
                                          ` ${brokerData?.lname}`}
                                    </h3>
                                    <p className="text-xs font-medium text-[#6D6D6D]">
                                      {listing?.firmName}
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
                        <DrawerMenu
                          isOpen={whatsappDrawerOpen}
                          setIsOpen={setWhatsappDrawerOpen}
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
                                            {listing.brokerName &&
                                              brokerData?.fname &&
                                              brokerData?.lname &&
                                              `${brokerData?.fname.charAt(0)}` +
                                                `${brokerData?.lname.charAt(0)}`}
                                          </AvatarFallback>
                                        </>
                                      )}
                                    </Avatar>
                                  </div>
                                  <div>
                                    <h3 className="text-base font-semibold text-[#242424]">
                                      {listing?.brokerName}
                                    </h3>
                                    <p className="text-xs font-medium text-[#6D6D6D]">
                                      {listing?.firmName}
                                    </p>
                                  </div>
                                </div>
                              </div>
                              <div className="pb-5">
                                <BrokerForm
                                  firstname={`${userInfo ? userInfo?.data?.firstname : ``}`}
                                  lastname={`${userInfo ? userInfo?.data?.lastname : ``}`}
                                  phone={`${userInfo ? userInfo?.data?.phone : ``}`}
                                  data={listing?.brokerData}
                                  listingName={listingName}
                                  isCall={true}
                                  isOpen={whatsappDrawerOpen}
                                  setIsOpen={setWhatsappDrawerOpen}
                                  //  isOpen={contactModalOpen}
                                  //  setIsOpen={setContactModalOpen}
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
                                data={listing?.brokerData}
                                isCall={true}
                                listingName={listingName}
                                isOpen={contactModalOpen}
                                setIsOpen={setContactModalOpen}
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
                                          {listing.brokerName &&
                                            brokerData?.fname &&
                                            brokerData?.lname &&
                                            `${brokerData?.fname.charAt(0)}` +
                                              `${brokerData?.lname.charAt(0)}`}
                                        </AvatarFallback>
                                      </>
                                      // <AvatarFallback>
                                      //   {broker &&
                                      //   broker.agent !== null &&
                                      //   broker.agent !== undefined
                                      //     ? `${broker?.agent?.fname.charAt(
                                      //         0
                                      //       )}${broker?.agent?.lname.charAt(0)}`
                                      //     : `${broker?.manager?.fname.charAt(
                                      //         0
                                      //       )}${broker?.manager?.lname.charAt(0)}`}
                                      // </AvatarFallback>
                                    )}
                                  </Avatar>
                                </div>
                                <div>
                                  {/* <h3 className="text-base font-semibold text-[#242424]">
                            {broker &&
                            broker.agent !== null &&
                            broker.agent !== undefined
                              ? `${broker?.agent?.salutation?.label + " " + broker?.agent?.fname + " " + broker?.agent?.lname}`
                              : `${broker?.manager?.salutation?.label + " " + broker?.manager?.fname + " " + broker?.manager?.lname}`}
                          </h3>
                          <p className="text-xs font-medium text-[#6D6D6D]">
                            {broker?.general_information?.firm_name}
                          </p> */}
                                  <h3 className="text-base font-semibold text-[#242424]">
                                    {listing.brokerName &&
                                      brokerData?.fname &&
                                      brokerData?.lname &&
                                      `${brokerData?.fname}` +
                                        ` ${brokerData?.lname}`}
                                  </h3>
                                  <p className="text-xs font-medium text-[#6D6D6D]">
                                    {listing?.firmName}
                                  </p>
                                </div>
                              </div>
                            </div>
                          }
                        />
                      )}

                      {/* <Link target="_blank" href={`https://wa.me/7774980931?text=${message}`} className="w-full flex items-center bg-white justify-center gap-2 rounded  text-black py-1.5 text-sm border-2 font-semibold border-gray-300"><Icon name="FaWhatsapp" className="text-green-400"/>Whatsapp</Link> */}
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

ListingCard2.displayName = "ListingCard2";

export { ListingCard2, ListingCard2Variant };

export const Skelet = () => {
  return <Skeleton className="h-[240px] w-full rounded-xl" />;
};
