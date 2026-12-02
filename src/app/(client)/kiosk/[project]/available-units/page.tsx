"use client";
import React, { useEffect, useState } from "react";
import {
  Carousel,
  CarouselApi,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import { Button } from "@/components/ui/button";
import AvailableUnitsCarouselCard from "@/components/kiosk/AvailableUnitsCarouselCard";
import {
  useGetProjectsByFiltersQuery,
  useGetProjectsByIDQuery,
} from "@/lib/slice/api/projectApiSlice";
import {
  useGetBrokerByLisitngIdMutation,
  useGetListingsQuery,
} from "@/lib/slice/api/listingApiSlice";
import { cn } from "@/lib/utils";
import { useSearchParams } from "next/navigation";
import KioskNavbar from "@/components/kiosk/KioskNavbar";
import { popAndReturnArray } from "@/utils/helpers";

type Listing = {
  _id: string;
  broker_and_agent: {
    broker_id: string;
  };
  commercial_details: {
    property_purpose: string;
    availablility_status?: {
      name?: string;
    };
  };
};

export default function KioskAvailableUnits() {
  const searchParams = useSearchParams();
  const isRental = searchParams.get("rental") === "true" ? true : false;
  const queryProjectName = localStorage.getItem("kioskProject");
  const projectId = localStorage.getItem("kioskProjectId");
  const [brokers, setBrokers] = useState<Map<string, any>>(new Map());

  const { data: getProjects, isLoading: isLoadingProjects } =
    useGetProjectsByIDQuery({
      projectIds: [projectId ? projectId : ""],
    });
  const project =
    getProjects && getProjects.data?.length > 0 ? getProjects.data[0] : "";
  const projectName = project && project.general_information.project_name;

  const { data: getListings, isLoading: isLoadingListings } =
    useGetListingsQuery({
      project_id: project ? project._id : "",
    });
  const listings = getListings !== undefined ? getListings : "";
  const listingsData = listings ? listings.data : "";
  const listingsArr = listingsData
    ? listingsData.filter(
        (listing: Listing) =>
          listing?.commercial_details?.property_purpose ===
            (isRental ? "rent" : "sale") &&
          listing?.commercial_details?.availablility_status &&
          listing?.commercial_details?.availablility_status?.name ===
            "Available"
      )
    : "";

  const [getBrokerByLisitngId] = useGetBrokerByLisitngIdMutation();

  useEffect(() => {
    if (listingsArr && listingsArr.length > 0) {
      const brokerIds = listingsArr
        .map((item: any) => item.broker_and_agent.broker_id)
        .filter(
          (value: string, index: number, currentValue: string[]) =>
            currentValue.indexOf(value) === index
        );

      const fetchBrokerData = async () => {
        const aData = brokerIds.map(async (item: any) => {
          const data = await getBrokerByLisitngId(item);
          return data;
        });

        const brokerData = await Promise.all(aData);

        const brokerMap = new Map();
        for (const broker of brokerData) {
          brokerMap.set(
            broker.data?.role === "agent"
              ? broker.data?.agent?._id
              : broker.data?.manager?._id,
            broker.data.role === "agent"
              ? broker.data.agent
              : broker.data.manager
          );
        }
        setBrokers(brokerMap);
      };

      fetchBrokerData();
    }
  }, [listingsData]);

  const [api, setApi] = useState<CarouselApi>();
  const [bottomControlsApi, setBottomControlsApi] = useState<CarouselApi>();
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);

  useEffect(() => {
    if (!api) return;

    api.on("scroll", () => {
      if (api.selectedScrollSnap() !== currentSlideIndex) {
        const scrollIndex = api.selectedScrollSnap();

        setCurrentSlideIndex(scrollIndex);
        if (bottomControlsApi) {
          bottomControlsApi.scrollTo(scrollIndex);
        }
      }
    });
  }, [api]);

  const handleTabClick = (index: number) => {
    if (!api) return;
    api.scrollTo(index);
  };

  return project && listings ? (
    <main className="h-full bg-black">
      {/* Background Image */}
      {/* <Image
                    src={projectImage}
                    fill
                    className="h-full w-full bg-secondary object-cover absolute top-0 left-0 opacity-25"
                    alt=""
                    priority
                /> */}

      {/* Top Section */}
      <KioskNavbar projectName={queryProjectName} />

      {/* Content Wrapper */}
      <div className="relative mt-12 p-6">
        {/* Heading */}
        <div className="flex flex-col items-center justify-center">
          <h1 className="mb-4 text-5xl font-bold text-white">
            Available {isRental ? "Rental" : "Sale"} Units (
            {currentSlideIndex + 1} of {listingsArr.length})
          </h1>
          <h2 className="text-4xl font-semibold text-white opacity-75">
            {projectName}
          </h2>
        </div>
      </div>

      {/* Main Card Carousel */}
      <Carousel
        className="-ml-4 mt-12 w-full"
        opts={{
          align: "center",
          loop: true,
        }}
        setApi={setApi}
      >
        <CarouselContent>
          {listingsArr &&
            listingsArr.map(
              (listing: Listing, index: React.Key | null | undefined) => (
                <CarouselItem className="basis-9/12 pl-6" key={index}>
                  <AvailableUnitsCarouselCard
                    className={
                      currentSlideIndex === index ? "scale-100" : "scale-95"
                    }
                    showInterested={currentSlideIndex === index}
                    listing={listing}
                    broker={brokers.get(listing?.broker_and_agent?.broker_id)}
                    isRental={isRental}
                  />
                </CarouselItem>
              )
            )}
        </CarouselContent>
      </Carousel>

      {/* Bottom Slider */}
      <Carousel
        className="fixed bottom-0 -ml-0 w-full"
        opts={{
          align: "center",
          loop: true,
          dragFree: true,
        }}
        setApi={setBottomControlsApi}
      >
        <CarouselContent>
          {listingsArr &&
            listingsArr.map((listing: any, index: number) => (
              <CarouselItem className="h-32 basis-1/4 pl-0" key={index}>
                <Button
                  className={cn(
                    "h-full w-full text-wrap rounded-none border-r-2 border-black bg-white px-6 text-2xl font-bold uppercase text-black hover:text-white",
                    currentSlideIndex === index
                      ? "bg-black text-white"
                      : "bg-white text-black"
                  )}
                  onClick={() => handleTabClick(index)}
                >
                  {listing?.listing_details?.listing_name &&
                    popAndReturnArray(
                      listing?.listing_details?.listing_name.split(",")
                    ).join(", ")}
                </Button>
              </CarouselItem>
            ))}
        </CarouselContent>
      </Carousel>
    </main>
  ) : (
    <main className="flex h-full w-full items-center justify-center bg-black">
      <p className="text-3xl text-white">Loading Project...</p>
    </main>
  );
}
