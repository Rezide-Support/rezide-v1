"use client";
import React, { useState, useEffect } from "react";
import Breadcrumb from "@/components/elements/Breadcrumb";
import Section from "@/components/elements/Section";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/elements/Icon";
import { Badge } from "@/components/ui/badge";
import { AddressModal } from "@/components/modal/AddressModal";
import { address, filterData, rent, rents, sales } from "@/data/Data";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import SectionTitle from "@/components/elements/SectionTitle";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { ListingCard, Skelet } from "@/components/elements/ListingCard";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { CarouselTeam } from "@/components/carousels/CarouselTeam";
import Pagination from "@/components/elements/Pagination";
import {
  useGetBrokerQuery,
  useGetListingWithParamsQuery,
  useGetListingsQuery,
} from "@/lib/slice/api/listingApiSlice";
import {
  useGetBrokerByNameQuery,
  useGetBrokesByNameQuery,
  useGetLocalityCountsQuery,
  useGetProjectCountsQuery,
  useGetSubRegionCountsQuery,
} from "@/lib/slice/api/BrokerApiSlice";
import Link from "next/link";
import TruncateText from "@/components/elements/TruncateText";
import { useAppSelector } from "@/lib/hooks";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";
import BrokerForm from "../find-broker/BrokerForm";
import { photoBaseURL } from "@/utils/urls";
import { useGetDeveloperByIDQuery } from "@/lib/slice/api/developerApiSlice";
import dayjs from "dayjs";
import { useDialog } from "@/components/providers/DialogProvider";
import { useGetProjectsByFiltersQuery } from "@/lib/slice/api/projectApiSlice";
import { ProjectFullWidthCard } from "@/components/elements/ProjectFullWidthCard";

interface DeveloperProfileProps {
  params?: any;
  searchParams?: any;
}

