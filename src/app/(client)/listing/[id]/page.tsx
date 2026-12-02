import React from "react";
import { Layout } from "@/components/layout";
import Listing from "@/components/sections/listing/Listing";
import type { Metadata, ResolvingMetadata } from "next";
import { formatListingName } from "@/utils/formatListingName";

const formatPrice = (value: unknown) => {
  if (typeof value !== "number" && typeof value !== "string") {
    return "";
  }

  const numericValue = Number(value);
  return Number.isFinite(numericValue)
    ? numericValue.toLocaleString("en-IN")
    : "";
};

type Props = {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};

export async function generateMetadata(
  { params, searchParams }: Props,
  parent: ResolvingMetadata
): Promise<Metadata> {
  const listingId = (await params).id ? (await params).id : "";

  const listing = await fetch(
    `https://api.rezide.in/v1/admin/inventory/Listing/${listingId}`
  ).then((res) => res.json());

  const apartmentImages = Array.isArray(listing?.images?.apartment)
    ? listing.images.apartment
    : [];
  const sampleFlats = Array.isArray(
    listing?.listing_details?.project?.media?.sample_flats
  )
    ? listing.listing_details.project.media.sample_flats
    : [];
  const projectImages = Array.isArray(listing?.listing_details?.project?.media?.images)
    ? listing.listing_details.project.media.images
    : [];

  const photos =
    apartmentImages.length > 0
      ? apartmentImages
      : sampleFlats.length > 0
        ? sampleFlats
        : projectImages.length > 0
          ? projectImages
          : [];

  const SharePrice =
    listing.commercial_details?.property_purpose &&
    listing.commercial_details?.property_purpose === "rent"
      ? `Rent ₹ ${formatPrice(listing.commercial_details?.monthly_rent)} p.m.`
      : listing.commercial_details?.discount_price
        ? `Sale ₹ ${formatPrice(listing.commercial_details?.discount_price)}`
        : `Sale ₹ ${formatPrice(listing.commercial_details?.sale_considration)}`;

  const previousImages = (await parent).openGraph?.images || [];

  const formattedListingName =
    formatListingName(listing?.listing_details?.listing_name) ||
    listing?.listing_details?.listing_name ||
    "";

  return {
    title: `${formattedListingName} | ${listing?.listing_details?.bhk?.name} | ${SharePrice}`,
    openGraph: {
      images: photos[0]?.url
        ? [`https://api.rezide.in/v1/admin/file/upload/${photos[0].url}`, ...previousImages]
        : previousImages,
    },
  };
}

const page = async ({ params, searchParams }: Props) => {
  return (
    <Layout>
      <Listing params={(await params)} />
    </Layout>
  );
};

export default page;
