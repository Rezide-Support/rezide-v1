"use client";
import React, { useEffect, useState } from "react";
import Banner from "@/components/elements/Banner";
import Section from "@/components/elements/Section";
import { CarouselProject } from "@/components/carousels/CarouselProject";
import { CarouselLocality } from "@/components/carousels/CarouselLocality";
import { CarouselListing } from "@/components/carousels/CarouselListing";
import SectionTitle from "@/components/elements/SectionTitle";
import SectionLink from "@/components/elements/SectionLink";
import { useGetProjectsByFiltersQuery, useGetProjectsQuery } from "@/lib/slice/api/projectApiSlice";
import { useGetListingsQuery } from "@/lib/slice/api/listingApiSlice";
import { useGetLocalitiesQuery } from "@/lib/slice/api/localityApiSlice";
import { Playfair_Display } from "next/font/google";
import { cn } from "@/lib/utils";
import HomeSearch from "./HomeSearch";
import OurSolutions from "./OurSolutions";
import { Button } from "@/components/ui/button";
import { ArrowRightIcon, ChevronRight } from "lucide-react";
import ProjectsPossessions from "./ProjectsPossessions";
import ProjectByBudget from "./ProjectByBudget";
import ProjectBySale from "./ProjectBySale";
import ProjectByRent from "./ProjectByRent";
import Localities from "./Localities";
import Developers from "./Developers";
import { useRouter } from "next/navigation";
import HomeSearch2 from "./HomeSearch2";
import { useSelector } from "react-redux";
import { useMediaQuery } from "@/hooks/useMediaQuery";

