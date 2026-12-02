"use client";
import React from "react";
import { useSearchParams } from "next/navigation";
import SearchResult from "@/components/elements/SearchResult";
import Section from "@/components/elements/Section";
import Pagination from "@/components/elements/Pagination";
import Loader from "@/components/elements/Loader";
import { useGetProjectsByFiltersQuery } from "@/lib/slice/api/projectApiSlice";
import { ProjectData, ProjectFullWidthCard } from "@/components/elements/ProjectFullWidthCard";
import { Element } from "../buildings/Buildings";
import ProjectsSearchBar from "@/components/elements/ProjectsSearchBar";
import { ProjectsSearchTabs } from "@/constants/ProjectsSearchBar";
import { ProjectsParamsData, ProjectsProps } from "@/types/Projects";
import Image from "next/image";
import TestimonialCard from "./components/TestimonialCard";
import { Carousel, CarouselContent, CarouselItem } from "@/components/ui/carousel";
import TeamMemberCard from "./components/TeamMemberCard";
import { ScrollArea } from "@/components/ui/scroll-area";

const Company = ({ activeTab, searchParams }: ProjectsProps) => {
    const params = useSearchParams();

    const filters: ProjectsParamsData = {}; // Add index signature to allow indexing with a string

    Array.from(params.entries()).forEach(([key, value]) => {
        (filters as any)[key] = value.split(",");
    });

    return (
        <>
            {/* Top Banner */}
            <div className="relative h-[500px]">
                <Image
                    src="/assets/image/company/bg-building.jpg"
                    className="object-cover"
                    alt="banner image"
                    priority
                    fill
                />
                <Section className="absolute top-0 flex h-full w-full items-center justify-center text-center bg-black/50">
                    <h3 className="text-6xl font-serif font-semibold text-white">About Us</h3>
                    <h1 className="text-xl font-regular text-white leading-normal pt-7">We are a broker centric platform, empowering the broker through technology, to extend an exceptional experience to his clients, by eliminating friction points associated at each step of the real estate journey, from search and discovery to matchmaking to logistics to documentation.</h1>
                </Section>
            </div>
            <Section>
                {/* Vision */}
                <div className="py-10">
                    <h3 className="text-xl font-serif font-bold text-black">Our Vision</h3>
                    <h1 className="text-6xl font-regular text-black leading-normal pt-7">To create a world where the real estate journey from search to transaction is seamless and efficient.</h1>
                </div>
                <hr />

                {/* Values */}
                <div className="py-10">
                    <div className="grid grid-cols-6 items-start">
                        <h3 className="text-xl font-serif font-bold text-black col-span-2 mt-4">Our Value Proposition</h3>
                        <h1 className="text-xl font-regular text-black leading-relaxed col-span-4">We are a platform built to bring you high-quality, genuine residential listings, whether you&apos;re looking to buy or rent a home. By leveraging a trusted network of professional real estate brokers, we make your home search experience seamless and stress-free.
                        </h1>
                    </div>
                    <hr className="my-10"></hr>
                    <div className="grid grid-cols-6 items-start">
                        <h3 className="text-xl font-serif font-bold text-black col-span-2 mt-4">Why Are We Unique?</h3>
                        <h1 className="text-xl font-regular text-black leading-relaxed col-span-4">We believe that less is more and that large number of property listings do not translate into better choices.
                            Our proprietary listing onboarding system overcomes the limitations and inefficiencies of existing classified portals and bypasses the need for an MLS listings directory, to ensure that no duplicates, no fakes and expired property listings exist on our platform.</h1>
                    </div>
                </div>
            </Section>

            {/* Testimonials */}
            <Section className="bg-black text-center py-20">
                <h3 className="text-lg font-serif font-medium text-white uppercase">Testimonials</h3>
                <h3 className="text-3xl font-bold text-white">Hear what the brokers say</h3>
                <Carousel className="my-10">
                    <CarouselContent>
                        {
                            Array.from({ length: 6 }).map((_, index) => (
                                <CarouselItem className="md:basis-1/2" key={index}>
                                    <TestimonialCard />
                                </CarouselItem>
                            ))
                        }
                    </CarouselContent>
                </Carousel>
            </Section>

            {/* Team */}
            <Section className="py-20">
                <h3 className="text-3xl font-serif font-bold text-black capitalize">Meet the team</h3>
                <h3 className="text-4xl font-normal text-black mt-5">Expert at Matching Homes to Heartbeats</h3>
                <Carousel className="my-10">
                    <CarouselContent>
                        {
                            Array.from({ length: 6 }).map((_, index) => (
                                <CarouselItem className="md:basis-1/4" key={index}>
                                    <TeamMemberCard />
                                </CarouselItem>
                            ))
                        }
                    </CarouselContent>
                </Carousel>
                {/* <ScrollArea className="p-2 bg-black rounded-full" aria-orientation="horizontal">
                    <div className="bg-white p-2 rounded-full w-1/12" />
                </ScrollArea> */}
            </Section>
        </>
    );
};

export default Company;
