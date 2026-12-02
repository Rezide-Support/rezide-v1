"use client";
import React from "react";
import { CarouselProject } from "@/components/carousels/CarouselProject";
import Section from "@/components/elements/Section";
import SectionTitle from "@/components/elements/SectionTitle";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import Link from "next/link";
import { projects } from "@/data/Data";
import { useGetLocalityQuery } from "@/lib/slice/api/localityApiSlice";
import CarouselBanner from "@/components/carousels/CarouselBanner";
import { EmblaOptionsType } from "embla-carousel";
import { LocalityModal } from "@/components/modal/LocalityModal";
import Loader from "@/components/elements/Loader";

interface LocalitiesProps {
  params?: any;
}

const Localities = ({ params }: LocalitiesProps) => {
  const localityId = params.id ? params.id : "";
  const { data: getLocality, isLoading } = useGetLocalityQuery(localityId);
  const locality = getLocality !== undefined ? getLocality : [];
  const localityImages = locality ? locality?.media?.images : [];

  const OPTIONS: EmblaOptionsType = {
    align: "start",
    dragFree: true,
    loop: true,
  };
  const SLIDE_COUNT = 5;
  const SLIDES = Array.from(Array(SLIDE_COUNT).keys());
  const lng = "";
  const lat = "";
  return (
    <>
      {isLoading ? (
        <Loader />
      ) : (
        <>
          <div>
            <div className="hidden md:block">
              <div className="grid w-full">
                <div className="col-start-1 row-start-1 flex h-[648px] w-full items-center overflow-hidden">
                  <CarouselBanner slides={localityImages} options={OPTIONS} />
                </div>
                <div className="col-start-1 row-start-1 mr-5 flex items-center justify-end">
                  <div className="mx-3 px-3 md:px-8">
                    <div className="container">
                      <div className="box bg-[#fff] p-10">
                        <ScrollArea className="h-[300px] pr-2">
                          <div className="w-[450px] p-4">
                            <h1 className="bg-[#fff] px-4 py-5 text-4xl font-semibold text-[#242424]">
                              {`Welcome to ${locality && locality.general_information?.locality_name}.`}
                            </h1>
                            <p className="bg-[#fff] px-4 pb-4 text-sm font-normal text-[#6D6D6D]">
                              {`${locality && locality.general_information?.description}.`}
                            </p>
                          </div>
                        </ScrollArea>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="block md:hidden">
              <div className="h-[300px] w-full bg-[gray]">
                <CarouselBanner slides={localityImages} options={OPTIONS} />
              </div>
            </div>
            <div className="relative block h-[250px] bg-[#FAF6F1] md:hidden">
              <div className="z-1 absolute -top-[240px] bottom-0 left-0 right-0 flex items-center justify-end">
                <div className="mx-3 md:mx-20 xl:mx-40">
                  <div className="xl:container">
                    <div className="box w-full rounded-lg border border-[#BDBDBD] bg-[#fff] p-10">
                      <h1 className="py-5 text-xl font-semibold text-[#242424] xl:text-4xl">
                        {`Welcome to ${locality && locality.general_information?.locality_name}.`}
                      </h1>
                      <p className="text-xs font-normal text-[#6D6D6D] xl:text-sm">
                        {`${locality && locality.general_information?.description}.`}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <Section className="pt-10">
            <SectionTitle title="KEY DETAILS" className="mb-5 text-center" />
            <Separator className="block md:hidden" />
            <div className="mt-5 grid grid-cols-1 gap-8 md:grid-cols-2 lg:mt-10">
              <div className="flex gap-4">
                <div>
                  <h1 className="text-xl font-bold text-[#242424] md:text-2xl">
                    1
                  </h1>
                </div>
                <div className="">
                  <h2 className="text-base font-semibold text-[#242424] md:text-lg">
                    WHAT TO EXPECT
                  </h2>
                  <p className="my-3 text-xs font-normal text-[#6D6D6D] md:text-sm">
                    {locality &&
                      locality?.general_information?.what_to_expect.substring(
                        0,
                        200
                      )}
                  </p>
                  <div className="flex">
                    <LocalityModal
                      className=""
                      titleName="WHAT TO EXPECT"
                      description={
                        locality &&
                        locality?.general_information?.what_to_expect
                      }
                      linkName="Read More"
                    />
                  </div>
                </div>
              </div>
              <div className="flex gap-4">
                <div>
                  <h1 className="text-xl font-bold text-[#242424] md:text-2xl">
                    2
                  </h1>
                </div>
                <div>
                  <h2 className="text-base font-semibold text-[#242424] md:text-lg">
                    THE LIFESTYLE
                  </h2>
                  <p className="my-3 text-xs font-normal text-[#6D6D6D] md:text-sm">
                    {locality &&
                      locality?.general_information?.the_lifestyle.substring(
                        0,
                        200
                      )}
                  </p>
                  <div className="flex">
                    <LocalityModal
                      className=""
                      titleName="WHAT TO EXPECT"
                      description={
                        locality && locality?.general_information?.the_lifestyle
                      }
                      linkName="Read More"
                    />
                  </div>
                </div>
              </div>
              <div className="flex  gap-4">
                <div>
                  <h1 className="text-xl font-bold text-[#242424] md:text-2xl">
                    3
                  </h1>
                </div>
                <div>
                  <h2 className="text-base font-semibold text-[#242424] md:text-lg">
                    UNEXPECTED APPEAL
                  </h2>
                  <p className="my-3 text-xs font-normal text-[#6D6D6D] md:text-sm">
                    {locality &&
                      locality?.general_information?.unexpected_appeal.substring(
                        0,
                        200
                      )}
                  </p>
                  <div className="flex">
                    <LocalityModal
                      className=""
                      titleName="WHAT TO EXPECT"
                      description={
                        locality &&
                        locality?.general_information?.unexpected_appeal
                      }
                      linkName="Read More"
                    />
                  </div>
                </div>
              </div>
              <div className="flex  gap-4">
                <div>
                  <h1 className="text-xl font-bold text-[#242424] md:text-2xl">
                    4
                  </h1>
                </div>
                <div>
                  <h2 className="text-base font-semibold text-[#242424] md:text-lg">
                    THE MARKET
                  </h2>
                  <p className="my-3 text-xs font-normal text-[#6D6D6D] md:text-sm">
                    {locality &&
                      locality?.general_information?.the_market.substring(
                        0,
                        200
                      )}
                  </p>
                  <div className="flex">
                    <LocalityModal
                      className=""
                      titleName="WHAT TO EXPECT"
                      description={
                        locality && locality?.general_information?.the_market
                      }
                      linkName="Read More"
                    />
                  </div>
                </div>
              </div>
            </div>
            <div className="mt-10 px-2 gap-2 md:gap-4 grid grid-cols-2">
              <div>
                <Button
                  variant="outline"
                  className="w-full text-xs text-wrap text-center md:text-sm"
                  asChild
                >
                  <Link
                    href={`/find-property/rent?locality=${
                      locality && locality?.general_information?.locality_name
                    }`}
                    target="_blank"
                  >
                    {`Properties for rent in ${locality && locality?.general_information?.locality_name}`}
                  </Link>
                </Button>
              </div>
              <div>
                <Button className="w-full text-xs text-wrap text-center md:text-sm" asChild>
                  <Link
                    href={`/find-property/sale?locality=${
                      locality && locality?.general_information?.locality_name
                    }`}
                    target="_blank"
                  >{`Properties for sale in ${locality && locality?.general_information?.locality_name}`}</Link>
                </Button>
              </div>
            </div>
          </Section>
          <Section className="hidden pt-10">
            <SectionTitle
              title={`PROJECTS IN ${locality && locality?.general_information?.locality_name}`}
              className="mb-5 text-center uppercase"
            />
            <div className="hidden lg:block">
              {/* <CarouselProject data={projects} /> */}
            </div>
          </Section>
          <Section className="py-10">
            <SectionTitle
              title={`LOCATED IN ${locality && locality?.general_information?.locality_name}`}
              className="mb-5 text-center uppercase"
            />
            <iframe
              src={`https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3772.593215979618!2d${lng}!3d${lat}!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0xf99676ebe1a8e230!2zMTjCsDU5JzM2LjgiTiA3MsKwNTAnNTUuNiJF!5e0!3m2!1sen!2sin!4v1662449296947!5m2!1sen!2sin`}
              width="100%"
              height={"400px"}
              style={{ border: "0" }}
              loading="lazy"
              allowFullScreen
              className=" rounded-xl"
            ></iframe>
          </Section>
        </>
      )}
    </>
  );
};

export default Localities;
