'use client';

import React, { useEffect, useRef, useState } from "react";
import {
  Carousel,
  CarouselApi,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { ListingCard } from "../elements/ListingCard";
import Autoplay, { AutoplayType } from 'embla-carousel-autoplay';
import { Skeleton } from "../ui/skeleton";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { useInView } from "react-intersection-observer";
import { cn } from "@/lib/utils";
import { ListingCard2 } from "../elements/ListingCard2";

interface CarouselListingProps {
  data?: any;
  isLoading?: any;
  show?: boolean;
}

export function CarouselListing({
  data,
  isLoading,
  show,
}: CarouselListingProps) {
  const listings = data ? data.data : "";
  console.log('listing', listings);
  const isMobile = useMediaQuery("(max-width: 430px)");
  const { ref, inView } = useInView({
    threshold: 0.85
  });
  const [api, setApi] = useState<CarouselApi>();
  const [currentSlideIndex, setCurrentSlideIndex] = useState<number>(0);

  useEffect(() => {
    if (!api) return;

    api.on('scroll', () => {
      if (api.selectedScrollSnap() !== currentSlideIndex) {
        setCurrentSlideIndex(api.selectedScrollSnap());
      }
    });
  }, [api, inView]);

  // Mobile
  if (isMobile) {
    return (
      <div className="flex pt-5">
        <Carousel
          plugins={inView ? [
            Autoplay({
              delay: 4000,
              stopOnInteraction: true,
            }) as any
          ] : []}
          opts={{
            align: "center",
            loop: true,
          }}
          className="w-full max-w-full"
          ref={ref}
          setApi={setApi}
        >
          <CarouselContent className="-ml-2">
            {isLoading ? (
              <CarouselItem className="pl-2">
                <div className="flex flex-col space-y-3 overflow-hidden lg:max-w-screen-sm">
                  <Skeleton className="h-[240px] w-full rounded-xl" />
                  <div className="space-y-2">
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-full" />
                  </div>
                </div>
              </CarouselItem>
            ) : (
              listings &&
              listings.length > 0 &&
              listings.map((item: any, index: number) => (
                <CarouselItem key={index} className={cn("basis-10/12", currentSlideIndex === index ? "pl-2 pr-2" : "pl-0")}>
                  <React.Suspense>
                  <ListingCard listingId={item?._id} isLoading={isLoading} show={show} />
                  </React.Suspense>
                </CarouselItem>
              ))
            )}
          </CarouselContent>
          {/* <CarouselPrevious />
<CarouselNext /> */}
        </Carousel>
      </div>
    )
  }

  // Desktop
  return (
    <div className="pt-5">
      <Carousel
        opts={{
          align: "center",
        }}
        className="w-full"
      >
        <CarouselContent>
          {isLoading
            ? Array.from({ length: 3 }).map((_, index) => (
              <CarouselItem
                key={index}
                className="md:basis-1/2 lg:basis-1/2 xl:basis-1/3"
              >
                <div className="flex flex-col space-y-3 overflow-hidden lg:max-w-screen-sm">
                  <Skeleton className="h-[240px] w-full rounded-xl" />
                  <div className="space-y-2">
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-full" />
                  </div>
                </div>
              </CarouselItem>
            ))
            : listings &&
            listings.length > 0 &&
            listings.map((item: any, index: number) => (
              <CarouselItem
                key={index}
                className="md:basis-1/2 lg:basis-1/2 xl:basis-1/3"
              >
                <React.Suspense>
                  <ListingCard listingId={item?._id} isLoading={isLoading} show={show} />
                </React.Suspense>
              </CarouselItem>
            ))}
        </CarouselContent>
        {listings && listings.length > 3 && (
          <>
            <CarouselPrevious className="hidden md:flex" />
            <CarouselNext className="hidden md:flex" />
          </>
        )}
      </Carousel>
    </div>
  )
}
