"use client";
import React, { useState, useEffect } from "react";
import Banner from "@/components/elements/Banner";
import Section from "@/components/elements/Section";
import { CarouselProject } from "@/components/carousels/CarouselProject";
import { CarouselLocality } from "@/components/carousels/CarouselLocality";
import { CarouselListing } from "@/components/carousels/CarouselListing";
import SectionTitle from "@/components/elements/SectionTitle";
import SectionLink from "@/components/elements/SectionLink";
import { useGetProjectsByFiltersQuery, useGetProjectsQuery } from "@/lib/slice/api/projectApiSlice";
import {
  useGetBrokerByLisitngIdMutation,
  useGetListingsQuery,
} from "@/lib/slice/api/listingApiSlice";
import { useGetLocalitiesQuery } from "@/lib/slice/api/localityApiSlice";
import { Playfair_Display } from "next/font/google";
import { cn } from "@/lib/utils";
import HomeSearch from "./HomeSearch";

const bannerTitleFont = Playfair_Display({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

export const Home = () => {
  const {
    data: getprojects,
    // isFetching: fetchingProjects,
    isLoading: loadingProjects,
  } = useGetProjectsByFiltersQuery({ pageSize: 9 });

  const {
    data: rentListing,
    isFetching: fetchingRent,
    isLoading: loadingRent,
  } = useGetListingsQuery({
    pageSize: 9,
    property_purpose: "rent",
  });

  const {
    data: saletListing,
    isFetching: fetchingSale,
    isLoading: loadingSale,
  } = useGetListingsQuery({
    pageSize: 9,
    property_purpose: "sale",
  });

  const {
    data: localities,
    isFetching: fetchingLocality,
    isLoading: loadingLocality,
  } = useGetLocalitiesQuery({page:1, pageSize: 9 });
// console.log(localities)
  return (
    <>
      <Banner image={"/assets/image/luxury-banner.jpg"}>
        <div className="col-start-1 row-start-1 flex h-[470px] w-auto items-center justify-center lg:h-[660px]">
          <div className="w-[calc(100%-24px)]">
            <h1
              className={cn(
                "mb-6 text-center text-3xl font-bold uppercase text-[#FFFFFF] lg:mb-10 lg:text-[3.5rem]",
                bannerTitleFont.className
              )}
            >
              Home is here
            </h1>
            <HomeSearch />
          </div>
        </div>
      </Banner>
      <Section
        className="pt-5 md:pt-10"
        content={() => (
          <div className="flex items-center justify-between">
            <div>
              <SectionTitle title="Sale Properties" />
            </div>
            <div>
              <SectionLink
                title="View All"
                href="/find-property/sale"
                className="flex"
              />
            </div>
          </div>
        )}
      >
        <CarouselListing
          data={saletListing}
          isLoading={loadingSale}
          show={false}
        />
      </Section>
      <Section
        className="pt-5 md:pt-10"
        content={() => (
          <div className="flex items-center justify-between">
            <div>
              <SectionTitle title="Rental Properties" />
            </div>
            <div>
              <SectionLink
                title="View All"
                href="/find-property/rent"
                className="flex"
              />
            </div>
          </div>
        )}
      >
        <CarouselListing
          data={rentListing}
          isLoading={loadingRent}
          show={false}
        />
      </Section>
      <Section
        className="pt-5 md:pt-10"
        content={() => (
          <div className="flex items-center justify-between">
            <div>
              <SectionTitle title="Popular Projects" />
            </div>
            <div>
              <SectionLink
                title="View All"
                href="/find-property/buildings"
                className="flex"
              />
            </div>
          </div>
        )}
      >
        <CarouselProject
          data={getprojects}
          isLoading={loadingProjects}
          show={false}
        />
      </Section>
      <Section
        className="py-5 md:py-10"
        content={() => (
          <div className="flex items-center justify-between">
            <div>
              <SectionTitle title="Localities" />
            </div>
            <div>
              <SectionLink
                title="View All"
                href="/find-property/locality"
                className="flex"
              />
            </div>
          </div>
        )}
      >
       {!fetchingLocality&& <CarouselLocality
          data={localities}
          isLoading={loadingLocality}
          show={false}
        />}
      </Section>
    </>
  );
};

export default Home;