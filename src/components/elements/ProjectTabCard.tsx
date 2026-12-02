import React from "react";
import { Card } from "../ui/card";
import { ScrollArea } from "../ui/scroll-area";
import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { useGetProjectsByIDQuery } from "@/lib/slice/api/projectApiSlice";
import { Icon } from "./Icon";

interface ProjectTabCardProps {
  className?: string;
  data?: any;
  link?:any
}

const ProjectTabCard = ({ className, data, link }: ProjectTabCardProps) => {
  const missingValueDisplay = "-";
  const projectID = data?.listing_details?.project?._id
    ? data?.listing_details?.project?._id
    : null;

  const dataFilter = {
    projectIds: [projectID],
  };

  const { data: projectData } = useGetProjectsByIDQuery(dataFilter);

  const dataProject =
    projectData && projectData?.data.length > 0 ? projectData?.data : ``;

  return (
    <>
      <Card
        className={cn(
          "mt-3 rounded-xl bg-[#FAFAF9] shadow-md before:blur-3xl lg:h-[666px] lg:rounded-md lg:border lg:border-[#BDBDBD] lg:shadow-none",
          className
        )}
      >
        <ScrollArea className="h-full">
          <div className="grid gap-8 p-5">
            <div className="grid h-full grid-cols-1 items-center gap-4 bg-[#fff] lg:grid-cols-2">
              <div className="grid h-full">
                <Link href={`${link}`} target="_blank">
                {data?.listing_details?.project?.media?.images[0]?.url ? (
                  <Image
                    src={`https://api.rezide.in/v1/admin/file/upload/${data?.listing_details?.project?.media?.images[0]?.url}`}
                    width={352}
                    height={352}
                    alt=""
                    priority
                    className="h-[200px] w-full object-cover lg:h-[350px]"
                  />
                ) : (
                  <Image
                    src={"/assets/image/empty.gif"}
                    width={352}
                    height={352}
                    alt=""
                    priority
                    className="h-[200px] w-full object-cover lg:h-[350px]"
                  />
                )}
                </Link>
              </div>
              <div className="p-3 lg:p-0">
              <Link href={`${link}`} target="_blank">
                <h3 className="mb-5 text-sm font-semibold uppercase text-[#242424]">
                  {data &&
                    data.listing_details?.project?.general_information
                      ?.project_name}{" "}
                  - Key Features
                </h3>
                </Link>
                <ScrollArea className="h-full lg:h-[280px]">
                  <ul className="list-none space-y-2.5 pr-5">
                    {data?.listing_details?.project?.project_description
                      ?.highlights &&
                      data?.listing_details?.project?.project_description
                        ?.highlights &&
                      data?.listing_details?.project?.project_description
                        ?.highlights?.length > 0 &&
                      data?.listing_details?.project?.project_description?.highlights?.map(
                        (item: any, index: number) => (
                          <li
                            key={index}
                            className="flex items-start gap-2 text-sm font-normal text-[#242424]"
                          >
                            <Icon name="LuMinus" className="h-4 w-4" />
                            <span>{item}</span>
                          </li>
                        )
                      )}
                  </ul>
                </ScrollArea>
              </div>
            </div>
            {/* <p className="text-xs font-normal hidden md:block text-[#6D6D6D] md:text-sm">
              {data?.listing_details?.project?.project_description
                ?.description &&
                data?.listing_details?.project?.project_description
                  ?.description}
            </p> */}
            <div className="flex justify-between w-full sm:grid sm:grid-cols-2 gap-5 lg:grid-cols-3 lg:gap-10">
              <div className="border-b border-[#BDBDBD]">
                <h3 className="mb-2 text-xs font-semibold uppercase text-[#6D6D6D] lg:text-sm">
                  No. of towers
                </h3>
                <p className="text-sm font-normal text-[#242424]">
                  {dataProject && dataProject[0] && dataProject[0]?.towerCount
                    ? dataProject[0]?.towerCount
                    : missingValueDisplay}
                </p>
              </div>
              <div className="border-b border-[#BDBDBD]">
                <h3 className="mb-2 text-xs font-semibold uppercase text-[#6D6D6D] lg:text-sm">
                  Total units
                </h3>
                <p className="text-sm font-normal text-[#242424]">
                  {dataProject && dataProject[0] && dataProject[0]?.no_units
                    ? dataProject[0]?.no_units
                    : missingValueDisplay}
                </p>
              </div>
              <div className="border-b border-[#BDBDBD]">
                <h3 className="mb-2 text-xs font-semibold uppercase text-[#6D6D6D] lg:text-sm">
                  Total area
                </h3>
                <p className="text-sm font-normal text-[#242424]">
                  {dataProject &&
                  dataProject[0] &&
                  dataProject[0]?.general_information?.acres
                    ? `${dataProject[0]?.general_information?.acres} ${dataProject[0]?.general_information?.plot_area?.name || ""}`
                    : missingValueDisplay}
                </p>
              </div>
            </div>
          </div>
        </ScrollArea>
      </Card>
    </>
  );
};

export default ProjectTabCard;
