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
import ActiveBrokerCarouselItem from "@/components/kiosk/ActiveBrokerCarouseltem";
import { useGetKioskAgentsQuery } from "@/lib/slice/api/kioskApiSlice";

export type Broker = {
  _id: string;
  name: string;
  rera: string;
  logo: string;
  operating: number;
  team: number;
  rental: number;
  sale: number;
  address: string;
  operate_from: string;
  team_members: {
    name: string;
    image: string;
    role: string;
  }[];
};

export default function KioskActiveBrokers() {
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

  const { data: agents } = useGetKioskAgentsQuery(projectId);

  // const {
  //     data: getListings,
  //     isLoading: isLoadingListings,
  // } = useGetListingsQuery({
  //     project_id: project ? project._id : "",
  // });
  // const listings = getListings !== undefined ? getListings : "";
  // const listingsData = listings ? listings.data : "";
  // const listingsArr = listingsData ? listingsData.filter((listing: Listing) => listing?.commercial_details?.property_purpose === (isRental ? "rent" : "sale") && listing?.commercial_details?.availablility_status && listing?.commercial_details?.availablility_status?.name === "Available") : "";

  // const [getBrokerByLisitngId] = useGetBrokerByLisitngIdMutation();

  // useEffect(() => {
  //     if (listingsArr && listingsArr.length > 0) {
  //         const brokerIds = listingsArr.map(
  //             (item: any) => item.broker_and_agent.broker_id
  //         ).filter(
  //             (value: string, index: number, currentValue: string[]) => currentValue.indexOf(value) === index
  //         )

  //         const fetchBrokerData = async () => {
  //             const aData = brokerIds.map(async (item: any) => {
  //                 const data = await getBrokerByLisitngId(item);
  //                 return data;
  //             });

  //             const brokerData = await Promise.all(aData);

  //             const brokerMap = new Map();
  //             for (const broker of brokerData) {
  //                 brokerMap.set(broker.data?.role === "agent" ? broker.data?.agent?._id : broker.data?.manager?._id, broker.data.role === "agent" ? broker.data.agent : broker.data.manager);
  //             }
  //             setBrokers(brokerMap);
  //         };

  //         fetchBrokerData();
  //     }
  // }, [listingsData]);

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

  const brokerData = agents
    ? agents?.data?.map((agent: any) => {
        return {
          _id: agent?.broker?._id,
          name: agent?.broker?.firm_name,
          rera: agent?.broker?.rera_id,
          logo: `https://api.rezide.in/v1/admin/file/upload/${agent?.broker?.logo}`,
          operating: agent?.broker?.operating_since,
          team: agent?.broker?.team_size,
          rental: agent?.broker?.active_rental_listing,
          sale: agent?.broker?.active_sale_listing,
          address: `${agent?.broker?.addresses[0]?.line1}, ${agent?.broker?.addresses[0]?.line2 === "" || agent?.broker?.addresses[0]?.line2 === null || agent?.broker?.addresses[0]?.line2 === undefined ? "" : `${agent?.broker?.addresses[0]?.line2},`} ${agent?.broker?.addresses[0]?.city}, ${agent?.broker?.addresses[0]?.state}, ${agent?.broker?.addresses[0]?.pincode}`,
          team_members: [
            {
              name: agent?.agent?.name,
              image: `https://api.rezide.in/v1/admin/file/upload/${agent?.agent?.logo}`,
              role: agent?.agent?.role,
            },
          ],
        };
      })
    : [];

  //   const brokerData = [
  //     {
  //       name: "Buildstone Reality Advisors",
  //       rera: "485652469",
  //       logo: "/assets/image/empty.gif",
  //       operating: 2012,
  //       team: 14,
  //       rental: 24,
  //       sale: 10,
  //       address:
  //         "Oberoi Splendor, Jogeshwari - Vikhroli Link Rd, Andheri East, Mumbai, Maharashtra",
  //       team_members: [
  //         {
  //           name: "Shubham Singh",
  //           image: "/assets/image/empty.gif",
  //         },
  //         {
  //           name: "Sidra Khedekar",
  //           image: "/assets/image/empty.gif",
  //         },
  //       ],
  //     },
  //     {
  //       name: "Buildstone Reality Advisors",
  //       rera: "485652469",
  //       logo: "/assets/image/empty.gif",
  //       operating: 2012,
  //       team: 14,
  //       rental: 24,
  //       sale: 10,
  //       address:
  //         "Oberoi Splendor, Jogeshwari - Vikhroli Link Rd, Andheri East, Mumbai, Maharashtra",
  //       team_members: [
  //         {
  //           name: "Shubham Singh",
  //           image: "/assets/image/empty.gif",
  //         },
  //         {
  //           name: "Sidra Khedekar",
  //           image: "/assets/image/empty.gif",
  //         },
  //       ],
  //     },
  //     {
  //       name: "Buildstone Reality Advisors",
  //       rera: "485652469",
  //       logo: "/assets/image/empty.gif",
  //       operating: 2012,
  //       team: 14,
  //       rental: 24,
  //       sale: 10,
  //       address:
  //         "Oberoi Splendor, Jogeshwari - Vikhroli Link Rd, Andheri East, Mumbai, Maharashtra",
  //       team_members: [
  //         {
  //           name: "Shubham Singh",
  //           image: "/assets/image/empty.gif",
  //         },
  //         {
  //           name: "Sidra Khedekar",
  //           image: "/assets/image/empty.gif",
  //         },
  //       ],
  //     },
  //     {
  //       name: "Buildstone Reality Advisors",
  //       rera: "485652469",
  //       logo: "/assets/image/empty.gif",
  //       operating: 2012,
  //       team: 14,
  //       rental: 24,
  //       sale: 10,
  //       address:
  //         "Oberoi Splendor, Jogeshwari - Vikhroli Link Rd, Andheri East, Mumbai, Maharashtra",
  //       team_members: [
  //         {
  //           name: "Shubham Singh",
  //           image: "/assets/image/empty.gif",
  //         },
  //         {
  //           name: "Sidra Khedekar",
  //           image: "/assets/image/empty.gif",
  //         },
  //       ],
  //     },
  //   ];

  return project && brokerData ? (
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
            Active Brokers ({brokerData.length > 0 ? currentSlideIndex + 1 : 0}{" "}
            of {brokerData.length})
          </h1>
          <h2 className="text-4xl font-semibold text-white opacity-75">
            {projectName}
          </h2>
        </div>
      </div>

      {/* Main Card Carousel */}
      {brokerData && brokerData.length > 0 ? (
        <Carousel
          // className="-ml-4 mt-12 w-full"
          setApi={setApi}
          opts={{
            loop: true,
            align: "center",
          }}
        >
          <CarouselContent className="justify-center">
            {brokerData.map(
              (broker: Broker, index: React.Key | null | undefined) => (
                <CarouselItem className="basis-9/12 pl-6" key={index}>
                  <ActiveBrokerCarouselItem
                    className={
                      currentSlideIndex === index ? "scale-100" : "scale-95"
                    }
                    broker={broker}
                  />
                </CarouselItem>
              )
            )}
          </CarouselContent>
        </Carousel>
      ) : (
        <div className="flex h-[calc(100%-350px)] items-center justify-center">
          <p className="text-3xl text-white">No Realtors Available</p>
        </div>
      )}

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
        <CarouselContent className="justify-center">
          {brokerData &&
            brokerData.length > 0 &&
            brokerData.map((broker: Broker, index: number) => (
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
                  {broker.name}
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
