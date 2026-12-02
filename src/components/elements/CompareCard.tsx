"use client";
import React from "react";
import Image from "next/image";
import Link from "next/link";

import {
  Card,
  CardHeader,
  CardContent,
  CardFooter,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Icon } from "./Icon";
import { TabElement } from "./TabElement";
import { Separator } from "../ui/separator";
import { formatCurrency } from "../sections/home/SearchFilter";
import { useAppDispatch } from "@/lib/hooks";
import { removeFromCompare } from "@/lib/slice/compareSlice";
import { Button } from "../ui/button";
import { cn } from "@/lib/utils";

interface CompareCardProps {
  listings?: Record<string, any>[];
  projects?: Record<string, any>[];
  compareCount?: Record<string, any>[];
}

export const CompareCard = ({
  listings,
  projects,
  compareCount,
}: CompareCardProps) => {
  const dispatch = useAppDispatch();
  const rentals = listings?.filter((listing) =>
    listing.propertyPurpose
      ? listing.propertyPurpose === "rent"
      : listing.property_purpose === "rent"
  );
  const resales = listings?.filter((listing) =>
    listing.propertyPurpose
      ? listing.propertyPurpose === "sale"
      : listing.property_purpose === "sale"
  );

  // console.log('remtal listings',rentals);
  // console.log('sales listings',resales);
  console.log("listings", listings);

  return (
    <TabElement
      className="w-full rounded-none border-0 bg-inherit p-0 shadow-none"
      tabList="grid grid-cols-3 w-full rounded-full border shadow-sm px-1 gap-2"
      defaultValue={`tab-sale`}
      tabs={[
        {
          id: "sale",
          label: `Sale (${resales?.length})`,
          tabTrigger: {
            className:
              "text-xs hover:rounded-full hover:bg-[#eee] hover:text-[#000] hover:shadow-md data-[state=active]:rounded-full data-[state=active]:bg-black data-[state=active]:text-white data-[state=active]:shadow-md",
          },
          content: () => (
            <div className="space-y-4">
              {resales &&
                resales?.map((listing, index) => {
                  return (
                    <React.Fragment key={listing._id}>
                      <Card
                        key={listing._id}
                        className="rounded-none border-0 bg-inherit p-0 shadow-none"
                      >
                        <CardContent className="p-0">
                          <div className="flex justify-between gap-x-2">
                            <div className="relative h-14 w-14 overflow-hidden rounded-md border">
                              {listing.images ? (
                                <>
                                  <Image
                                    src={
                                      listing.images && listing?.images[0]
                                        ? `https://api.rezide.in/v1/admin/file/upload/${listing?.images[0]?.url}`
                                        : listing.sample_flats
                                          ? `https://api.rezide.in/v1/admin/file/upload/${listing?.images[0]?.url}`
                                          : "/logo.svg"
                                    }
                                    alt={listing.listingName}
                                    className="h-full w-full object-cover"
                                    fill
                                    priority
                                  />
                                </>
                              ) : (
                                <>
                                  <Image
                                    src={
                                      listing.apartment && listing?.apartment[0]
                                        ? `https://api.rezide.in/v1/admin/file/upload/${listing?.apartment[0]?.url}`
                                        : listing.sample_flats
                                          ? `https://api.rezide.in/v1/admin/file/upload/${listing?.sample_flats[0]?.url}`
                                          : "/logo.svg"
                                    }
                                    alt={listing.listing_name}
                                    className="h-full w-full object-cover"
                                    fill
                                    priority
                                  />
                                </>
                              )}
                            </div>

                            <div className="flex-1">
                              <CardTitle className="line-clamp-1 text-sm">
                                {listing.listingName || listing.listing_name}
                              </CardTitle>
                              {/* <CardDescription className="text-xs">
                                {listing.listing_location}
                              </CardDescription> */}

                              <span className="mt-2 text-xs font-medium">
                                {listing.propertyPurpose === "sale" ||
                                listing.property_purpose === "sale"
                                  ? formatCurrency(
                                      listing.price || listing.sale_considration
                                    )
                                  : listing.discountPrice ||
                                      listing.discount_price
                                    ? formatCurrency(
                                        listing.discountPrice ||
                                          listing.discount_price
                                      )
                                    : formatCurrency(
                                        listing.price ||
                                          listing.sale_considration
                                      )}
                              </span>
                            </div>

                            <Button
                              type="button"
                              variant={"ghost"}
                              size={"icon"}
                              className="flex flex-col items-center justify-center"
                              onClick={() =>
                                dispatch(
                                  removeFromCompare({ listing: listing._id })
                                )
                              }
                            >
                              <Icon name="LuTrash2" className="text-red-400" />
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                      {resales.length - 1 !== index && <Separator />}
                    </React.Fragment>
                  );
                })}
              {resales && resales?.length === 0 && (
                <div className="flex h-32 items-center justify-center">
                  <p className="text-sm text-gray-500">
                    No resale properties to compare
                  </p>
                </div>
              )}
              <Button asChild>
                <Link
                  href="/compare?type=Sale"
                  className={cn(
                    "mt-4 hidden w-full lg:flex",
                    !compareCount &&
                      "pointer-events-none cursor-not-allowed bg-primary/50"
                  )}
                  target="_blank"
                >
                  Compare
                </Link>
              </Button>
            </div>
          ),
        },
        {
          id: "rental",
          label: `Rental (${rentals?.length})`,
          tabTrigger: {
            className:
              "text-xs hover:rounded-full hover:bg-[#eee] hover:text-[#000] hover:shadow-md data-[state=active]:rounded-full data-[state=active]:bg-black data-[state=active]:text-white data-[state=active]:shadow-md",
          },
          content: () => (
            <div className="space-y-4">
              {rentals &&
                rentals?.map((listing, index) => {
                  return (
                    <React.Fragment key={listing._id}>
                      <Card
                        key={listing._id}
                        className="rounded-none border-0 bg-inherit p-0 shadow-none"
                      >
                        <CardContent className="p-0">
                          <div className="flex justify-between gap-x-2">
                            <div className="relative h-14 w-14 overflow-hidden rounded-md border">
                              {listing.images ? (
                                <>
                                  <Image
                                    src={
                                      listing.images && listing?.images[0]
                                        ? `https://api.rezide.in/v1/admin/file/upload/${listing?.images[0]?.url}`
                                        : listing.sample_flats
                                          ? `https://api.rezide.in/v1/admin/file/upload/${listing?.images[0]?.url}`
                                          : "/logo.svg"
                                    }
                                    alt={listing.listingName}
                                    className="h-full w-full object-cover"
                                    fill
                                    priority
                                  />
                                </>
                              ) : (
                                <>
                                  <Image
                                    src={
                                      listing.apartment && listing?.apartment[0]
                                        ? `https://api.rezide.in/v1/admin/file/upload/${listing?.apartment[0]?.url}`
                                        : listing.sample_flats
                                          ? `https://api.rezide.in/v1/admin/file/upload/${listing?.sample_flats[0]?.url}`
                                          : "/logo.svg"
                                    }
                                    alt={listing.listing_name}
                                    className="h-full w-full object-cover"
                                    fill
                                    priority
                                  />
                                </>
                              )}
                            </div>

                            <div className="flex-1">
                              <CardTitle className="line-clamp-1 text-sm">
                                {listing.listingName || listing.listing_name}
                              </CardTitle>
                              {/* <CardDescription className="text-xs">
                                {listing.listing_location}
                              </CardDescription> */}

                              <span className="mt-2 text-xs font-medium">
                                {listing.property_purpose === "rent" ||
                                listing.propertyPurpose === "rent"
                                  ? formatCurrency(
                                      listing.price || listing.monthly_rent
                                    )
                                  : listing.discountPrice ||
                                      listing.discount_price
                                    ? formatCurrency(
                                        listing.discountPrice ||
                                          listing.discount_price
                                      )
                                    : formatCurrency(
                                        listing.price || listing.monthly_rent
                                      )}
                              </span>
                            </div>

                            <Button
                              type="button"
                              variant={"ghost"}
                              size={"icon"}
                              className="flex flex-col items-center justify-center"
                              onClick={() =>
                                dispatch(
                                  removeFromCompare({ listing: listing._id })
                                )
                              }
                            >
                              <Icon name="LuTrash2" className="text-red-400" />
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                      {rentals.length - 1 !== index && <Separator />}
                    </React.Fragment>
                  );
                })}
              {rentals && rentals?.length === 0 && (
                <div className="flex h-32 items-center justify-center">
                  <p className="text-sm text-gray-500">
                    No rental properties to compare
                  </p>
                </div>
              )}
              <Button asChild>
                <Link
                  href="/compare?type=Rental"
                  className={cn(
                    "mt-4 hidden w-full lg:flex",
                    !compareCount &&
                      "pointer-events-none cursor-not-allowed bg-primary/50"
                  )}
                  target="_blank"
                >
                  Compare
                </Link>
              </Button>
            </div>
          ),
        },

        {
          id: "projects",
          label: `Projects (${projects?.length})`,
          tabTrigger: {
            className:
              "text-xs hover:rounded-full hover:bg-[#eee] hover:text-[#000] hover:shadow-md data-[state=active]:rounded-full data-[state=active]:bg-black data-[state=active]:text-white data-[state=active]:shadow-md",
          },
          content: () => (
            <div className="space-y-4">
              {projects &&
                projects?.map((project, index) => {
                  return (
                    <React.Fragment key={project._id}>
                      <Card className="rounded-none border-0 bg-inherit p-0 shadow-none">
                        <CardContent className="p-0">
                          <div className="flex justify-between gap-x-2">
                            <div className="relative h-14 w-14 overflow-hidden rounded-md border">
                              <Image
                                src={
                                  project.images && project.images[0]
                                    ? `https://api.rezide.in/v1/admin/file/upload/${project.images[0]?.url}`
                                    : "/logo.svg"
                                }
                                alt={project.project_name}
                                className="h-full w-full object-cover"
                                fill
                                priority
                              />
                            </div>

                            <div className="flex-1">
                              <CardTitle className="line-clamp-1 text-sm">
                                {project.project_name}
                              </CardTitle>
                              <CardDescription className="text-xs">
                                {project.project_location}
                              </CardDescription>
                            </div>

                            <Button
                              type="button"
                              variant={"ghost"}
                              size={"icon"}
                              className="flex flex-col items-center justify-center"
                              onClick={() =>
                                dispatch(
                                  removeFromCompare({ project: project._id })
                                )
                              }
                            >
                              <Icon name="LuTrash2" className="text-red-400" />
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                      {projects.length - 1 !== index && <Separator />}
                    </React.Fragment>
                  );
                })}
              {projects && projects?.length === 0 && (
                <div className="flex h-32 items-center justify-center">
                  <p className="text-sm text-gray-500">
                    No projects to compare
                  </p>
                </div>
              )}
              <Button asChild>
                <Link
                  href="/compare?type=Projects"
                  className={cn(
                    "mt-4 hidden w-full lg:flex",
                    !compareCount &&
                      "pointer-events-none cursor-not-allowed bg-primary/50"
                  )}
                  target="_blank"
                >
                  Compare
                </Link>
              </Button>
            </div>
          ),
        },
      ]}
    />
  );
};
