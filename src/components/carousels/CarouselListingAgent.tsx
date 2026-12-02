import * as React from "react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { ListingCard } from "../elements/ListingCard";
import Autoplay from "embla-carousel-autoplay";
import { Skeleton } from "../ui/skeleton";
import Image from "next/image";
import {
  useGetListingsQuery,
  useGetListingWithParamsQuery,
} from "@/lib/slice/api/listingApiSlice";
import Link from "next/link";
import { locality } from "@/data/Data";

interface CarouselListingProps {
  id: string;
}

export function CarouselListingAgent({ id }: CarouselListingProps) {
  const plugin = React.useRef(
    Autoplay({ delay: 2000, stopOnInteraction: true })
  );
  const listingParams = new URLSearchParams();
  listingParams.set("broker_id", id);

  const { data: listingsData } = useGetListingWithParamsQuery(
    {
      args: listingParams.toString(),
    },
    {
      refetchOnMountOrArgChange: true,
      skip: !id,
    }
  );

  return (
    <>
      <div className="relative flex pt-5">
        <Carousel
          opts={{
            align: "center",
          }}
          className="w-full max-w-[23rem]"
          onMouseEnter={plugin.current.stop}
          onMouseLeave={plugin.current.reset}
        >
          <CarouselContent>
            {listingsData?.data?.length > 0 ? (
              listingsData?.data
                ?.filter(
                  (listing: any) =>
                    listing?.commercial_details?.property_purpose ===
                    (window.location.pathname.includes("rent")
                      ? "rent"
                      : "sale")
                )
                ?.map((item: any, index: number) => {
                  const photos =
                    item?.images?.apartment.length > 0
                      ? item?.images?.apartment
                      : item?.listing_details?.project?.media?.sample_flats
                            .length > 0
                        ? item?.listing_details?.project?.media?.sample_flats
                        : item?.listing_details?.project?.media?.images.length >
                            0
                          ? item?.listing_details?.project?.media?.images
                          : [];
                  return (
                    <CarouselItem
                      className="sm: basis-1/2 md:basis-1/2 lg:basis-1/2"
                      key={index}
                    >
                      <div>
                        <div>
                          <Link
                            href={`${
                              item?._id ? "/listing/" + item?._id : "#"
                            }`}
                            target="_blank"
                          >
                            <Image
                              src={`https://api.rezide.in/v1/admin/file/upload/${
                                photos && photos[0]?.url
                              }`}
                              width={1600}
                              height={150}
                              className="h-[150px] w-full rounded-t-lg bg-primary object-cover"
                              priority
                              alt=""
                            />
                          </Link>
                        </div>
                        <div>
                          <h3 className="mt-1 truncate text-xs font-semibold">
                            <Link
                              href={`${
                                item?._id ? "/listing/" + item?._id : "#"
                              }`}
                              target="_blank"
                            >
                              {item?.listing_details?.listing_name.substring(
                                0,
                                28
                              )}
                            </Link>
                          </h3>
                          <p className="text-xs font-medium text-muted-foreground">
                            {
                              item?.listing_details?.project
                                ?.locality_and_address?.address?.locality
                            }
                            , &nbsp;
                            {
                              item?.listing_details?.project
                                ?.locality_and_address?.address?.sub_region
                            }
                          </p>
                        </div>
                      </div>
                    </CarouselItem>
                  );
                })
            ) : (
              <div className="text-center text-muted-foreground">
                No listings available.
              </div>
            )}

            {/* <CarouselItem className="md:basis-1/2 lg:basis-1/2">
              <div>
                <div>
                  <Image
                    src={`https://api.rezide.in/v1/admin/file/upload/9ca637861c6b87815c9349677d86ab50`}
                    width={1600}
                    height={600}
                    className="h-full w-full bg-primary object-cover"
                    priority
                    alt=""
                  />
                </div>
                <div>
                  <h3 className="truncate font-semibold">
                    F Tower , Oberoi Splendor
                  </h3>
                  <p className="text-xs font-medium text-muted-foreground">
                    Byculla, Dhaku Prabhuchi Wadi
                  </p>
                </div>
              </div>
            </CarouselItem>
            <CarouselItem className="md:basis-1/2 lg:basis-1/2">
              <div>
                <div>
                  <Image
                    src={`https://api.rezide.in/v1/admin/file/upload/9ca637861c6b87815c9349677d86ab50`}
                    width={1600}
                    height={600}
                    className="h-full w-full bg-primary object-cover"
                    priority
                    alt=""
                  />
                </div>
                <div>
                  <h3 className="truncate font-semibold">
                    F Tower , Oberoi Splendor
                  </h3>
                  <p className="text-xs font-medium text-muted-foreground">
                    Byculla, Dhaku Prabhuchi Wadi
                  </p>
                </div>
              </div>
            </CarouselItem> */}
          </CarouselContent>
          <CarouselPrevious className="absolute left-[17rem] top-[-39px] disabled:opacity-0" />
          <CarouselNext className="absolute right-[1.5rem] top-[-39px] disabled:opacity-0" />
        </Carousel>
      </div>
    </>
  );
}
