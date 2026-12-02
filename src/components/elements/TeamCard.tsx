"use client";
import React from "react";
import { usePathname } from "next/navigation";
import { Card, CardContent, CardHeader } from "../ui/card";
import Image from "next/image";
import Link from "next/link";
import {
  useGetBrokerQuery,
  useGetListingsCountQuery,
  useGetListingsQuery,
} from "@/lib/slice/api/listingApiSlice";

interface TeamCardProps {
  data?: any;
  type?: string;
  isAgent?: boolean;
}

const TeamCard = ({ data, type, isAgent }: TeamCardProps) => {
  const pathname = usePathname();
  const params = new URLSearchParams();
  params.set("broker_id", data?._id);
  const { data: listings, isLoading: isListingsLoading } =
    useGetListingsCountQuery(
      {
        args: params.toString(),
      },
      {
        skip: !data?._id,
        refetchOnMountOrArgChange: true,
      }
    );

  const rent = isListingsLoading ? null : listings?.result_rent;
  const sale = isListingsLoading ? null : listings?.result_sale;

  let path = pathname;
  if (isAgent) {
    const split = pathname.split("/").pop();
    path = pathname.replace(split || "", "");
  }

  return (
    <>
      <Card className="overflow-hidden lg:max-w-screen-sm">
        <CardHeader className="p-0">
          <div className="h-[250px] object-cover">
            <Link
              href={`${path}${!isAgent ? "/" : ""}${data?._id}`}
              target="_blank"
            >
              <div className="relative h-60 w-auto overflow-hidden rounded-md">
                <Image
                  src={`${data?.logo ? `https://api.rezide.in/v1/admin/file/upload/${data?.logo}` : "/assets/image/empty.gif"}`}
                  alt={`${data?.fname} ${data?.lname}`}
                  sizes="100vw"
                  fill
                  priority
                  className="h-full object-contain"
                />
              </div>
            </Link>
          </div>
        </CardHeader>
        <CardContent className="p-0 px-3 py-3">
          <h3 className=" flex truncate font-semibold">
            <Link
              href={`${path}${!isAgent ? "/" : ""}${data?._id}`}
              target="_blank"
            >
              {data?.fname} {data?.lname}
            </Link>
          </h3>
          <div className="flex justify-between">
            <p className="mb-1 text-xs font-medium text-muted-foreground">
              {type}
            </p>
            <p className="mb-1 text-xs font-medium text-muted-foreground">
              Operating since:{" "}
              <strong>
                {data?.operating_since ? data?.operating_since?.value : "N/A"}
              </strong>
            </p>
          </div>
          <div className="flex justify-between">
            <p className="text-xs font-medium text-muted-foreground">
              Rental Listing: <strong>{rent}</strong>
            </p>
            <p className="text-xs font-medium text-muted-foreground">
              Sale Listing: <strong>{sale}</strong>
            </p>
          </div>
        </CardContent>
      </Card>
    </>
  );
};

export default TeamCard;