const bannerTitleFont = Playfair_Display({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

export const Home = () => {
  const router = useRouter();
  // const [location, setLocation] = useState("Mumbai");
  // const location = useSelector((state: any) => state.location.location);
  const isMacDesktop = useMediaQuery('(min-width: 1280px) and (max-width: 1440px)');
  // const {
  //   data: getprojects,
  //   isLoading: loadingProjects,
  // } = useGetProjectsByFiltersQuery({ pageSize: 9 });

  // const {
  //   data: rentListing,
  //   isLoading: loadingRent,
  // } = useGetListingsQuery({
  //   pageSize: 9,
  //   property_purpose: "rent",
  // });

  // const {
  //   data: saleListing,
  //   isLoading: loadingSale,
  // } = useGetListingsQuery({
  //   pageSize: 9,
  //   property_purpose: "sale",
  // });
 
  // const {
  //   data: localities,
  //   isLoading: loadingLocality,
  // } = useGetLocalitiesQuery({ page: 1, pageSize: 9 });

  //  console.log('location',location)

  

  return (
    <div className="w-full overflow-x-hidden">
      <Banner image={"/assets/image/luxury-banner.jpg"} className="flex px-0 justify-center items-center">
        <div className="col-start-1 row-start-1 flex h-[470px] w-auto items-center justify-center lg:h-[660px]">
          <div className="w-[calc(100%-24px)] relative -top-10 sm:top-0">
            <h1
              className={cn(
                "mb-1 text-center text-4xl font-thin uppercase text-[#FFFFFF] lg:mb-8 lg:text-[80px]",
                bannerTitleFont.className
              )}
            >
              Home is here
            </h1>
            {/* <p className="text-center sm:text-lg text-xs text-white">Real Listing. Real Pictures. Real Prices.</p> */}
            <HomeSearch2 />
          </div>
        </div>
      </Banner>
      <div className={cn("px-2 sm:px-20",isMacDesktop ? 'sm:px-[2.7rem]':'sm:px-20')}>

      <Section className="flex items-center justify-between  bg-gradient-to-r from-black via-amber-950 to-black text-white m-1 my-5 lg:m-5 lg:my-10 sm:py-4  rounded-lg">
        <div className="flex sm:flex-row flex-col justify-between w-full p-5 sm:p-0">

        {/* <div className="flex items-center pb-5 sm:pb-0">
          <img className="object-cover w -8 h-8 -mx-0.5 rounded-full ring ring-black dark:ring-gray-900" src="https://images.unsplash.com/photo-1570215999919-56ceb5ecca61?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=facearea&facepad=4&w=880&h=880&q=100" alt=""/>
          <img className="object-cover w-8 h-8 -mx-0.5 rounded-full ring ring-black dark:ring-gray-900" src="https://images.unsplash.com/photo-1494790108377-be9c21b21330?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=facearea&facepad=4&w=687&h=687&q=80" alt=""/>
          <img className="object-cover w-8 h-8 -mx-0.5 rounded-full ring ring-black dark:ring-gray-900" src="https://images.unsplash.com/photo-1464863979621-258859e62245?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=facearea&facepad=4&w=686&h=686&q=80" alt=""/>
          <img className="object-cover w-8 h-8 -mx-0.5 rounded-full ring ring-black dark:ring-gray-900" src="https://images.unsplash.com/photo-1464863979621-258859e62245?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=facearea&facepad=4&w=686&h=686&q=80" alt=""/>
        
      </div> */}
          <div className="flex flex-col sm:flex-row justify-between sm:items-center w-full ">

        <div className="flex flex-col w-full sm:pl-10 pb-5 sm:pb-0">
          <h2 className="text-md font-semibold pb-1">Find My Realtor</h2>
          <p className="text-xs">Connect with the best locality property advisors</p>
        </div>
        <Button onClick={() => router.push('/find-broker/search')} className="bg-white hover:bg-white/90 w-fit  text-black px-4 py-2 rounded-full">
          Search <ChevronRight className="w-4 h-4" />
        </Button>
        </div>
        </div>
      </Section>
      </div>


      {/* <Section className="pt-0 md:py-16 h-full">
        <div className="flex items-center justify-center">
            <h1 className="text-[21px] lg:text-[39px] font-semibold text-center">Our Solutions</h1>
        </div>
        <OurSolutions />
      </Section> */}
      <Section  className="py-5 md:py-10">
        <div className="flex items-center justify-center">
          <div  className="sm:pb-5 pb-3">
            <h1 className="text-[21px] lg:text-[39px]  font-semibold ">Projects by Time</h1>
          </div>
        </div>
        <div className="flex  justify-center items-center w-full relative mb-3">
          <ProjectsPossessions />
        </div>
      </Section>
      <Section isPadding={true} className="py-5 md:py-16">
      <div className="flex items-center justify-center sm:px-0 sm:justify-center">
          <div  className="sm:pb-5 pb-0">
            <h1 className="text-[21px] pl-2 sm:pl-0 lg:text-[39px]  font-semibold ">Projects by Budget</h1>
          </div>
        </div>
        <div className="flex px-0 justify-center items-center w-full relative top-3 mb-3">
          <ProjectByBudget />
        </div>
      </Section>
      <Section className="py-5 md:py-16">
      <div className="flex items-center justify-center sm:px-0 sm:justify-center">
          <div  className="sm:pb-5 pb-0">
            <h1 className="text-[21px] pl-2 sm:pl-0 lg:text-[39px]  font-semibold ">Properties For Sale</h1>
          </div>
        </div>
        <div className="flex justify-center items-center relative px-0 top-2 w-full">
          <ProjectBySale />
        </div>
      </Section>
      <Section className="py-5 pt-12 md:py-16">
      <div className="flex items-center justify-center sm:px-0 sm:justify-center ">
          <div  className="sm:pb-5 pb-0">
            <h1 className="text-[21px] pl-2 sm:pl-0 lg:text-[39px]  font-semibold ">Properties For Rent</h1>
          </div>
        </div>
        <div className="flex justify-center items-center relative top-2 w-full">
          <ProjectByRent />
        </div>
      </Section>
      <Section isPadding={true} className="py-5 pt-12 md:py-16">
      <div className="flex items-center justify-center sm:px-0 sm:justify-center">
          <div  className="sm:pb-5 pb-0">
            <h1 className="text-[21px] pl-2 sm:pl-0 lg:text-[39px]  font-semibold ">Popular Localities</h1>
          </div>
        </div>
        <div className="flex justify-center items-center w-full relative mb-3">
          <Localities />
        </div>
      </Section>
      {/* <Section className="pt-5 md:py-12">
        <div className="flex items-center justify-center">
          <div>
            <h1 className="text-[21px] lg:text-[39px]  font-bold text-center">Popular Developers</h1>
          </div>
        </div>
        <div className="flex justify-center items-center w-full relative top-3 mb-3">
          <Developers />
        </div>
      </Section> */}
     
    </div>
  );
};

export default Home;
