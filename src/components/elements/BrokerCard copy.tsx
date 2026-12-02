import React from "react";
import { Card, CardContent, CardHeader } from "../ui/card";
import Image from "next/image";
import Link from "next/link";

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
  // const broker = data as ResponseWithErrorMessage;
  // const id = data as id;
  // const image = broker?.general_information?.logo
  //   ? `https://api.rezide.in/v1/admin/file/upload/${broker?.general_information?.logo}`
  //   : "/assets/image/empty.gif";

  // var listing_no = 0;
  // filteredArray &&
  //   Object.keys(filteredArray).forEach((key) => {
  //     if (String(key) === String(id?._id)) {
  //       listing_no = filteredArray[key];
  //     }
  //   });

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
        <CardContent className="p-3">
          <h3 className="flex">
            <Link
              className="truncate font-semibold"
              href={`/brokers/${data?.general_information?.firm_name}`}
              target="_blank"
            >
              {data?.general_information?.firm_name}
            </Link>
          </h3>
          <div className="mt-2 flex flex-wrap justify-between">
            <p className="mb-1 text-xs font-medium text-muted-foreground">
              No. of Listings: <strong>{data?.listingCount}</strong>
            </p>
            <p className="text-xs font-medium text-muted-foreground">
              Operating Since:{" "}
              <strong>
                {data?.general_information?.operating_since
                  ? data?.general_information?.operating_since?.value
                  : "N/A"}
              </strong>
            </p>
          </div>
        </CardContent>
      </Card>
    </>
  );
};

export default BrokerCard;
