"use client";
import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  MdArrowBackIosNew,
  MdArrowForwardIos,
  MdPauseCircleOutline,
  MdPlayCircleOutline,
} from "react-icons/md";
import {
  Carousel,
  CarouselApi,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import { Button } from "@/components/ui/button";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { useGetListingQuery } from "@/lib/slice/api/listingApiSlice";
import { Skeleton } from "@/components/ui/skeleton";
import { formatNumber } from "@/components/elements/ListingCard";
import {
  Directions,
  availabilityStatus,
  roundToTwoDecimals,
} from "@/utils/helpers";
import { photoBaseURL } from "@/utils/urls";
import { useQRCode } from "next-qrcode";
import { cn } from "@/lib/utils";
import { ScrollArea } from "../ui/scroll-area";
import KioskNavbar from "./KioskNavbar";

const UnitFeatures: React.FC<any> = () => {
  const searchParams = useSearchParams();
  const listingId = searchParams.get("listing");
  const isRental = searchParams.get("rental") === "true" ? true : false;
  const [isVideoPlaying, setIsVideoPlaying] = useState<boolean>(false);
  const [currentUnitPlanIndex, setCurrentUnitPlanIndex] = useState<number>(0);
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const kioskProject = localStorage.getItem("kioskProject") || "";
  const { Canvas } = useQRCode();

  const { data: getListing, isLoading: isLoadingListing } =
    useGetListingQuery(listingId);

  const listing = getListing !== undefined ? getListing : null;
  const photos =
    listing?.images?.apartment.length > 0
      ? listing?.images?.apartment
      : listing?.listing_details?.project?.media?.sample_flats.length > 0
        ? listing?.listing_details?.project?.media?.sample_flats
        : listing?.listing_details?.project?.media?.images.length > 0
          ? listing?.listing_details?.project?.media?.images
          : [];

  const config_id =
    (listing && listing.listing_details?.unit_no?.config_id) || "";
  const configuration =
    listing &&
    config_id &&
    listing.listing_details?.project?.configuration?.find(
      (item: any) => item._id === config_id
    );

  // video check if youtube or not
  const video = listing && listing.video ? listing.video : "";

  //   const isYouTubeURL = (video: any) => {
  //     // const dummy_video = "https://www.youtube.com/watch?v=gi1K7Gor1CY";
  //     const regex =
  //       /(?:https?:\/\/)?(?:www\.)?(?:youtube\.com\/(?:[^/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([a-zA-Z0-9_-]{11})/;
  //     const match = video.match(regex);

  //     if (match) {
  //       const videoId = match[1];
  //       return videoId; // Output: gi1K7Gor1CY
  //     } else {
  //     }
  //   };

  //   const isYouTubeVideo = isYouTubeURL(video);

  const vrTour = listing && listing.vrTour ? listing.vrTour : "";

  const keyFeatures =
    listing && listing.key_features?.length > 0 ? listing.key_features : [];
  const furnishingAmenities =
    listing && listing.furnishingAmenities?.length > 0
      ? listing?.furnishingAmenities
      : [];

  const plansImages = [];
  if (configuration && listing) {
    plansImages.push({
      label: "Unit Plan",
      url: `${configuration?.unit_plan}`,
    });
    for (let i = 0; i < listing?.listing_details?.tower.zones.length; i++) {
      for (
        let j = 0;
        j < listing?.listing_details?.tower.zones[i].range.length;
        j++
      ) {
        if (
          String(
            listing?.listing_details?.tower.zones[i].range[j].label
          ).toLowerCase() ===
          String(listing?.listing_details?.unit_no.levelName).toLowerCase()
        ) {
          if (listing?.listing_details?.tower.zones[i].floorPlan !== null) {
            plansImages.push({
              label: "Floor Plan",
              url: `${listing?.listing_details?.tower.zones[i].floorPlan}`,
            });
            break;
          }
        }
      }
    }
  }

  const roomDimensions = configuration && configuration.partitions;

  const bottomOptions = [
    {
      label: "Property Details",
      condition: true,
    },
    {
      label: "Photos",
      condition: true,
    },
    {
      label: "Video",
      condition: video ? true : false,
    },
    {
      label: "VR Tour",
      condition: vrTour ? true : false,
    },
    {
      label: "Apartment Fixtures",
      condition:
        furnishingAmenities && furnishingAmenities.length > 0 ? true : false,
    },
    {
      label: "Key Features",
      condition: true,
    },
    {
      label: "Plans",
      condition: true,
    },
    {
      label: "Room Dimensions",
      condition: true,
    },
  ];

  const handleTabClick = (index: number) => {
    setIsVideoPlaying(false);
    setCurrentSlideIndex(index);
  };

  const videoRef = useRef<HTMLVideoElement>(null);
  const playVideo = () => {
    if (!videoRef.current) return;

    videoRef?.current?.play();
    setIsVideoPlaying(true);
  };

  const pauseVideo = () => {
    if (!videoRef.current) return;

    videoRef?.current?.pause();
    setIsVideoPlaying(false);
  };

  const handleChangeUnitPlan = (forward?: boolean) => {
    if (forward) {
      setCurrentUnitPlanIndex(currentUnitPlanIndex + 1);
    } else {
      setCurrentUnitPlanIndex(currentUnitPlanIndex - 1);
    }
  };

  return (
    <main className="h-full bg-black">
      {/* Top Section */}
      <KioskNavbar
        projectName={kioskProject}
        backButtonText={isRental ? "Back to Rentals" : "Back to Sales"}
      />

      {/* Content Wrapper */}
      {isLoadingListing || !listing ? (
        <div className="relative p-6">
          {/* Heading */}
          <div className="relative flex items-center space-x-8">
            <Skeleton className="h-10 w-[500px] rounded-lg bg-gray-600" />
            <Skeleton className="h-10 w-10 rounded-lg bg-gray-600" />
          </div>

          {/* Rent & Availability */}
          <div className="mt-4 flex opacity-85">
            <Skeleton className="h-10 w-[200px] rounded-lg bg-gray-600" />
            <h2 className="mx-2 text-3xl font-semibold text-white opacity-85">
              &#8226;
            </h2>
            <Skeleton className="h-10 w-[400px] rounded-lg bg-gray-600" />
          </div>

          {/* Details */}
          <div className="mt-8 rounded-3xl bg-white p-4">
            {/* Section 1 */}
            <div className="flex items-center justify-between border-b-2 border-gray-200 p-6">
              <div className="basis-1/2">
                <h3 className="mb-2 text-3xl font-semibold uppercase text-gray-400">
                  Rent
                </h3>
                <Skeleton className="h-10 w-[200px] rounded-lg bg-gray-300" />
              </div>
              <div className="basis-1/2">
                <h3 className="mb-2 text-3xl font-semibold uppercase text-gray-400">
                  Unit type
                </h3>
                <Skeleton className="h-10 w-[200px] rounded-lg bg-gray-300" />
              </div>
            </div>

            {/* Section 1 */}
            <div className="flex items-center justify-between border-b-2 border-gray-200 p-6">
              <div className="basis-1/2">
                <h3 className="mb-2 text-3xl font-semibold uppercase text-gray-400">
                  Entry
                </h3>
                <Skeleton className="h-10 w-[200px] rounded-lg bg-gray-300" />
              </div>
              <div className="basis-1/2">
                <h3 className="mb-2 text-3xl font-semibold uppercase text-gray-400">
                  Exit
                </h3>
                <Skeleton className="h-10 w-[200px] rounded-lg bg-gray-300" />
              </div>
            </div>

            {/* Section 1 */}
            <div className="flex items-center justify-between border-b-2 border-gray-200 p-6">
              <div className="basis-1/2">
                <h3 className="mb-2 text-3xl font-semibold uppercase text-gray-400">
                  View
                </h3>
                <Skeleton className="h-10 w-[200px] rounded-lg bg-gray-300" />
              </div>
              <div className="basis-1/2">
                <h3 className="mb-2 text-3xl font-semibold uppercase text-gray-400">
                  Flooring
                </h3>
                <Skeleton className="h-10 w-[200px] rounded-lg bg-gray-300" />
              </div>
            </div>

            {/* Section 1 */}
            <div className="flex items-center justify-between border-b-2 border-gray-200 p-6">
              <div className="basis-1/2">
                <h3 className="mb-2 text-3xl font-semibold uppercase text-gray-400">
                  BHK
                </h3>
                <Skeleton className="h-10 w-[200px] rounded-lg bg-gray-300" />
              </div>
              <div className="basis-1/2">
                <h3 className="mb-2 text-3xl font-semibold uppercase text-gray-400">
                  No. of balconies
                </h3>
                <Skeleton className="h-10 w-[200px] rounded-lg bg-gray-300" />
              </div>
            </div>

            {/* Section 1 */}
            <div className="flex items-center justify-between border-b-2 border-gray-200 p-6">
              <div className="basis-1/2">
                <h3 className="mb-2 text-3xl font-semibold uppercase text-gray-400">
                  No. of bathrooms
                </h3>
                <Skeleton className="h-10 w-[200px] rounded-lg bg-gray-300" />
              </div>
              <div className="basis-1/2">
                <h3 className="mb-2 text-3xl font-semibold uppercase text-gray-400">
                  No. of Parking
                </h3>
                <Skeleton className="h-10 w-[200px] rounded-lg bg-gray-300" />
              </div>
            </div>

            {/* Section 1 */}
            <div className="flex items-center justify-between border-b-2 border-gray-200 p-6">
              <div className="basis-1/2">
                <h3 className="mb-2 text-3xl font-semibold uppercase text-gray-400">
                  No. of lifts
                </h3>
                <Skeleton className="h-10 w-[200px] rounded-lg bg-gray-300" />
              </div>
              <div className="basis-1/2">
                <h3 className="mb-2 text-3xl font-semibold uppercase text-gray-400">
                  Carpet Area
                </h3>
                <Skeleton className="h-10 w-[200px] rounded-lg bg-gray-300" />
              </div>
            </div>

            {/* Section 1 */}
            <div className="flex items-center justify-between p-6">
              <div className="basis-1/2">
                <h3 className="mb-2 text-3xl font-semibold uppercase text-gray-400">
                  Built-up Area
                </h3>
                <Skeleton className="h-10 w-[200px] rounded-lg bg-gray-300" />
              </div>
              <div className="basis-1/2">
                <h3 className="mb-2 text-3xl font-semibold uppercase text-gray-400">
                  Usable Area
                </h3>
                <Skeleton className="h-10 w-[200px] rounded-lg bg-gray-300" />
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="relative mt-24 p-6">
          <div className="flex items-center justify-between">
            {/* Heading */}
            <div className="relative flex flex-col">
              <h1 className="text-5xl font-bold text-white">
                {listing.listing_details.listing_name}
              </h1>

              {/* Rent/Sale & Availability */}
              <div className="mt-4 flex opacity-85">
                <h2 className="text-3xl font-semibold text-white opacity-85">
                  &#8377;{" "}
                  {isRental
                    ? formatNumber(listing.commercial_details.monthly_rent)
                    : formatNumber(
                        listing.commercial_details.sale_considration
                      )}
                </h2>
                {isRental && (
                  <>
                    <h2 className="mx-2 text-3xl font-semibold text-white opacity-85">
                      &#8226;
                    </h2>
                    <h2 className="text-3xl font-semibold text-white opacity-85">
                      {availabilityStatus(
                        listing.commercial_details.available_from
                      )}
                    </h2>
                  </>
                )}
              </div>
            </div>

            {/* QRCode */}
            <div className="flex h-40 w-40 items-center justify-center overflow-hidden rounded-xl bg-white">
              <Canvas
                text={`https://www.rezide.in/listing/${listingId}`}
                options={{
                  errorCorrectionLevel: "M",
                  scale: 4,
                  color: {
                    dark: "#000000",
                    light: "#FFFFFF",
                  },
                }}
              />
            </div>
          </div>

          {/* Details */}
          {currentSlideIndex === 0 && (
            <div className="mt-24 rounded-3xl bg-white p-4">
              {/* Section 1 */}
              <div className="flex items-center justify-between border-b-2 border-gray-200 p-6">
                <div className="basis-1/2">
                  <h3 className="mb-2 text-3xl font-semibold uppercase text-gray-400">
                    {isRental ? "Rent" : "Sale Price"}
                  </h3>
                  <p className="text-3xl font-medium uppercase text-black">
                    &#8377;{" "}
                    {isRental
                      ? formatNumber(listing.commercial_details.monthly_rent)
                      : formatNumber(
                          listing.commercial_details.sale_considration
                        )}
                  </p>
                </div>
                <div className="basis-1/2">
                  <h3 className="mb-2 text-3xl font-semibold uppercase text-gray-400">
                    Unit type
                  </h3>
                  <p className="text-3xl font-medium uppercase text-black">
                    {listing.listing_details.unit_type}
                  </p>
                </div>
              </div>

              {/* Section 1 */}
              <div className="flex items-center justify-between border-b-2 border-gray-200 p-6">
                <div className="basis-1/2">
                  <h3 className="mb-2 text-3xl font-semibold uppercase text-gray-400">
                    Entry
                  </h3>
                  <p className="text-3xl font-medium uppercase text-black">
                    {
                      Directions[
                        listing.listing_details
                          .entry_direction as keyof typeof Directions
                      ]
                    }
                  </p>
                </div>
                <div className="basis-1/2">
                  <h3 className="mb-2 text-3xl font-semibold uppercase text-gray-400">
                    Exit
                  </h3>
                  <p className="text-3xl font-medium uppercase text-black">
                    {
                      Directions[
                        listing.listing_details
                          .exit_direction as keyof typeof Directions
                      ]
                    }
                  </p>
                </div>
              </div>

              {/* Section 1 */}
              <div className="flex items-center justify-between border-b-2 border-gray-200 p-6">
                <div className="basis-1/2">
                  <h3 className="mb-2 text-3xl font-semibold uppercase text-gray-400">
                    View
                  </h3>
                  <p className="text-3xl font-medium uppercase text-black">
                    {listing.listing_details.view}
                  </p>
                </div>
                <div className="basis-1/2">
                  <h3 className="mb-2 text-3xl font-semibold uppercase text-gray-400">
                    Flooring
                  </h3>
                  <p className="text-3xl font-medium uppercase text-black">
                    {listing.listing_details.flooring?.name}
                  </p>
                </div>
              </div>

              {/* Section 1 */}
              <div className="flex items-center justify-between border-b-2 border-gray-200 p-6">
                <div className="basis-1/2">
                  <h3 className="mb-2 text-3xl font-semibold uppercase text-gray-400">
                    BHK
                  </h3>
                  <p className="text-3xl font-medium uppercase text-black">
                    {listing.listing_details.bhk?.name}
                  </p>
                </div>
                <div className="basis-1/2">
                  <h3 className="mb-2 text-3xl font-semibold uppercase text-gray-400">
                    No. of balconies
                  </h3>
                  <p className="text-3xl font-medium uppercase text-black">
                    {listing.listing_details.no_of_balconies}
                  </p>
                </div>
              </div>

              {/* Section 1 */}
              <div className="flex items-center justify-between border-b-2 border-gray-200 p-6">
                <div className="basis-1/2">
                  <h3 className="mb-2 text-3xl font-semibold uppercase text-gray-400">
                    No. of bathrooms
                  </h3>
                  <p className="text-3xl font-medium uppercase text-black">
                    {listing.listing_details.no_of_bathrooms}
                  </p>
                </div>
                <div className="basis-1/2">
                  <h3 className="mb-2 text-3xl font-semibold uppercase text-gray-400">
                    No. of Parking
                  </h3>
                  <p className="text-3xl font-medium uppercase text-black">
                    {listing.listing_details.no_of_parkings}
                  </p>
                </div>
              </div>

              {/* Section 1 */}
              <div className="flex items-center justify-between border-b-2 border-gray-200 p-6">
                <div className="basis-1/2">
                  <h3 className="mb-2 text-3xl font-semibold uppercase text-gray-400">
                    No. of lifts
                  </h3>
                  <p className="text-3xl font-medium uppercase text-black">
                    {listing.listing_details.no_of_lifts ??
                      listing.listing_details.no_of_passenger_lifts}
                  </p>
                </div>
                <div className="basis-1/2">
                  <h3 className="mb-2 text-3xl font-semibold uppercase text-gray-400">
                    Carpet Area
                  </h3>
                  <p className="text-3xl font-medium uppercase text-black">
                    {listing.listing_details.area} sqft.
                  </p>
                </div>
              </div>

              {/* Section 1 */}
              <div className="flex items-center justify-between p-6">
                <div className="basis-1/2">
                  <h3 className="mb-2 text-3xl font-semibold uppercase text-gray-400">
                    Built-up Area
                  </h3>
                  <p className="text-3xl font-medium uppercase text-black">
                    {configuration?.built_up_area} sqft.
                  </p>
                </div>
                <div className="basis-1/2">
                  <h3 className="mb-2 text-3xl font-semibold uppercase text-gray-400">
                    Sellable Area
                  </h3>
                  <p className="text-3xl font-medium uppercase text-black">
                    {configuration?.total_sellable_area} sqft.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Photos */}
          {currentSlideIndex === 1 && (
            <ScrollArea className="mt-24 h-[1250px] bg-black">
              <div className="grid grid-cols-2 gap-8">
                {photos &&
                  photos.length > 0 &&
                  photos.map(
                    (
                      photo: { url: string; _id: string; label: string },
                      index: number
                    ) => (
                      <div
                        className="relative flex h-[400px] w-full items-end overflow-hidden rounded-2xl px-6 py-6 text-left shadow-[rgba(255,255,255,0.3)_10px_5px_30px_0px]"
                        key={index}
                      >
                        {
                          <Image
                            src={`${photoBaseURL}/${photo.url}`}
                            alt={photo.label}
                            width={400}
                            height={400}
                            className="absolute left-0 top-0 h-full w-full object-cover opacity-100"
                            priority
                          />
                        }
                        <div className="relative flex w-full items-end justify-between">
                          <p className="mr-20 basis-3/4 text-4xl font-medium leading-normal text-white">
                            {photo.label}
                          </p>
                          {/* <MdAspectRatio className="text-gray-200 h-12 w-12" onClick={() => handleAmenityClick(index)} /> */}
                        </div>
                      </div>
                    )
                  )}
              </div>
            </ScrollArea>
          )}

          {/* Video */}
          {currentSlideIndex === 2 && (
            <div className="mt-96 grid h-full grid-cols-1">
              {video && (
                <div className="relative">
                  <video
                    controls
                    loop
                    src={`https://cdn.rezide.in/images/${listing && video}.mp4`}
                    width="100%"
                    height="100%"
                  >
                    <p className="text-white">
                      Your browser does not support the video tag.
                    </p>
                  </video>
                  {/* {
                                                    !isVideoPlaying ? (
                                                        <Button className="text-4xl backdrop-blur-lg bg-white/30 text-white uppercase absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 p-16 rounded-3xl font-bold hover:bg-white/30" onClick={playVideo}><MdPlayCircleOutline className="h-12 w-12 mr-2" />Play Video</Button>
                                                    ) : (
                                                        <Button className="text-4xl backdrop-blur-lg bg-white/30 text-white uppercase absolute right-10 top-10 p-12 rounded-3xl font-bold hover:bg-white/30" onClick={pauseVideo}><MdPauseCircleOutline className="h-12 w-12 mr-2" /></Button>
                                                    )
                                                } */}
                </div>
              )}
              {/* isYouTubeVideo ? (
                                    <iframe
                                        src={`https://www.youtube.com/embed/${listing && isYoutubeVideo}`}
                                        name="listing video"
                                        width="100%"
                                        height="750px"
                                        allow="fullscreen; accelerometer; gyroscope; magnetometer; vr"
                                    ></iframe>
                                    ) : (
                                    video && (
                                    <video
                                        controls
                                        src={`https://cdn.rezide.in/images/${listing && video}.mp4`}
                                        width="100%"
                                        height="100%"
                                    ></video>
                                    )
                                    ) */}
            </div>
          )}

          {/* VR Tour */}
          {currentSlideIndex === 3 && (
            <iframe
              src={`${vrTour}`}
              name="VR Tour"
              width="100%"
              height="100%"
              className="z-10 mt-52 h-[800px] w-full rounded-3xl"
            ></iframe>
          )}

          {/* Apartment Fixtures */}
          {currentSlideIndex === 4 && furnishingAmenities && (
            <div className="mt-24 rounded-3xl bg-white p-8">
              <div className="grid grid-cols-2 gap-4">
                {furnishingAmenities.map((fixture: string, index: number) => (
                  <div
                    className="flex items-center gap-4 border-b-2 border-gray-200 py-4"
                    key={index}
                  >
                    <Image
                      src={`https://api.rezide.in/v1/admin/repository/amenities/icon/${fixture}.svg`}
                      width={40}
                      height={40}
                      alt="fixture icon"
                      priority
                      className="mr-2 h-16 w-16 object-contain"
                    />
                    <h3 className="mb-2 text-3xl font-semibold uppercase text-black">
                      {fixture}
                    </h3>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Key Features */}
          {currentSlideIndex === 5 && (
            <ScrollArea className="mb-2 mt-24 h-[1250px]">
              <div className="grid grid-cols-2 gap-8">
                {keyFeatures &&
                  keyFeatures.map((feature: string, index: number) => (
                    <div
                      className="flex items-start rounded-3xl bg-white px-12 py-12 text-left"
                      key={index}
                    >
                      <p className="text-5xl font-medium leading-normal text-black">
                        {feature}
                      </p>
                    </div>
                  ))}
              </div>
            </ScrollArea>
          )}

          {/* Plans */}
          {currentSlideIndex === 6 && plansImages && plansImages.length > 0 && (
            <>
              <div className="relative mb-12 mt-24 h-[1000px] rounded-3xl bg-white">
                <Image
                  src={`${photoBaseURL}/${plansImages[currentUnitPlanIndex].url}`}
                  alt={`${plansImages[currentUnitPlanIndex].label}`}
                  fill
                  className="h-full w-full object-contain"
                />
              </div>
              <div className="flex items-center justify-between rounded-3xl bg-gray-400 p-12">
                {currentUnitPlanIndex > 0 ? (
                  <MdArrowBackIosNew
                    className="h-14 w-14 text-white"
                    onClick={() => handleChangeUnitPlan(false)}
                  />
                ) : (
                  <div className="w-14"></div>
                )}
                <h2 className="text-5xl font-medium uppercase text-white">
                  {plansImages[currentUnitPlanIndex].label}
                </h2>
                {plansImages.length > 1 &&
                currentUnitPlanIndex < plansImages.length - 1 ? (
                  <MdArrowForwardIos
                    className="h-14 w-14 text-white"
                    onClick={() => handleChangeUnitPlan(true)}
                  />
                ) : (
                  <div className="w-14"></div>
                )}
              </div>
            </>
          )}

          {/* Room Dimensions */}
          {currentSlideIndex === 7 && roomDimensions && (
            <div className="relative mt-16 h-auto rounded-3xl bg-white px-6">
              <h1 className="border-b-2 border-gray-400 py-8 text-center text-5xl font-semibold uppercase text-gray-400">
                Area (L X B)
              </h1>
              <div className="grid grid-cols-2">
                {roomDimensions.length > 0 &&
                  roomDimensions.map((dimension: any, index: number) => (
                    <div
                      key={index}
                      className="border-b-2 border-gray-300 py-8"
                    >
                      <h2 className="mb-4 text-4xl font-medium uppercase text-gray-400">
                        {dimension.name}
                      </h2>
                      <h2 className="mb-2 text-4xl font-medium text-black">
                        {roundToTwoDecimals(dimension.TotalArea)} sq.ft.
                      </h2>
                      <span className="text-2xl text-muted-foreground">
                        ({dimension.length_ft}&apos;{dimension.length_inch}
                        &quot; X {dimension.breadth_ft}&apos;
                        {dimension.breadth_inch}&quot;)
                      </span>
                    </div>
                  ))}
              </div>
            </div>
          )}

          {/* I'm Interested Button */}
          {currentSlideIndex === 0 && (
            <div className="flex justify-center">
              <Button
                className="mt-8 w-[800px] rounded-lg bg-red-600 p-12 text-3xl font-bold uppercase text-white"
                asChild
              >
                <Link
                  href={{
                    pathname: `/kiosk/${kioskProject}/interested`,
                    query: {
                      listingId: listingId,
                      listingName: listing.listing_details.listing_name,
                    },
                  }}
                >
                  I&apos;m Interested
                </Link>
              </Button>
            </div>
          )}
        </div>
      )}

      {/* Button Slider */}
      <Carousel
        className="fixed bottom-0 -ml-0 w-full"
        opts={{
          loop: true,
          align: "start",
        }}
      >
        <CarouselContent>
          {bottomOptions.map(
            (
              { label, condition }: { label: string; condition: boolean },
              index: number
            ) => {
              if (condition) {
                return (
                  <CarouselItem
                    className="h-32 w-1/4 basis-1/4 pl-0"
                    key={index}
                  >
                    <Button
                      className={cn(
                        "h-full w-full text-wrap rounded-none border-r-2 border-black bg-white text-3xl font-bold uppercase text-black hover:text-white",
                        index === currentSlideIndex
                          ? "bg-black text-white"
                          : "bg-white text-black"
                      )}
                      onClick={() => handleTabClick(index)}
                    >
                      {label}
                    </Button>
                  </CarouselItem>
                );
              }
            }
          )}
        </CarouselContent>
      </Carousel>
    </main>
  );
};

export default UnitFeatures;
