"use client";
import React, { FC } from "react";
import { Separator } from "@/components/ui/separator";
import { ProjectCard } from "@/components/elements/ProjectCard";
import { useAppSelector } from "@/lib/hooks";
import { useGetShortlistedQuery } from "@/lib/slice/api/listingApiSlice";
import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import { Icon } from "@/components/elements/Icon";
interface ProjectShortlistItem {
    timestamp: string;
    // Add other properties as needed
}

interface ProjectShortlistGroup {
    timestamp: string;
    children: ProjectShortlistItem[];
}

export interface TestimonialCardProps {
    review?: string;
    starRating?: number;
    reviewerName?: string;
    reviewerDesignation?: string;
    reviewerImage?: string;
};

const TestimonialCard: FC<TestimonialCardProps> = ({
    review = "Lorem ipsum dolor sit amet consectetur. Pulvinar elit massa imperdiet gravida. Non sit adipiscing sed id placerat sit id morbi. Vel quis at tempor amet vitae. Scelerisque porta arcu id dictum mi tempus amet dolor.",
    starRating = 5,
    reviewerName = "Akhil Bisht",
    reviewerDesignation = "Manager at ABC Brokers",
    reviewerImage = "/assets/image/customer.png",
}) => {
    const maxStarRating = 5;
    starRating = starRating ? (starRating > 5 ? 5 : Math.ceil(starRating)) : 0;
    return (
        <>
            <Card className="p-10 rounded-2xl">
                <CardContent className="flex flex-col gap-4">
                    <p className="text-black text-lg leading-relaxed">{review}</p>
                    <div className="flex justify-between items-center">
                        <div className="flex items-center gap-4">
                            <Image
                                src={reviewerImage}
                                width={60}
                                height={60}
                                alt=""
                                priority
                            />
                            <div className="text-left">
                                <p className="text-base font-normal text-gray-800 md:text-base">
                                    {reviewerName}
                                </p>
                                <p className="text-sm font-normal text-gray-400 md:text-base">
                                    {reviewerDesignation}
                                </p>
                            </div>
                        </div>
                        <div className="flex gap-1">
                            {
                                Array.from({ length: starRating }).map((_, i) => {
                                    return <Icon key={i} name="FaStar" className="h-6 w-6 text-orange fill-orange-500" />
                                })
                            }
                            {
                                maxStarRating - starRating > 0 && Array.from({ length: maxStarRating - starRating }).map((_, i) => {
                                    return <Icon key={i} name="FaRegStar" className="h-6 w-6 text-orange fill-orange-500" />
                                })
                            }
                        </div>
                    </div>
                </CardContent>
            </Card >
        </>
    );
};

export default TestimonialCard;
