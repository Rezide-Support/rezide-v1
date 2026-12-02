import React, { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { photoBaseURL } from "@/utils/urls";
import { Icon } from "./Icon";
import dayjs from "dayjs";
import Image from "next/image";
import { Button, buttonVariants } from "../ui/button";
import Link from "next/link";
import { Collapsible, CollapsibleContent } from "../ui/collapsible";
import { CollapsibleTrigger } from "@radix-ui/react-collapsible";
import { useGetProjectsByFiltersQuery } from "@/lib/slice/api/projectApiSlice";
import { useDialog } from "../providers/DialogProvider";
import { ProjectContactCard } from "./ProjectContactCard";
import { useAppDispatch, useAppSelector } from "@/lib/hooks";

export interface Address {
  city: {
    label: string;
  };
  country: {
    label: string;
  };
  locality: {
    label: string;
  };
  pincode: {
    label: string;
  };
  region: {
    label: string;
  };
  sub_region: {
    label: string;
  };
  state: {
    label: string;
  };
  line1?: {
    label: string;
  };
  line2?: {
    label: string;
  };
}

export interface DeveloperCardProps {
  className?: string;
  data: {
    id: string;
    name: string;
    logo:
      | {
          label: string;
          url: string;
        }
      | string;
    address: Address;
    description: string;
    established: string;
    cities: string;
  };
}

const DeveloperCard = ({ data, className }: DeveloperCardProps) => {
  const isMobile = useMediaQuery("(max-width: 430px)");
  const experience = data.established
    ? dayjs(Date.now()).diff(data.established, "year") + "+ years"
    : "N/A";
  const developerLogo =
    typeof data?.logo === "string" ? data?.logo : data?.logo?.url;
  const [readMoreOpen, setReadMoreOpen] = useState(false);

  const { data: projectsData, isLoading: isProjectsLoading } =
    useGetProjectsByFiltersQuery({
      pageNo: 1,
      pageSize: 50,
      project_names_localities_subRegions: [data?.name],
    });

  const all_project_count = projectsData?.result_count || 0;
  const ready_to_move_data = projectsData?.data?.filter(
    (item: any) => item.status === "Ready to Move"
  );
  const ready_to_move_count = ready_to_move_data?.length || 0;
  const under_construction_data = projectsData?.data?.filter(
    (item: any) => item.status === "Under Construction"
  );
  const under_construction_count = under_construction_data?.length || 0;
  const newly_launched_data = projectsData?.data?.filter(
    (item: any) => item.status === "New Launch"
  );
  const newly_launched_count = newly_launched_data?.length || 0;

  const showDialog = useDialog();
  const handleProjectContactCard = async () => {
    await showDialog({
      title: "",
      content: (
        <ProjectContactCard
          userInfo={""}
          developerName={data?.name || ""}
          contact={""}
          email={""}
          developerId={data?.id}
        />
      ),
      dialogStyles: "max-w-[1200px] w-full lg:rounded-4xl md:rounded-2xl",
      titleStyles: "text-xl font-semibold text-center",
    });
  };

  return (
    <>
      <Card
        className={cn(
          "mt-0 h-auto border-none bg-transparent shadow-none md:mt-3",
          className
        )}
      >
        <CardContent className="flex flex-col gap-6 p-0 md:grid md:grid-cols-3 md:items-stretch">
          {/* Left Section */}
          <div className="flex h-full flex-col md:col-span-2">
            <div className="mb-2 flex flex-row items-center gap-4">
              <div className="relative h-16 w-16 overflow-hidden rounded-full border border-gray-200 md:h-24 md:w-24">
                <Image
                  src={`${photoBaseURL}${developerLogo}`}
                  className="object-contain p-2"
                  alt="developer logo"
                  priority
                  fill
                />
              </div>
              <div>
                <h3 className="text-lg font-medium md:text-2xl">{data.name}</h3>
                {data.address?.city?.label && data.address?.state?.label && (
                  <div className="flex items-center gap-1">
                    <Icon name="LuMapPin" className="h-4 w-4 text-gray-500" />
                    <p className="text-sm text-muted-foreground">
                      {data.address.city.label}, {data.address.state.label}
                    </p>
                  </div>
                )}
              </div>
            </div>

            <div className="flex-1">
              <h3 className="mb-2 text-base font-semibold">Description</h3>
              <Collapsible
                open={readMoreOpen}
                onOpenChange={() => setReadMoreOpen(!readMoreOpen)}
              >
                <p
                  className={cn(
                    "line-clamp-6 text-base",
                    readMoreOpen ? "hidden" : ""
                  )}
                >
                  {data.description}
                </p>
                <CollapsibleContent>
                  <p className="text-base">{data.description}</p>
                </CollapsibleContent>
                <CollapsibleTrigger>
                  <p className="text-blue-500">
                    {readMoreOpen ? "Read less" : "Read more"}
                  </p>
                </CollapsibleTrigger>
              </Collapsible>
            </div>

            <div className="mt-8 flex flex-row gap-2">
              <Link
                href={`/developers/${data.id}`}
                target="_blank"
                className={cn(
                  buttonVariants({ variant: "default" }),
                  "w-full border border-primary py-6 px-2 text-base font-medium text-white"
                )}
              >
                Builder Details
              </Link>
              <Button
                variant="outline"
                onClick={handleProjectContactCard}
                className="w-full border border-primary bg-transparent py-6 px-2 text-base font-medium text-primary outline-none hover:bg-primary hover:text-white"
              >
                Contact Builder
              </Button>
            </div>
          </div>

          {/* Right Section */}
          <div className="flex h-full flex-col md:col-span-1">
            <div className="flex w-full flex-1 flex-col justify-evenly items-center gap-2 rounded-2xl bg-gray-100 p-2 py-3 lg:py-3 px-3">
              <div className="rounded-xl w-full bg-white p-4">
                <h3 className="text-base font-medium">Experience</h3>
                <p className="text-base font-semibold text-black">
                  {experience}
                </p>
              </div>
              <div className="rounded-xl w-full bg-white p-4">
                <h3 className="text-base font-medium">Operating in</h3>
                <p className="text-base font-semibold text-black">
                  {data.cities}
                </p>
              </div>

              <div className="grid grid-cols-2 grid-rows-2 w-full gap-2">
                <div className="rounded-xl bg-white w-full p-4">
                  <h3 className="text-base font-medium">All Projects</h3>
                  <p className="text-base font-semibold text-black">
                    {all_project_count}
                  </p>
                </div>
                <div className="rounded-xl bg-white w-full p-4">
                  <h3 className="text-base font-medium">Ready to Move</h3>
                  <p className="text-base font-semibold text-black">
                    {ready_to_move_count}
                  </p>
                </div>
                <div className="rounded-xl bg-white w-full p-4">
                  <h3 className="text-base font-medium">Under Const.</h3>
                  <p className="text-base font-semibold text-black">
                    {under_construction_count}
                  </p>
                </div>
                <div className="rounded-xl bg-white w-full p-4">
                  <h3 className="text-base font-medium">Newly Launched</h3>
                  <p className="text-base font-semibold text-black">
                    {newly_launched_count}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </>
  );
};

export default DeveloperCard;
