import * as React from "react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { ListingCard } from "../elements/ListingCard";

interface CarouselSimilarListingProps {
  data?: any;
  listingId?: any;
  projectID?: any;
}

export function CarouselSimilarListing({
  data,
  listingId,
  projectID,
}: CarouselSimilarListingProps) {
  const listings = data ? data : "";

  // console.log('listings', data)

  return (
    <>
      <div className="hidden lg:block">
        <Carousel
          opts={{
            align: "center",
          }}
          className="w-full"
        >
          <CarouselContent>
            {listings &&
              listings.length > 0 &&
              listings.map((item: any, index: number) => {
                const shouldShowListingCard =
                  listingId !== item?._id &&
                  projectID === item?.listing_details?.project?._id;
                return (
                  shouldShowListingCard && (
                    <CarouselItem
                      key={index}
                      className="md:basis-1/2 lg:basis-1/3"
                    >
                      <ListingCard listingId={item?._id} isLoading={false} show={true} />
                    </CarouselItem>
                  )
                );
              })}
          </CarouselContent>
          {listings && listings.length > 3 && (
            <>
              <CarouselPrevious className="hidden md:flex" />
              <CarouselNext className="hidden md:flex" />
            </>
          )}
        </Carousel>
      </div>
      <div className="flex flex-col gap-4 lg:hidden">
        {listings &&
          listings.length > 0 &&
          listings.map((item: any, index: number) => {
            const shouldShowListingCard =
              listingId !== item?._id &&
              projectID === item?.listing_details?.project?._id;
            return (
              shouldShowListingCard && (
                <ListingCard
                  key={index}
                  listingId={item?._id}
                  isLoading={false}
                  show={true}
                  className="w-full max-w-none"
                />
              )
            );
          })}
      </div>
    </>
  );
}
