import React from "react";
import { Card, CardContent, CardHeader } from "../ui/card";
import Link from "next/link";
import Image from "next/image";
import CarouselCommon from "../carousels/CarouselCommon";
import { dummyImage } from "@/data/Data";
import { useGetLocalityQuery } from "@/lib/slice/api/localityApiSlice";
import { Skeleton } from "../ui/skeleton";
import { cn } from "@/lib/utils";

type NeighborhoodCardProps = {
  localityID?: any;
  show?: boolean;
  className?: string;
  data?: any;
  isLoading?: boolean;
};

export function NeighborhoodCard({
  localityID,
  isLoading,
  data,
  show,
  className
}: NeighborhoodCardProps) {
  const [imageLoaded, setImageLoaded] = React.useState(true);
  // const { data, isLoading } = useGetLocalityQuery(localityID);

  const image =
    data?.media?.images.length > 0 && data?.media?.images[0]?.url
      ? `https://api.rezide.in/v1/admin/file/upload/${data?.media?.images[0]?.url}`
      : "/assets/image/empty.gif";

  const images =
    data?.media?.images.length > 0
      ? data?.media?.images
      : [
          {
            label: "",
            url: "",
            _id: "",
          },
        ];

  const handleImageLoad = () => {
    setImageLoaded(false);
  };

  return (
    <>
      {isLoading ? (
        <>
          <div className="flex flex-col space-y-3 overflow-hidden lg:max-w-screen-sm">
            <Skeleton className="h-[150px] w-full rounded-xl" />
            <div className="space-y-2">
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-full" />
            </div>
          </div>
        </>
      ) : (
        <>
          <Card className={cn("max-w-screen-sm overflow-hidden", className)}>
            <CardHeader className="relative grid p-0">
              <div className="col-start-1 row-start-1 flex h-[150px] w-full items-center overflow-hidden">
                {show ? (
                  <>
                    <CarouselCommon
                      data={images}
                      linkurl={`${data._id ? "/locality/" + data._id : "#"}`}
                      height={150}
                    />
                  </>
                ) : imageLoaded ? (
                  <>
                    <Image
                      src={"/assets/image/gray-bg.png"}
                      fill
                      className="h-full w-full bg-secondary object-cover"
                      alt=""
                      priority
                      onLoad={handleImageLoad}
                    />
                  </>
                ) : (
                  <>
                    <Link
                      href={`${data?._id ? "/locality/" + data?._id : "#"}`}
                      target="_blank"
                    >
                      <Image
                        src={image}
                        fill
                        className="h-full w-full bg-secondary object-cover"
                        alt=""
                        priority
                        onLoad={handleImageLoad}
                      />
                    </Link>
                  </>
                )}
              </div>
            </CardHeader>
            <CardContent className="px-4 py-2">
              <div className="mb-2 text-center">
                <h3 className="flex truncate font-semibold">
                  <Link
                    href={`${data?._id ? "/locality/" + data?._id : "#"}`}
                    target="_blank"
                  >
                    {data?.general_information?.locality_name}
                  </Link>
                </h3>
              </div>
              <div className="flex flex-wrap justify-between">
                <Link
                  href={`${data?.total_listing_rental_count && data?.total_listing_rental_count ? `/find-property/rent/?property_purpose=rent&searchQuery=${data?.general_information?.locality_name}` : "#"}`}
                  className="text-xs text-muted-foreground"
                  target="_blank"
                >
                  Available Rent
                  <span className="ml-2 text-sm font-medium text-[#0803FF]">
                    {data?.total_listing_rental_count
                      ? data?.total_listing_rental_count
                      : 0}
                  </span>
                </Link>
                <Link
                  href={`${data?.total_listing_sale_count && data?.total_listing_sale_count ? `/find-property/sale/?property_purpose=sale&searchQuery=${data?.general_information?.locality_name}` : "#"}`}
                  className="text-xs text-muted-foreground"
                  target="_blank"
                >
                  Available Sale
                  <span className="ml-2 text-sm font-medium text-[#0803FF]">
                    {data?.total_listing_sale_count
                      ? data?.total_listing_sale_count
                      : 0}
                  </span>
                </Link>
              </div>
            </CardContent>
          </Card>
        </>
      )}
    </>
  );
}
