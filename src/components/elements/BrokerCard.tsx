import React from "react";
import { Card, CardContent, CardHeader } from "../ui/card";
import Image from "next/image";
import Link from "next/link";
import { Separator } from "../ui/separator";
import { useGetListingWithParamsQuery } from "@/lib/slice/api/listingApiSlice";

interface BrokerCardProps {
  data?: Record<string, any> | any;
  filteredArray?: any;
}

interface ResponseWithErrorMessage {
  general_information?: {
    logo?: string;
    firm_name?: string;
    operating_since?: any;
    allProjects?: any;
  };
}

interface id {
  _id?: string;
}

const BrokerCard = ({ data, filteredArray }: BrokerCardProps) => {
  const listingParams = new URLSearchParams();
  if (data && data !== undefined) {
    listingParams.set("firm_id", data?._id);
  }

  const { data: listings, isLoading: isListingsLoading } =
    useGetListingWithParamsQuery(
      {
        args: listingParams.toString(),
      },
      {
        refetchOnMountOrArgChange: true,
        skip: !data?._id,
      }
    );

  const rentCount = listings?.result_rent;
  const saleCount = listings?.result_sale;

  const firmListings = isListingsLoading ? undefined : listings?.data;

  // Convert array of objects to array of strings
  const allSubRegions =
    data?.general_information?.allSubRegions
      ?.map((item: any) => item.label)
      ?.join(", ") || "N/A";

  const allLocalities =
    data?.general_information?.allLocalities
      ?.map((item: any) => item.label)
      ?.join(", ") || "N/A";

  const allProjects =
    data?.general_information?.allProjects
      ?.map((item: any) => item.label)
      ?.join(", ") || "N/A";

  return (
    <>
      <Card className="overflow-hidden lg:max-w-screen-sm">
        <CardHeader className="p-0">
          <div className="p-2">
            <Link
              href={`/brokers/${data?.general_information?.firm_name}`}
              target="_blank"
            >
              <div className="relative h-40 w-auto">
                <Image
                  src={
                    data?.general_information?.logo
                      ? `https://api.rezide.in/v1/admin/file/upload/${data?.general_information?.logo}`
                      : "/assets/image/empty.gif"
                  }
                  alt={data?.general_information?.firm_name as string}
                  sizes="100vw"
                  fill
                  priority
                  className="object-contain"
                />
              </div>
            </Link>
          </div>
        </CardHeader>
        <Separator />
        <CardContent className="p-3">
          <div className="mb-4">
            <h3 className="flex">
              <Link
                className="truncate text-lg font-semibold"
                href={`/brokers/${data?.general_information?.firm_name}`}
                target="_blank"
              >
                {data?.general_information?.firm_name}
              </Link>
            </h3>
            <div className="text-xs font-normal">
              RERA ID: {data?.documents?.rera_no}
            </div>
          </div>
          <Separator className="my-1" />
          <div className="mt-2 flex flex-wrap justify-between">
            <p className="mb-1 flex gap-2 text-xs font-medium text-muted-foreground">
              <strong>Operating Since </strong>
              <p className="">
                {data?.general_information?.operating_since
                  ? data?.general_information?.operating_since?.value
                  : "N/A"}
              </p>
            </p>
            <p className="flex gap-2 text-xs font-medium text-muted-foreground">
              <strong>Team members </strong>
              <p className="">
                {" "}
                {data?.managers?.length + data?.agents?.length || 0}
              </p>
            </p>
          </div>
          <Separator className="my-1" />
          <div className="mt-2 flex flex-wrap justify-between">
            <p className="mb-1 flex gap-2 text-xs font-medium text-muted-foreground">
              <strong>Sale listings </strong>
              <p className="">{saleCount ? saleCount : 0}</p>
            </p>
            <p className="flex gap-2 text-xs font-medium text-muted-foreground">
              <strong>Rental listings </strong>
              <p className="">{rentCount ? rentCount : 0}</p>
            </p>
          </div>
          <Separator className="my-1" />
          <div className="mt-2 flex flex-wrap justify-between">
            <p className="mb-1 flex gap-2 overflow-hidden text-xs font-medium text-muted-foreground">
              <strong className="flex-initial flex-shrink-0">
                Active areas{" "}
              </strong>
              <p className="flex-auto truncate">{allSubRegions}</p>
            </p>
          </div>
          <Separator className="my-1" />
          <div className="mt-2 flex flex-wrap justify-between">
            <p className="mb-1 flex gap-2 overflow-hidden text-xs font-medium text-muted-foreground">
              <strong className="flex-initial flex-shrink-0">
                Active buildings
              </strong>
              <p className="truncate">{allProjects}</p>
            </p>
          </div>
        </CardContent>
      </Card>
    </>
  );
};

export default BrokerCard;
