import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Card } from "@/components/ui/card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { TabElement } from "@/components/elements/TabElement";
import { cn } from "@/lib/utils";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "../ui/carousel";
import {
  useGetLandmarksQuery,
  useGetLocalitiesFilterQuery,
  useGetLocalitiesQuery,
} from "@/lib/slice/api/localityApiSlice";

import { Separator } from "../ui/separator";
import IframeSection from "./IframeSection";

interface LocalityCardProps {
  className?: string;
  data?: {
    address?: {
      city?: string;
      country?: string;
      locality?: string;
      pincode?: string;
      region?: string;
      sub_region?: string;
      state?: string;
      line1?: string;
      line2?: string;
    };
    coordinates: {
      latitude: string;
      longitude: string;
    };
  };
  projectId?: string;
}

interface Landmark {
  _id: string;
  projectId: string;
  category: string[];
  latitude: number;
  longitude: number;
  distance: number;
  icon: string;
  icon_background_color: string;
  placeName: string;
  placeId: string;
}

const LocalityCardProjectDetails = ({
  data,
  className,
  projectId,
}: LocalityCardProps) => {
  const isMobile = useMediaQuery("(max-width: 430px)");
  const [currentCategory, setCurrentCategory] = useState("school");

  const [selectedLandmark, setSelectedLandmark] = useState<Landmark | null>(
    null
  );
  const iframeRef = useRef<HTMLDivElement | null>(null); // <-- ref for iframe container

  const args = new URLSearchParams();
  args.set("page", "1");
  args.set("pageSize", "1");
  const url = args.toString();

  const filterDataSearch = {
    sub_regions: null,
    regions: null,
    searchQuery: [data?.address?.locality ?? ""],
  };

  const { data: localities, isLoading: isLocalitiesLoading } =
    useGetLocalitiesFilterQuery({
      url,
      filterDataSearch,
    });

  useEffect(() => {
    if (localities) {
      console.log("Localities Data:", localities);
    }
  }, [localities]);

  // without marker
  // const generateMapUrl = (landmarks: Landmark[]) => {
  //   if (!landmarks || landmarks.length === 0) return "";

  //   const baseUrl =
  //     "https://www.google.com/maps/embed/v1/view?key=AIzaSyBUixwmyGczRlc8xBi0FWFp5OTkD1ZDryI";
  //   return `${baseUrl}&center=${landmarks[0].latitude},${landmarks[0].longitude}&zoom=14`;
  // };

  // const generateMapUrl = (landmarks: Landmark[]) => {
  //   if (!landmarks || landmarks.length === 0) return "";

  //   const baseUrl =
  //     "https://www.google.com/maps/embed/v1/place?key=AIzaSyBUixwmyGczRlc8xBi0FWFp5OTkD1ZDryI";
  //   const placeMarkers = landmarks
  //     .map(
  //       (lm) =>
  //         `&markers=${lm.latitude},${lm.longitude}&q=place_id:${lm.placeId}`
  //     )
  //     .join("");

  //   return `${baseUrl}&center=${landmarks[0].latitude},${landmarks[0].longitude}&zoom=14${placeMarkers}`;
  // };

  // static
  // const generateMapUrl = (landmarks: Landmark[]) => {
  //   if (!landmarks || landmarks.length === 0) return "";

  //   const baseUrl =
  //     "https://maps.googleapis.com/maps/api/staticmap?key=AIzaSyBUixwmyGczRlc8xBi0FWFp5OTkD1ZDryI";
  //   const markerParams = landmarks
  //     .map((lm) => `${lm.latitude},${lm.longitude}`)
  //     .join("|");

  //   return `${baseUrl}&size=600x300&markers=${markerParams}&zoom=14`;
  // };

  const generateInteractiveMapUrl = (landmark: Landmark | null) => {
    const key = "AIzaSyBUixwmyGczRlc8xBi0FWFp5OTkD1ZDryI";

    if (landmark && data?.coordinates) {
      const { latitude: projLat, longitude: projLng } = data.coordinates;
      const { latitude: landLat, longitude: landLng } = landmark;

      return `https://www.google.com/maps/embed/v1/directions?key=${key}&origin=${projLat},${projLng}&destination=${landLat},${landLng}&mode=driving`;
    } else if (data?.coordinates) {
      // Default project coordinates with marker
      const { latitude, longitude } = data.coordinates;
      console.log("coordinates", latitude, longitude);
      console.log(
        "url",
        `https://www.google.com/maps/embed/v1/place?key=${key}&q=${latitude},${longitude}&zoom=14`
      );
      return `https://www.google.com/maps/embed/v1/place?key=${key}&q=${latitude},${longitude}&zoom=16`;
    }

    return "";
  };

  const generateStaticMapUrl = (landmark: Landmark | null) => {
    const key = "AIzaSyBUixwmyGczRlc8xBi0FWFp5OTkD1ZDryI";

    if (!data?.coordinates) return "";

    const { latitude: projLat, longitude: projLng } = data.coordinates;

    if (landmark) {
      const { latitude: landLat, longitude: landLng } = landmark;

      // Two markers + route line
      return `https://maps.googleapis.com/maps/api/staticmap?key=${key}&size=600x300&markers=color:blue%7C${projLat},${projLng}&markers=color:red%7C${landLat},${landLng}&path=color:0x0000ff|weight:4|${projLat},${projLng}|${landLat},${landLng}&zoom=14`;
    }

    // Only project marker
    return `https://maps.googleapis.com/maps/api/staticmap?key=${key}&size=600x300&markers=color:blue%7C${projLat},${projLng}&zoom=14`;
  };

  const imageUrl = `http://api.rezide.in/v1/admin/file/upload/${localities?.data[0]?.media?.images[0]?.url}`;

  const { data: landmarks, isLoading: isLandmarksLoading } =
    useGetLandmarksQuery({
      projectId,
      category: currentCategory,
    });

  // useEffect(() => {
  //   if (landmarks?.data?.length > 0 && !selectedLandmark) {
  //     console.log("Landmarks Data:", landmarks);
  //     // Set default landmark only if user hasn't selected one
  //     setSelectedLandmark(landmarks.data[0]);
  //   }
  // }, [landmarks, selectedLandmark]);

  const categoryTab = [
    { label: "Schools", input: "school" },
    { label: "Railway Stations", input: "train_station" },
    { label: "Metro Stations", input: "subway_station" },
    { label: "Airports", input: "airport" },
    { label: "Malls", input: "mall" },
    { label: "Hospitals", input: "hospital" },
  ];

  const handleTabChange = (category: string) => {
    setCurrentCategory(category);
    setSelectedLandmark(null);
  };

  const handleLandmarkClick = (landmark: Landmark) => {
    if (selectedLandmark?._id === landmark._id) {
      setSelectedLandmark(null);
    } else {
      setSelectedLandmark(landmark);

      if (isMobile && iframeRef.current) {
        setTimeout(() => {
          iframeRef.current!.scrollIntoView({
            behavior: "smooth",
            block: "start",
          });
        }, 200);
      }
    }
  };

  const formatDistance = (distance: unknown) => {
    const value = Number(distance);
    return Number.isFinite(value) ? value.toFixed(2) : "0.00";
  };

  useEffect(() => {
    console.log("selectedLandmark", selectedLandmark);
    console.log("currentCategory", currentCategory);
  }, [selectedLandmark, currentCategory]);

  const tabTriggerStyle = `
  whitespace-nowrap
  px-4 py-1.5
  text-sm font-medium
  rounded-lg
  border border-gray-500
  bg-white text-gray-800
  transition-colors duration-200
  data-[state=active]:bg-black
  data-[state=active]:text-white
  data-[state=active]:border-black
  focus:outline-none
`;

  return (
    <Card
      className={cn(
        "mt-3 h-auto rounded-xl border-transparent bg-white shadow-none before:blur-3xl md:shadow-md lg:rounded-md lg:border lg:border-[#BDBDBD] lg:shadow-none",
        className
      )}
    >
      <div className="overflow-x-auto">
        <div className="grid gap-8 p-2 md:p-6">
          <div className="grid grid-cols-1 gap-8 p-2 md:p-6 lg:grid-cols-2">
            {/* Image Section */}
            <div
              className={cn(
                "relative w-full",
                isMobile ? "h-[130px] min-h-[130px]" : "h-[300px] min-h-[300px]"
              )}
            >
              <Link
                href={`/locality/${localities?.data[0]?._id}`}
                className="absolute inset-0 h-full w-full"
                target="_blank"
              >
                <img
                  src={imageUrl}
                  alt={data?.address?.locality}
                  className="absolute inset-0 h-full w-full rounded-xl object-cover"
                />
                <div className="absolute inset-0 h-full w-full rounded-xl bg-black/40">
                  <h3 className="absolute bottom-4 left-1/2 z-20 -translate-x-1/2 transform whitespace-nowrap text-center text-lg font-semibold text-white">
                    Explore
                    {!isLocalitiesLoading && (
                      <span className="ml-1 text-blue-500">
                        {data?.address?.locality ? data?.address?.locality : ""}
                      </span>
                    )}
                  </h3>
                </div>
              </Link>
            </div>

            {/* Iframe Section */}
            <div
              ref={iframeRef}
              className="relative flex h-[300px] min-h-[300px]"
            >
              {/* <iframe
                src={generateInteractiveMapUrl(selectedLandmark)}
                width="100%"
                height="300"
                style={{ border: "0" }}
                loading="lazy"
                allowFullScreen
                className="rounded-xl"
              /> */}
              {selectedLandmark && (
                <iframe
                  src={`https://www.google.com/maps/embed/v1/directions?key=AIzaSyBUixwmyGczRlc8xBi0FWFp5OTkD1ZDryI&origin=${data?.coordinates.latitude},${data?.coordinates.longitude}&destination=${selectedLandmark.latitude},${selectedLandmark.longitude}&mode=driving`}
                  width="100%"
                  height="300"
                  style={{ border: "0" }}
                  loading="lazy"
                  allowFullScreen
                  className="rounded-xl"
                />
              )}

              <IframeSection
                projectCoordinates={
                  data?.coordinates ?? { latitude: "0", longitude: "0" }
                }
                className={!selectedLandmark ? "" : "hidden"}
                landmarks={landmarks?.data ?? []} // ensure empty array instead of undefined
                isMobile={isMobile}
              />
              {/* <img
                src={generateStaticMapUrl(selectedLandmark)}
                alt="Map with project and landmark"
                className="h-full w-full rounded-xl object-cover"
              />

              {selectedLandmark && (
                <div className="absolute bottom-2 left-2 right-2 flex items-center justify-between rounded bg-white/90 px-3 py-1 text-sm font-semibold text-gray-800 shadow">
                  <span className="max-w-[70%] truncate">
                    {selectedLandmark.placeName}
                  </span>
                  <span className="flex-shrink-0">
                    {formatDistance(selectedLandmark.distance)} km
                  </span>
                </div>
              )} */}
            </div>
          </div>

          <div className=" w-full overflow-y-hidden overflow-x-auto">
            <TabElement
              tabList="flex overflow-x-auto no-scrollbar justify-start  lg:pl-0 overflow-y-hidden space-x-2"
              className="bg-transparent"
              defaultValue="tab-schools"
              tabs={categoryTab.map((tab) => ({
                id: tab.label,
                label: tab.label,
                tabTrigger: {
                  className: tabTriggerStyle,
                  onClick: () => handleTabChange(tab.input),
                },
                content: () => (
                  // <Carousel className="my-10 w-full">
                  //   <CarouselContent className={cn(isMobile && "-ml-4")}>
                  //     {isLandmarksLoading ? (
                  //       <div className="flex items-center justify-center">
                  //         <p>Loading landmarks...</p>
                  //       </div>
                  //     ) : Array.isArray(landmarks?.data) &&
                  //       landmarks?.data?.length > 0 ? (
                  //       landmarks?.data?.map((landmark: Landmark) => (
                  //         <CarouselItem
                  //           key={landmark._id}
                  //           className={cn(
                  //             "basis-1/4",
                  //             isMobile && "basis-2/3 pl-4"
                  //           )}
                  //         >
                  //           <div className="rounded-2xl border border-[#EAEAEA] bg-gray-100 p-2">
                  //             <h3 className="flex w-full truncate text-sm font-semibold text-[#6D6D6D]">
                  //               <span className="pr-2">
                  //                 <img
                  //                   src={landmark?.icon}
                  //                   alt={landmark?.placeName}
                  //                   className="h-6 w-6"
                  //                 />
                  //               </span>
                  //               <span className="max-w-[180px] truncate">
                  //                 {landmark?.placeName}
                  //               </span>
                  //             </h3>
                  //             <p className="p-2 text-sm font-normal text-[#242424]">
                  //               {landmark?.distance?.toFixed(2)} kms
                  //             </p>
                  //           </div>
                  //         </CarouselItem>
                  //       ))
                  //     ) : (
                  //       <p className="pl-4 text-sm font-normal text-[#242424]">
                  //         No landmarks available
                  //       </p>
                  //     )}
                  //   </CarouselContent>
                  // </Carousel>

                  <div className="my-4 w-full">
                    {/* Add your label here */}
                    <p className="mb-2 text-center text-sm font-medium text-gray-500">
                      Tap a landmark to see live directions
                    </p>
                    <div className={cn(isMobile && "-ml-4")}>
                      {isLandmarksLoading ? (
                        <div className="flex items-center justify-center">
                          <p>Loading landmarks...</p>
                        </div>
                      ) : Array.isArray(landmarks?.data) &&
                        landmarks?.data?.length > 0 ? (
                        landmarks?.data?.map((landmark: Landmark) => (
                          <div
                            key={landmark._id}
                            onClick={() => handleLandmarkClick(landmark)}
                            className={cn(
                              "basis-1/4 cursor-pointer",
                              isMobile && "basis-2/3 pl-4",
                              selectedLandmark?._id === landmark._id &&
                                "bg-blue-100"
                            )}
                          >
                            <div className="flex p-3">
                              <h3 className="flex w-full text-sm font-semibold text-[#6D6D6D]">
                                <span className="pr-2">
                                  <img
                                    src={landmark?.icon}
                                    alt={landmark?.placeName}
                                    className="h-6 w-6"
                                  />
                                </span>
                                <span
                                  className={cn(
                                    isMobile && "max-w-[150px] truncate",
                                    !isMobile && "whitespace-normal"
                                  )}
                                >
                                  {landmark?.placeName}
                                </span>
                              </h3>

                              <p className="w-24 text-sm font-normal text-[#242424]">
                                {formatDistance(landmark?.distance)} kms
                              </p>
                            </div>
                            <Separator />
                          </div>
                        ))
                      ) : (
                        <p className="pl-4 text-sm font-normal text-[#242424]">
                          No landmarks available
                        </p>
                      )}
                    </div>
                  </div>
                ),
              }))}
            />
          </div>
        </div>
      </div>
    </Card>
  );
};

export default LocalityCardProjectDetails;