const DeveloperProfile = ({ params, searchParams }: DeveloperProfileProps) => {
  const { userInfo } = useAppSelector((state) => state.auth);
  const [activeTab, setActiveTab] = useState("available-sale");
  const showDialog = useDialog();

  const { data: developer, isLoading: isDeveloperLoading } =
    useGetDeveloperByIDQuery(
      {
        id: params?.id,
      },
      {
        refetchOnMountOrArgChange: true,
      }
    );

  const pageSize = searchParams?.pageSize || 9;
  const pageNo = searchParams.page || 1;

  const listingParams = new URLSearchParams();

  const NoProjectsFound = () => (
    <div className="mt-5">
      <div className="flex w-full flex-col items-center justify-center rounded-xl border py-4 shadow">
        <Image
          src={"/assets/image/empty.gif"}
          alt=""
          width={250}
          height={250}
          className="object-contain"
        />
        <p className="text-center font-semibold text-[#242424]">
          No projects found
        </p>
      </div>
    </div>
  );

  const established = developer
    ? developer.general_information.estd_year
    : "N/A";
  const experience =
    established !== "N/A"
      ? dayjs(Date.now()).diff(established, "year") + "+ years"
      : "N/A";
  const developerLogos = developer
    ? developer.media.images.filter(
        (item: any) => item.label === "Developer Logo"
      )
    : [];
  const developerLogo =
    developerLogos && developerLogos.length > 0 ? developerLogos[0].url : "";
  const developerName = developer
    ? developer.general_information.developer_name
    : "";
  const addresses =
    developer && developer.contact_details
      ? developer.contact_details.address
      : [];
  const updatedAddresses =
    addresses && addresses.length > 0
      ? addresses.map((item: any) => {
          return {
            ...item,
            address_type: item.address_type.label,
            city: item.city.label,
            state: item.state.label,
            country: item.country.label,
            locality: item.locality.label,
            region: item.region.label,
            sub_region: item.sub_region.label,
            line1: item.line_1,
            line2: item.line_2,
          };
        })
      : [];
  const address = addresses ? addresses[0] : "";
  const description = developer
    ? developer.general_information.description
    : "";
  const cities =
    developer && addresses
      ? addresses
          .map(
            (item: any, index: number) =>
              `${item.city.label}${index === addresses.length - 1 ? "" : ", "}`
          )
          .filter((item: any) => item !== "undefined")
      : "";

  const { data: projectsData, isLoading: isProjectsLoading } =
    useGetProjectsByFiltersQuery({
      pageNo: 1,
      pageSize: 50,
      project_names_localities_subRegions: [developerName],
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

  const ViewAllProjectsLink = () => (
    <div className="flex items-center justify-center py-10">
      <Link
        href={`/projects/all?searchQuery=${developerName}`}
        className="text-center font-medium text-blue-500"
      >
        View All Projects
      </Link>
    </div>
  );

  const showAddressDialog = async () => {
    await showDialog({
      title: "Address",
      content: (
        <div className="flex flex-wrap items-stretch gap-3">
          {updatedAddresses &&
            updatedAddresses.length > 0 &&
            updatedAddresses.map((item: any, index: number) => (
              <Card key={index} className="flex-1">
                <CardHeader>
                  <CardTitle className="capitalize">
                    {item.address_type}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <address className="text-muted-foreground">
                    {item.line1},
                    <br />
                    {item.line2 ? (
                      <>
                        {item.line2},
                        <br />
                      </>
                    ) : (
                      ""
                    )}
                    {item.city} - {item.pincode}
                  </address>
                </CardContent>
              </Card>
            ))}
        </div>
      ),
      dialogStyles: "max-w-[700px] lg:rounded-3xl md:rounded-2xl",
    });
  };

  return (
    <>
      {isDeveloperLoading ? (
        <Section className="flex h-screen w-screen items-center justify-center">
          <span className="flex items-center justify-center">
            <Icon name="LuLoaderCircle" className="h-10 w-10 animate-spin" />
          </span>
        </Section>
      ) : (
        <>
          <Section className="flex flex-col p-4 md:p-6 lg:p-10">
            {/* Top bar */}
            <div className="flex flex-col gap-4 md:flex-row md:justify-between">
              <div className="flex flex-row items-center gap-4">
                <div
                  className={cn(
                    "relative h-16 w-16 overflow-hidden rounded-full border border-gray-200 md:h-24 md:w-24",
                    !developerLogo && "flex items-center justify-center"
                  )}
                >
                  {developerLogo ? (
                    <Image
                      src={`${photoBaseURL}${developerLogo}`}
                      className="object-contain p-2"
                      alt="developer logo"
                      priority
                      fill
                    />
                  ) : (
                    <Icon name="LuUser" className="h-12 w-12 text-gray-200" />
                  )}
                </div>
                <div>
                  <h3 className="text-lg font-medium md:text-2xl">
                    {developerName}
                  </h3>
                  {address?.city?.label && address?.state?.label && (
                    <div className="flex items-center gap-1">
                      <Icon name="LuMapPin" className="h-4 w-4 text-gray-500" />
                      <p className="text-sm text-muted-foreground">
                        {address.city.label}, {address.state.label}
                      </p>
                    </div>
                  )}
                </div>
              </div>
              <div className="w-full rounded-xl border-[8px] border-gray-100 bg-white p-4 md:w-1/2">
                <h3 className="text-base font-medium text-gray-400">
                  Experience
                </h3>
                <p className="text-base font-semibold text-black">
                  {experience}
                </p>
              </div>
            </div>

            {/* Project stats */}
            <div className="mt-4 flex w-full flex-col gap-2">
              <div className="grid grid-cols-2 gap-2 md:grid-cols-4">
                <div className="rounded-xl border-[8px] border-gray-100 bg-white p-4">
                  <h3 className="text-sm font-medium text-gray-400 md:text-base">
                    All Projects
                  </h3>
                  <p className="text-base font-semibold text-black">
                    {all_project_count}
                  </p>
                </div>
                <div className="rounded-xl border-[8px] border-gray-100 bg-white p-4">
                  <h3 className="text-sm font-medium text-gray-400 md:text-base">
                    Ready to Move
                  </h3>
                  <p className="text-base font-semibold text-black">
                    {ready_to_move_count}
                  </p>
                </div>
                <div className="rounded-xl border-[8px] border-gray-100 bg-white p-4">
                  <h3 className="text-sm font-medium text-gray-400 md:text-base">
                    Under Const.
                  </h3>
                  <p className="text-base font-semibold text-black">
                    {under_construction_count}
                  </p>
                </div>
                <div className="rounded-xl border-[8px] border-gray-100 bg-white p-4">
                  <h3 className="text-sm font-medium text-gray-400 md:text-base">
                    Newly Launched
                  </h3>
                  <p className="text-base font-semibold text-black">
                    {newly_launched_count}
                  </p>
                </div>
              </div>
            </div>

            {/* About Developer */}
            <div className="mt-4">
              <h3 className="mb-2 text-xl font-semibold md:text-2xl">About</h3>
              <p className="text-sm leading-relaxed md:text-base">{description}</p>
            </div>

            {/* Developer Details */}
            <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              <div className="flex flex-col gap-2">
                <h3 className="mb-2 text-xl font-semibold md:text-2xl">Address</h3>
                {addresses && addresses.length > 0 ? (
                  <div
                    className={cn(
                      addresses && addresses.length > 0 ? "cursor-pointer" : ""
                    )}
                    onClick={showAddressDialog}
                  >
                    {addresses.map((add: any, index: number) =>
                      add.address_type.label ? (
                        <p className="text-blue-600" key={index}>
                          {add.address_type.label}{" "}
                          {index === addresses.length - 1 ? "" : ", "}
                        </p>
                      ) : (
                        <p className="text-base" key={index}>
                          N/A
                        </p>
                      )
                    )}
                  </div>
                ) : (
                  <p className="text-base">N/A</p>
                )}
              </div>
              <div className="flex flex-col gap-2">
                <h3 className="mb-2 text-xl font-semibold md:text-2xl">Established In</h3>
                <p className="text-base md:text-lg">{established}</p>
              </div>
              <div className="flex flex-col gap-2">
                <h3 className="mb-2 text-xl font-semibold md:text-2xl">Operating In</h3>
                <p className="text-base md:text-lg">
                  {cities && cities.length > 0 ? cities : "N/A"}
                </p>
              </div>
            </div>
          </Section>

          {/* Developer Projects */}
         <Section className="pt-10 flex flex-col items-center h-full justify-center">
          

            <SectionTitle
              title={`Projects By ${developerName.toUpperCase()}`}
              className="mb-5 flex justify-center text-center uppercase md:hidden"
            />
          
            <Tabs
              defaultValue="all-projects"
              onValueChange={(tab) => setActiveTab(tab)}
            >
              <ScrollArea className="max-w-[23rem] lg:max-w-full">
                <div className="flex flex-col items-center justify-between">
                  <SectionTitle
                    title={`Projects By ${developerName.toUpperCase()}`}
                    className="hidden uppercase lg:flex lg:text-xl sm:pb-5"
                  />
                  <TabsList className="grid h-10 grid-cols-4 min-w-[600px] lg:min-w-0 w-full gap-1 rounded-full border bg-transparent px-1 max-w-4xl">
                    <TabsTrigger
                      value="all-projects"
                      className="text-sm hover:rounded-full hover:bg-[#eee] hover:text-[#000] hover:shadow-md data-[state=active]:rounded-full data-[state=active]:bg-black data-[state=active]:text-white data-[state=active]:shadow-md"
                    >
                      <div className="flex items-center gap-x-2">
                        All Projects
                        {all_project_count ? (
                          <Badge
                            variant={"secondary"}
                            className="flex items-center justify-center rounded-full text-xs"
                          >
                            {all_project_count}
                          </Badge>
                        ) : null}
                      </div>
                    </TabsTrigger>
                    <TabsTrigger
                      value="ready-to-move"
                      className="text-sm hover:rounded-full hover:bg-[#eee] hover:text-[#000] hover:shadow-md data-[state=active]:rounded-full data-[state=active]:bg-black data-[state=active]:text-white data-[state=active]:shadow-md"
                    >
                      <div className="flex items-center gap-x-2">
                        Ready To Move
                        {ready_to_move_count ? (
                          <Badge
                            variant={"secondary"}
                            className="flex items-center justify-center rounded-full text-xs"
                          >
                            {ready_to_move_count}
                          </Badge>
                        ) : null}
                      </div>
                    </TabsTrigger>
                    <TabsTrigger
                      value="under-construction"
                      className="text-sm hover:rounded-full hover:bg-[#eee] hover:text-[#000] hover:shadow-md data-[state=active]:rounded-full data-[state=active]:bg-black data-[state=active]:text-white data-[state=active]:shadow-md"
                    >
                      <div className="flex items-center gap-x-2">
                        Under Construction
                        {under_construction_count ? (
                          <Badge
                            variant={"secondary"}
                            className="flex items-center justify-center rounded-full text-xs"
                          >
                            {under_construction_count}
                          </Badge>
                        ) : null}
                      </div>
                    </TabsTrigger>
                    <TabsTrigger
                      value="newly-launched"
                      className="text-sm hover:rounded-full hover:bg-[#eee] hover:text-[#000] hover:shadow-md data-[state=active]:rounded-full data-[state=active]:bg-black data-[state=active]:text-white data-[state=active]:shadow-md"
                    >
                      <div className="flex items-center gap-x-2">
                        Newly Launched
                        {newly_launched_count ? (
                          <Badge
                            variant={"secondary"}
                            className="flex items-center justify-center rounded-full text-xs"
                          >
                            {newly_launched_count}
                          </Badge>
                        ) : null}
                      </div>
                    </TabsTrigger>
                  </TabsList>
                </div>
                <ScrollBar orientation="horizontal" className="hidden"/>
              </ScrollArea>
              <TabsContent value="all-projects">
                <div className="my-5 grid gap-4">
                  {projectsData?.data?.length > 0 ? (
                    isProjectsLoading ? (
                      <Skeleton />
                    ) : (
                      <>
                        {projectsData?.data?.map((item: any, index: number) => (
                          <ProjectFullWidthCard
                            key={index}
                            projectData={item}
                          />
                        ))}
                      </>
                    )
                  ) : (
                    <NoProjectsFound />
                  )}
                </div>
              </TabsContent>
              <TabsContent value="ready-to-move">
                <div className="my-5 grid gap-4">
                  {ready_to_move_data?.length > 0 ? (
                    isProjectsLoading ? (
                      <Skelet />
                    ) : (
                      <>
                        {ready_to_move_data?.map((item: any, index: number) => (
                          <ProjectFullWidthCard
                            projectData={item}
                            key={index}
                          />
                        ))}
                      </>
                    )
                  ) : (
                    <NoProjectsFound />
                  )}
                </div>
              </TabsContent>
              <TabsContent value="under-construction">
                <div className="my-5 grid gap-4">
                  {under_construction_data?.length > 0 ? (
                    isProjectsLoading ? (
                      <Skelet />
                    ) : (
                      <>
                        {under_construction_data?.map(
                          (item: any, index: number) => (
                            <ProjectFullWidthCard
                              projectData={item}
                              key={index}
                            />
                          )
                        )}
                      </>
                    )
                  ) : (
                    <NoProjectsFound />
                  )}
                </div>
              </TabsContent>
              <TabsContent value="newly-launched">
                <div className="my-5 grid gap-4">
                  {newly_launched_data?.length > 0 ? (
                    isProjectsLoading ? (
                      <Skelet />
                    ) : (
                      <>
                        {newly_launched_data?.map(
                          (item: any, index: number) => (
                            <ProjectFullWidthCard
                              projectData={item}
                              key={index}
                            />
                          )
                        )}
                      </>
                    )
                  ) : (
                    <NoProjectsFound />
                  )}
                </div>
              </TabsContent>
            </Tabs>
          </Section>
        </>
      )}
    </>
  );
};

export default DeveloperProfile;
