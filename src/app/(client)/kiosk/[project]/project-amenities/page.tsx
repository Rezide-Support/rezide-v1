'use client';
import React, { useState } from "react";
import { MdAspectRatio, MdKeyboardArrowLeft, MdKeyboardArrowRight, MdOutlineQrCodeScanner } from "react-icons/md";
import { useGetProjectsByIDQuery } from "@/lib/slice/api/projectApiSlice";
import Link from "next/link";
import { ScrollArea } from "@/components/ui/scroll-area";
import { UniqueAmenity } from "@/dtos/Listing";
import Image from "next/image";
import { photoBaseURL } from "@/utils/urls";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";
import { Carousel, CarouselContent, CarouselItem } from "@/components/ui/carousel";
import KioskNavbar from "@/components/kiosk/KioskNavbar";
import { useQRCode } from "next-qrcode";

export default function KioskProjectAmenities() {
    const queryProjectName = localStorage.getItem("kioskProject");
    const projectId = localStorage.getItem("kioskProjectId");

    const [showIndividualAmenity, setShowIndividualAmenity] = useState<boolean>(false);
    const [amenityIndex, setAmenityIndex] = useState<number>(0);
    const [amenityImageIndex, setAmenityImageIndex] = useState<number>(0);

    const {
        data: getProjects,
        isLoading: isLoadingProjects,
    } = useGetProjectsByIDQuery({
        projectIds: [projectId ? projectId : ""],
    });
    const project = getProjects && getProjects.data?.length > 0 ? getProjects.data[0] : "";
    const projectName = project ? project.general_information.project_name : "";
    const amenities = project && project.media.amenities.length > 0 ? project.media.amenities : "";

    const uniqueAmenities: UniqueAmenity[] = [];

    if (amenities && amenities.length > 0) {
        for (const amenity of amenities) {
            const existingAmenityIndex = uniqueAmenities.findIndex((a) => a.label === amenity.label);

            if (existingAmenityIndex === -1) {
                uniqueAmenities.push({
                    _id: amenity._id,
                    label: amenity.label,
                    images: [amenity.url]
                });
            } else {
                uniqueAmenities[existingAmenityIndex].images.push(amenity.url);
            }
        }
    }

    const handleAmenityClick = (amenityIndex: number) => {
        setShowIndividualAmenity(true);
        setAmenityIndex(amenityIndex);
        setAmenityImageIndex(0);
    };

    const handleAmenityImageClick = (forward: boolean) => {
        setAmenityImageIndex((prevAmenityImageIndex) => {
            const nextImageIndex = forward ? prevAmenityImageIndex + 1 : prevAmenityImageIndex - 1;
            if (nextImageIndex > uniqueAmenities[amenityIndex].images.length - 1) {
                return 0;
            } else if (nextImageIndex < 0) {
                return uniqueAmenities[amenityIndex].images.length - 1;
            } else {
                return nextImageIndex;
            }
        });
    }

    const { Canvas } = useQRCode();

    return (
        <main className="bg-black flex flex-col h-screen">

            {/* Top Section */}
            <KioskNavbar projectName={queryProjectName} />

            {/* Amenities List */}
            <div className={cn("relative p-6", { "hidden": showIndividualAmenity })}>
                {/* Heading */}
                <div className="flex justify-between items-center p-2">
                    <div className="flex flex-col relative">
                        <h1 className="text-white font-bold text-6xl mb-4">Project Amenities</h1>
                        {
                            isLoadingProjects || !project ? (
                                <Skeleton className="h-10 w-[300px] bg-gray-600" />
                            ) : (
                                <h2 className="text-white opacity-75 font-semibold text-4xl">{projectName}</h2>
                            )
                        }
                    </div>

                    {/* QRCode */}
                    <div className="bg-white h-40 w-40 rounded-xl overflow-hidden flex justify-center items-center">
                        {
                            isLoadingProjects || !project ? (
                                <Skeleton className="h-40 w-40 bg-gray-600 rounded-xl" />
                            ) : (<Link href={`/kiosk/${queryProjectName}/qrcode`}>
                                <Canvas
                                    text={`https://www.rezide.in/project/${projectId}`}
                                    options={{
                                        errorCorrectionLevel: 'M',
                                        scale: 4,
                                        color: {
                                            dark: "#000000",
                                            light: "#FFFFFF",
                                        }
                                    }}
                                />
                            </Link>
                            )
                        }
                    </div>
                </div>

                {/* Old Heading */}
                {/* <div className="flex flex-col justify-center items-center">
                    <h1 className="text-white font-bold text-6xl mb-4">Project Amenities</h1>
                    {
                        isLoadingProjects || !project ? (
                            <div className="flex gap-4">
                                <Skeleton className="h-10 w-[300px] bg-gray-600 rounded-lg" />
                                <Skeleton className="h-10 w-10 bg-gray-600 rounded-lg" />
                            </div>
                        ) : (
                            <h2 className="flex text-white opacity-75 font-semibold text-4xl">
                                {projectName}
                                <Link href={{
                                    pathname: `/kiosk/${queryProjectName}/qrcode`,
                                    query: {
                                        backLink: `/kiosk/${queryProjectName}/project-amenities`,
                                    }
                                }}>
                                    <MdOutlineQrCodeScanner className="text-white h-10 w-10 ml-4" />
                                </Link>
                            </h2>
                        )
                    }

                </div> */}

                {/* Amenities */}
                {
                    isLoadingProjects || !project ? (

                        <ScrollArea className="mt-24 h-[1500px]">
                            <div className="grid grid-cols-2 gap-8">
                                {
                                    Array.from({ length: 6 }).map((_, index: number) => (
                                        <Skeleton className="relative bg-gray-700 rounded-2xl border border-white flex text-left items-end py-6 px-6 overflow-hidden h-[400px] w-full" key={index}>
                                            <div className="relative flex justify-between items-end w-full">
                                                <Skeleton className="h-12 w-[200px] bg-gray-400 rounded-lg" />
                                            </div>
                                        </Skeleton>
                                    ))
                                }
                            </div>
                        </ScrollArea>
                    ) : (
                        <ScrollArea className="mt-24 h-[1500px]">
                            <div className="grid grid-cols-2 gap-8">
                                {
                                    uniqueAmenities && uniqueAmenities.map((amenity: UniqueAmenity, index: number) => (
                                        <div className="relative bg-black rounded-2xl border border-white flex text-left items-end py-6 px-6 overflow-hidden h-[400px] w-full" key={index}>
                                            {
                                                // amenity.images.length > 1 ? (
                                                //         <Carousel
                                                //             className="absolute top-0 left-0 w-full h-[400px]"
                                                //             opts={{
                                                //                 loop: true,
                                                //                 align: "center",
                                                //             }}
                                                //         >
                                                //             <CarouselContent>
                                                //                 {
                                                //                     amenity.images.map((image: string, imageIndex: number) => (
                                                //                         <CarouselItem key={imageIndex}>
                                                //                             <div className="h-[400px] w-full">
                                                //                                 <Image
                                                //                                     src={`${photoBaseURL}/${image}`}
                                                //                                     alt={amenity.label}
                                                //                                     className="h-[400px] w-full object-cover opacity-50"
                                                //                                     fill
                                                //                                 />
                                                //                             </div>
                                                //                         </CarouselItem>
                                                //                     ))
                                                //                 }
                                                //             </CarouselContent>
                                                //         </Carousel>
                                                // ) : (
                                                <Image
                                                    src={`${photoBaseURL}/${amenity.images[0]}`}
                                                    alt={amenity.label}
                                                    className="object-cover absolute top-0 left-0 opacity-50"
                                                    fill
                                                />
                                                // )
                                            }
                                            <div className="relative flex justify-between items-end w-full">
                                                <p className="text-white text-4xl font-medium leading-normal mr-20 basis-3/4">
                                                    {amenity.label}
                                                </p>
                                                {/* <MdAspectRatio className="text-gray-200 h-12 w-12" onClick={() => handleAmenityClick(index)} /> */}
                                            </div>
                                        </div>
                                    ))
                                }
                            </div>
                        </ScrollArea>
                    )
                }
            </div>

            {/* Individual Amenity */}
            <div className={cn("", { "hidden": !showIndividualAmenity })}>
                {
                    project && (
                        <Image
                            fill
                            className="absolute top-0 left-0 opacity-100 object-cover object-center"
                            src={`${photoBaseURL}/${uniqueAmenities[amenityIndex]?.images[amenityImageIndex]}`}
                            alt={amenities[amenityIndex]?.label || "amenity image"}
                        />
                    )
                }

                {/* Heading */}
                <div className="relative flex flex-col justify-center items-center">
                    {
                        isLoadingProjects || !project ? (
                            <div className="flex gap-4">
                                <Skeleton className="h-10 w-[300px] bg-gray-600 rounded-lg" />
                                <Skeleton className="h-10 w-10 bg-gray-600 rounded-lg" />
                            </div>
                        ) : (
                            <h1 className="text-white font-bold text-6xl mt-20">{amenities[amenityIndex]?.label}</h1>
                        )
                    }
                </div>

                {/* Multiple photo selection */}
                {
                    uniqueAmenities && uniqueAmenities[amenityIndex]?.images && uniqueAmenities[amenityIndex]?.images.length > 1 && (
                        <div className="fixed bottom-[200px] left-1/2 transform -translate-x-1/2 w-8/12 bg-white bg-opacity-40 flex justify-between items-center rounded-xl py-6 border border-white">
                            <MdKeyboardArrowLeft className="text-white h-20 w-20" onClick={() => handleAmenityImageClick(false)} />
                            <h2 className="text-white text-4xl font-bold uppercase">Photo {amenityImageIndex + 1} of {uniqueAmenities[amenityIndex].images.length}</h2>
                            <MdKeyboardArrowRight className="text-white h-20 w-20" onClick={() => handleAmenityImageClick(true)} />
                        </div>
                    )
                }

                {/* Bottom Selection */}
                <Carousel
                    opts={{
                        dragFree: true,
                        loop: true,
                        align: "start",
                    }}
                    className="fixed bottom-0 w-full -ml-0"
                >
                    <CarouselContent className="relative z-20 flex -ml-2">
                        {
                            uniqueAmenities && uniqueAmenities.map((amenity: UniqueAmenity, index: number) => (
                                <CarouselItem key={index} className={cn("flex basis-1/4 bg-white border-x border-black justify-center items-center text-center p-6", { "bg-black": index === amenityIndex })} onClick={() => handleAmenityClick(index)}>
                                    <h2 className={cn("text-black text-wrap text-3xl font-bold uppercase", { "text-white": index === amenityIndex })}>{amenity.label}</h2>
                                </CarouselItem>
                            ))
                        }
                    </CarouselContent>
                </Carousel>
            </div>
        </main>
    );
}
