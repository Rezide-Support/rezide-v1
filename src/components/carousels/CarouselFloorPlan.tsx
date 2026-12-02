"use client";
import React, { useState, useEffect } from "react";
import {
    Carousel,
    CarouselContent,
    CarouselItem,
    CarouselNext,
    CarouselPrevious,
    type CarouselApi,
} from "@/components/ui/carousel";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { Icon } from "../elements/Icon";
import { Button } from "../ui/button";
import { photoBaseURL } from "@/utils/urls";
import { toast } from "sonner";
import { useDialog } from "../providers/DialogProvider";

export interface CarouselFloorPlanProps {
    towerName: string;
    floorPlans?: string[];
    setUnitPlanCount?: React.Dispatch<React.SetStateAction<{ current: number; total: number }>>;
    api?: CarouselApi;
    current: number;
    count: number;
    setCount: React.Dispatch<React.SetStateAction<number>>;
    setCurrent: React.Dispatch<React.SetStateAction<number>>;
    setApi?: React.Dispatch<React.SetStateAction<CarouselApi | undefined>>;
}

const CarouselFloorPlan = ({
    api,
    current,
    setCurrent,
    count,
    setCount,
    setApi,
    towerName,
    floorPlans = [],
    setUnitPlanCount,
}: CarouselFloorPlanProps) => {
    // const [api, setApi] = useState<CarouselApi>();
    // const [current, setCurrent] = useState<number>(0);
    // const [count, setCount] = useState<number>(0);
    const [downloading, setDownloading] = useState<boolean>(false);
    const showDialog = useDialog();

    useEffect(() => {
        if (!api) {
            return;
        }

        setCount(api.scrollSnapList().length);
        setCurrent(api.selectedScrollSnap() + 1);

        api.on("select", () => {
            setCurrent(api.selectedScrollSnap() + 1);
        });
    }, [api]);

    useEffect(
        () =>
            setUnitPlanCount?.({
                current: current,
                total: floorPlans?.length || 0,
            }),
        [current, floorPlans]
    );

    // Image Download
    const handleImageDownload = async (floorPlan: string) => {
        if (floorPlan) {
            setDownloading(true);
            const url = `${photoBaseURL}${floorPlan}`;
            const filename = `${towerName}`;

            await fetch(url, {
                method: "GET",
                headers: {
                    "Content-Type": "image/jpg",
                },
            })
                .then((response) => response.blob())
                .then((blob) => {
                    const url = window.URL.createObjectURL(new Blob([blob], { type: "image/jpg" }));
                    const link = document.createElement("a");
                    link.href = url;
                    link.setAttribute("download", filename);
                    document.body.appendChild(link);
                    link.click();
                    document.body.removeChild(link);
                    setDownloading(false);
                });
        } else {
            toast.info("No image available");
        }
    };

    const handleViewImage = async (floorPlan: string) => {
        await showDialog({
            title: towerName,
            content: (
                <div className="flex flex-col gap-2 justify-center items-center">
                    <div className="relative w-full h-[500px]">
                        <Image
                            src={`${photoBaseURL}${floorPlan}`}
                            alt={towerName}
                            className="w-full object-contain"
                            fill
                        />
                    </div>
                    <Button variant={"default"} className="w-[100px]" size="icon" onClick={() => handleImageDownload(floorPlan)}>Download</Button>
                </div>
            ),
            dialogStyles: "max-w-[700px] lg:rounded-3xl md:rounded-2xl",
        });
    };

    useEffect(
        () =>
            setUnitPlanCount?.({
                current: floorPlans?.length ? current : 0,
                total: floorPlans?.length || 0,
            }),
        [current, floorPlans]
    );

    if (!floorPlans || floorPlans.length === 0) {
        return null;
    }

    return (
        <div className="w-full space-y-4">
            <Carousel opts={{ align: "center" }} className="w-full my-4" setApi={setApi}>
                <CarouselContent className="">
                    {floorPlans?.map((plan: string) => (
                        <CarouselItem key={plan}>
                            <div className="w-full border border-transparent md:border-2 md:border-gray-200 rounded-xl relative">
                                <div className="relative h-[400px] w-full overflow-hidden">
                                    <Image
                                        src={`${photoBaseURL}${plan}`}
                                        className="object-contain p-2"
                                        alt="unit plan"
                                        priority
                                        fill
                                    />
                                </div>
                                <div className="absolute top-0 right-0 p-4">
                                    <div className="flex flex-row gap-4">
                                        <Button
                                            variant={"outline"}
                                            className="rounded-full bg-gray-100 p-2 hover:bg-gray-200"
                                            size="icon"
                                            onClick={() => handleViewImage(plan)}
                                        >
                                            <Icon name="LuExternalLink" className="h-12 w-12 text-black" />
                                        </Button>
                                        <Button
                                            variant={"outline"}
                                            className="rounded-full bg-gray-100 p-2 hover:bg-gray-200"
                                            size="icon"
                                            onClick={() => handleImageDownload(plan)}
                                            disabled={downloading}
                                        >
                                            <Icon
                                                name="LuDownload"
                                                className={cn("h-12 w-12 text-black", downloading && "text-gray-300")}
                                            />
                                        </Button>
                                    </div>
                                </div>
                            </div>
                        </CarouselItem>
                    ))}
                </CarouselContent>
                {floorPlans.length > 1 && (
                    <>
                        <CarouselPrevious className="hidden md:flex md:top-1/2 top-1/4" />
                        <CarouselNext className="hidden md:flex md:top-1/2" />
                    </>
                )}
                {floorPlans.length > 1 && (
                    <div className="w-full flex justify-center items-center my-2">
                        <div className="bg-black py-1 px-4 rounded-full inline-block">
                            <p className="text-white text-xs">
                                {current} / {count}
                            </p>
                        </div>
                    </div>
                )}
            </Carousel>
        </div>
    );
};

export default CarouselFloorPlan;
