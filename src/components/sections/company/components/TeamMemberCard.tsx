"use client";
import React, { FC } from "react";
import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import { Icon } from "@/components/elements/Icon";
import Link from "next/link";

export interface TeamMemberCardProps {
    name?: string;
    designation?: string;
    image?: string;
    linkedIn?: string;
};

const TeamMemberCard: FC<TeamMemberCardProps> = ({
    linkedIn = "https://www.linkedin.com/in/viraj-bhatia",
    name = "Viraj Bhatia",
    designation = "Product & Designation",
    image = "/assets/image/company/viraj-bhatia.jpeg",
}) => {
    return (
        <>
            <Card className="rounded-2xl overflow-hidden border border-gray-200">
                <CardContent className="flex relative h-80">
                    <div className="flex flex-col absolute left-0 bottom-0 z-10 p-4 bg-white rounded-tr-2xl">
                        <p className="text-base font-normal text-gray-800 md:text-base">
                            {name}
                        </p>
                        <p className="text-sm font-normal text-gray-400 md:text-base">
                            {designation}
                        </p>
                    </div>
                    <Link href={linkedIn || "#"} target="_blank" className="absolute right-4 top-4 z-10 bg-white p-2 rounded-full">
                        <Icon name="FaLinkedin" className="w-6 h-6 text-black" />
                    </Link>
                    <Image
                        src={image}
                        alt="team member image"
                        className="object-cover"
                        fill
                        priority
                    />
                </CardContent>
            </Card >
        </>
    );
};

export default TeamMemberCard;
