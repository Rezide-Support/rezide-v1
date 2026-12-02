import { cn } from "@/lib/utils";
import { Card } from "@/components/ui/card";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { formatNumber } from "../elements/ListingCard";
import dayjs from "dayjs";
import isSameOrAfter from "dayjs/plugin/isSameOrAfter";
import { photoBaseURL } from "@/utils/urls";
import { availabilityStatus, popAndReturnArray } from "@/utils/helpers";
dayjs.extend(isSameOrAfter);

type CardComponentProps = {
  showInterested?: boolean;
  listing: any;
  broker?: any;
  isRental?: boolean;
  className?: string;
};

const AvailableUnitsCarouselCard: React.FC<CardComponentProps> = ({
  className,
  showInterested,
  listing,
  broker,
  isRental,
}) => {
  const photos =
    listing?.images?.apartment.length > 0
      ? listing?.images?.apartment
      : listing?.listing_details?.project?.media?.sample_flats.length > 0
        ? listing?.listing_details?.project?.media?.sample_flats
        : listing?.listing_details?.project?.media?.images.length > 0
          ? listing?.listing_details?.project?.media?.images
          : [];

  const brokerFullName = broker?.fname + " " + broker?.lname;
  const kioskProject = localStorage.getItem("kioskProject") || "";

  return (
    <>
      <Card className={cn("overflow-hidden rounded-[40px] p-4", className)}>
        <Link
          href={{
            pathname: `/kiosk/${kioskProject}/unit-features`,
            query: {
              listing: listing._id,
              rental: isRental,
            },
          }}
        >
          <div className="relative h-[650px] w-full overflow-hidden rounded-3xl bg-gray-300">
            <Image
              src={`${photoBaseURL}${photos && photos[0]?.url}`}
              className="rounded-lg bg-secondary object-cover"
              alt="listing image"
              priority
              fill
            />
          </div>

          <div className="flex flex-row items-center justify-between border-b-2 border-gray-300 py-6">
            {/* Rental details */}
            <div>
              <h2 className="mb-4 text-4xl font-bold text-black opacity-75">
                {listing?.listing_details?.listing_name &&
                  popAndReturnArray(
                    listing?.listing_details?.listing_name.split(",")
                  ).join(",")}
              </h2>
              <h2 className="mb-2 text-3xl font-semibold text-black opacity-75">
                {" "}
                &#8377;{" "}
                {isRental
                  ? `${formatNumber(listing?.commercial_details?.monthly_rent)} rental`
                  : `${formatNumber(listing?.commercial_details?.sale_considration)}`}
              </h2>
              <h2 className="text-3xl font-semibold text-gray-500 opacity-75">
                {isRental &&
                  `₹ ${formatNumber(listing?.commercial_details?.security_amount)} deposit`}
              </h2>
            </div>

            {/* Listing Broker details */}
            <div className="flex flex-col items-center">
              <div className="relative mb-4 h-32 w-32 overflow-hidden rounded-2xl bg-gray-300">
                <Image
                  src={`${photoBaseURL}${broker?.logo}`}
                  className="object-cover"
                  alt="agent image"
                  priority
                  fill
                />
              </div>
              <p className="text-2xl font-semibold text-gray-400">
                Listing Broker:
              </p>
              <p className="text-2xl font-semibold text-gray-400">
                {brokerFullName}
              </p>
            </div>
          </div>

          {/* Amenities */}
          <div className="flex flex-wrap pb-4 pt-8">
            <h2 className="mb-4 mr-4 rounded-xl bg-gray-300 px-8 py-3 text-2xl font-bold uppercase text-black">
              {listing?.listing_details?.bhk?.name?.split(" ")[0]} Beds
            </h2>
            <h2 className="mb-4 mr-4 rounded-xl bg-gray-300 px-8 py-3 text-2xl font-bold uppercase text-black">
              {listing?.listing_details?.no_of_bathrooms} Baths
            </h2>
            <h2 className="mb-4 mr-4 rounded-xl bg-gray-300 px-8 py-3 text-2xl font-bold uppercase text-black">
              {listing?.listing_details?.no_of_parkings} Parks
            </h2>
            <h2 className="mb-4 mr-4 rounded-xl bg-gray-300 px-8 py-3 text-2xl font-bold uppercase text-black">
              {listing?.commercial_details?.furnishing?.name}
            </h2>
            <h2 className="mb-4 mr-4 rounded-xl bg-gray-300 px-8 py-3 text-2xl font-bold uppercase text-black">
              {listing?.listing_details?.area} sqft.
            </h2>
          </div>

          {/* Availability */}
          <div className="flex items-center justify-between border-t-2 border-gray-200 py-6">
            <p className="text-2xl font-semibold text-gray-400">
              Posted on {dayjs(listing?.createdAt).format("D MMM, YYYY")}
            </p>
            <p className="text-2xl font-semibold text-gray-400">
              {isRental
                ? availabilityStatus(
                    listing?.commercial_details?.available_from
                  )
                : ""}
            </p>
          </div>
        </Link>

        <div className="flex justify-between">
          <Button
            className="w-[350px] rounded-lg border-none bg-blue-800 p-8 text-2xl font-bold uppercase text-white shadow-lg outline-none hover:text-white"
            asChild
          >
            <Link
              href={{
                pathname: `/kiosk/${kioskProject}/unit-features`,
                query: {
                  listing: listing._id,
                  rental: isRental,
                },
              }}
            >
              Tap to view details
            </Link>
          </Button>

          <Button className="w-[350px] rounded-lg border-none bg-red-600 p-8 text-2xl font-bold uppercase text-white shadow-lg outline-none hover:text-white">
            <Link
              href={{
                pathname: `/kiosk/${kioskProject}/interested`,
                query: {
                  listingId: listing._id,
                  listingName: listing.listing_details.listing_name,
                },
              }}
            >
              I&apos;m Interested
            </Link>
          </Button>
        </div>
      </Card>

      {/* {
                showInterested && <Button className="w-full bg-gray-400 text-white text-3xl font-bold uppercase p-12 rounded-xl mt-6 align-center">I&apos;m Interested</Button>
            } */}
    </>
  );
};

export default AvailableUnitsCarouselCard;
