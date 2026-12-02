"use client";
import React from "react";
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
import BrokerForm from "./BrokerForm";
import Link from "next/link";
import TruncateText from "@/components/elements/TruncateText";
import { useAppSelector } from "@/lib/hooks";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";
import { ListingCard2 } from "@/components/elements/ListingCard2";

interface BrokerProfileProps {
  params?: any;
  searchParams?: any;
}

// "/assets/image/empty.gif";
const BrokerProfile = ({ params, searchParams }: BrokerProfileProps) => {
  const { userInfo } = useAppSelector((state) => state.auth);

  const [activeTab, setActiveTab] = React.useState("available-sale");
  let _params=decodeURIComponent(params?.slug?.[0])

  console.log("params", _params);

  const { data: firm, isLoading: isFirmLoading } = useGetBrokerByNameQuery(
    {
      searchParams: _params,
    },
    {
      refetchOnMountOrArgChange: true,
      skip: !params?.slug?.[0],
    }
  );

  const brokerFirm = isFirmLoading ? null : firm?.data[0];
  const firmId = brokerFirm?._id;

  const pageSize = searchParams?.pageSize || 9;
  const pageNo = searchParams.page || 1;

  const listingParams = new URLSearchParams();
  if (brokerFirm && brokerFirm !== undefined) {
    listingParams.set("firm_id", brokerFirm?._id);
  }

  const { data: listings, isLoading: isListingsLoading } =
    useGetListingWithParamsQuery(
      {
        args: listingParams.toString(),
        body: {
          pageSize: pageSize,
          page: pageNo,
          property_purpose: activeTab === "available-rental" ? "rent" : "sale",
        },
      },
      {
        refetchOnMountOrArgChange: true,
        skip: !brokerFirm?._id,
      }
    );
  const rentCount = listings?.result_rent;
  const saleCount = listings?.result_sale;

  const firmListings = isListingsLoading ? undefined : listings?.data;
  // console.log(firmListings)

  const { data: subRegionCount, isLoading: isSubRegionCountLoading } =
    useGetSubRegionCountsQuery({
      id: firmId,
      body: {
        type: "firm_id",
        sub_region: brokerFirm?.general_information?.allSubRegions?.map(
          (item: any) => item.label
        ),
      },
    });

  const subRegions = brokerFirm?.general_information?.allSubRegions?.map(
    (item: any) => {
      const listingCount = subRegionCount?.data?.find(
        (listing: any) => listing._id === item.label
      );

      return {
        ...item,
        count: listingCount?.listing_count,
      };
    }
  );

  const { data: localityCount, isLoading: isLocalityCountLoading } =
    useGetLocalityCountsQuery({
      id: firmId,
      body: {
        type: "firm_id",
        localities: brokerFirm?.general_information?.allLocalities?.map(
          (item: any) => item.label
        ),
      },
    });

  const localities = brokerFirm?.general_information?.allLocalities?.map(
    (item: any) => {
      const listingCount = localityCount?.data?.find(
        (listing: any) => listing._id === item.label
      );

      return {
        ...item,
        count: listingCount?.listing_count,
      };
    }
  );

  const { data: projectCount, isLoading: isProjectCountLoading } =
    useGetProjectCountsQuery({
      id: firmId,
      body: {
        type: "firm_id",
        projects: brokerFirm?.general_information?.allProjects?.map(
          (item: any) => item.label
        ),
      },
    });

  const projects = brokerFirm?.general_information?.allProjects?.map(
    (item: any) => {
      const listingCount = projectCount?.data?.find(
        (listing: any) => listing._id === item.label
      );

      return {
        ...item,
        count: listingCount?.listing_count,
      };
    }
  );

  const filterSaleData = {
    total: saleCount || 0,
    pageSize,
    pageNo,
    searchParams: searchParams,
  };

  const filterRentData = {
    total: rentCount || 0,
    pageSize,
    pageNo,
    searchParams: searchParams,
  };

  const Breadcrumbs = [
    { text: "Find-realtor", href: "/find-broker" },
    {
      text: brokerFirm?.general_information?.firm_name,
      href: "",
    },
  ];

  return (
    <>
      {isFirmLoading ? (
        <Section className="flex h-screen w-screen items-center justify-center">
          <span className="flex items-center justify-center">
            <Icon name="LuLoaderCircle" className="h-10 w-10 animate-spin" />
          </span>
        </Section>
      ) : (
        <>
          <Section className="py-5">
            <Breadcrumb items={Breadcrumbs} />
          </Section>
          <Section className="pb-10">
            <div className="grid justify-between gap-4 lg:flex">
              <div className="w-auto lg:w-3/4">
                <div className="grid grid-cols-1">
                  <div>
                    <h3 className="flex truncate font-semibold">
                      {brokerFirm?.general_information?.firm_name}
                    </h3>
                    <p className="mt-2 text-sm font-medium text-muted-foreground">
                      {brokerFirm?.general_information?.firm_type?.name}
                    </p>
                  </div>
                  <Separator className="" />
                  <div className="py-5 lg:hidden">
                    <Card className="p-0">
                      <CardHeader className="h-full p-1">
                        <div className="relative flex h-full min-h-[160px] w-auto items-center justify-center overflow-hidden">
                          <Image
                            src={`${brokerFirm?.general_information?.logo ? `https://api.rezide.in/v1/admin/file/upload/${brokerFirm?.general_information?.logo}` : "/assets/image/empty.gif"}`}
                            alt={`${brokerFirm?.general_information?.firm_name}`}
                            sizes="100vw"
                            fill
                            priority
                            className="object-contain"
                          />
                        </div>
                      </CardHeader>
                    </Card>
                    {/* <Card className="bg-[#FAFAFA] p-0">
                      <CardHeader className="p-0">
                        <Image
                          src={"/assets/image/empty.gif"}
                          alt=""
                          width={331}
                          height={200}
                          priority
                          className="h-[200px] w-full object-contain"
                        />
                      </CardHeader>
                    </Card> */}
                    <Separator className="mt-5" />
                    <div className="flex justify-around p-3">
                      {brokerFirm?.general_information?.linkedln && (
                        <Button size={"icon"} asChild>
                          <Link
                            href={brokerFirm?.general_information?.linkedln}
                            target="_blank"
                          >
                            <Icon name="LuLinkedin" className="stroke-[#fff]" />
                          </Link>
                        </Button>
                      )}
                      {brokerFirm?.general_information?.facebook && (
                        <Button size={"icon"} asChild>
                          <Link
                            href={brokerFirm?.general_information?.facebook}
                            target="_blank"
                          >
                            <Icon name="LuFacebook" className="stroke-[#fff]" />
                          </Link>
                        </Button>
                      )}
                      {brokerFirm?.general_information?.instagram && (
                        <Button size={"icon"} asChild>
                          <Link
                            href={brokerFirm?.general_information?.instagram}
                            target="_blank"
                          >
                            <Icon
                              name="LuInstagram"
                              className="stroke-[#fff]"
                            />
                          </Link>
                        </Button>
                      )}
                      {brokerFirm?.general_information?.youtube && (
                        <Button size={"icon"} asChild>
                          <Link
                            href={brokerFirm?.general_information?.youtube}
                            target="_blank"
                          >
                            <Icon name="LuYoutube" className="stroke-[#fff]" />
                          </Link>
                        </Button>
                      )}
                    </div>
                  </div>
                  <div className="mt-5">
                    <h3 className="truncate font-semibold">About the firm</h3>
                    <p className="mt-2 whitespace-pre-wrap text-sm font-medium text-muted-foreground">
                      {brokerFirm?.general_information?.about_us}
                    </p>
                  </div>
                  <div className="mt-5 grid grid-cols-1 lg:grid-cols-3">
                    <div>
                      <h3 className="truncate font-semibold">
                        Operating since
                      </h3>
                      <p className="mt-2 text-sm font-medium text-muted-foreground ">
                        {brokerFirm?.general_information?.operating_since
                          ?.value || "N/A"}
                      </p>
                    </div>
                    <div>
                      <h3 className="truncate font-semibold">Team Size</h3>
                      <p className="mt-2 text-sm font-medium text-muted-foreground">
                        {brokerFirm?.managers?.length +
                          brokerFirm?.agents?.length || 0}
                      </p>
                    </div>
                    <div className="hidden lg:block">
                      <h3 className="truncate font-semibold">Address</h3>
                      <AddressModal
                        className=""
                        // titleName="View"
                        // subTitle="View all addresses of the broker firm here"
                        description={brokerFirm?.addresses || []}
                        linkName="View"
                      />
                    </div>
                  </div>
                  <div className="mt-5">
                    <h3 className="truncate font-semibold">
                      Area of Specialization
                    </h3>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {brokerFirm?.general_information?.specialization?.map(
                        (item: any, index: number) => (
                          <Badge
                            key={item?._id}
                            className="rounded-full px-4 py-2"
                            variant="outline"
                          >
                            {item?.label}
                          </Badge>
                        )
                      )}
                    </div>
                  </div>
                  {subRegions?.length > 0 && (
                    <div className="mt-5">
                      <h3 className="truncate font-semibold">Sub Regions</h3>
                      <div className="mt-2 flex flex-wrap gap-2">
                        {isSubRegionCountLoading
                          ? subRegions?.map((item: any, index: number) => (
                              <React.Fragment key={index}>
                                <Skeleton className="flex items-center gap-x-2 rounded-full border px-4 py-2 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2">
                                  <span className="invisible opacity-0">
                                    {item?.label}
                                  </span>
                                </Skeleton>
                              </React.Fragment>
                            ))
                          : subRegions?.map((item: any, index: number) => (
                              <Badge
                                key={item?.value}
                                className="flex items-center gap-x-2 rounded-full px-4 py-2"
                                variant="outline"
                              >
                                {item?.label}
                                {item?.count > 0 && (
                                  <Badge className="flex items-center justify-center rounded-full text-xs">
                                    {item?.count}
                                  </Badge>
                                )}
                              </Badge>
                            ))}
                      </div>
                    </div>
                  )}
                  {localities?.length > 0 && (
                    <div className="mt-5">
                      <h3 className="truncate font-semibold">Localities</h3>
                      <div className="mt-2 flex flex-wrap gap-2">
                        {isLocalityCountLoading
                          ? localities?.map((item: any, index: number) => (
                              <React.Fragment key={index}>
                                <Skeleton className="flex items-center gap-x-2 rounded-full border px-4 py-2 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2">
                                  <span className="invisible opacity-0">
                                    {item?.label}
                                  </span>
                                </Skeleton>
                              </React.Fragment>
                            ))
                          : localities?.map((item: any, index: number) => (
                              <Badge
                                key={item?.value}
                                className="flex items-center gap-x-2 rounded-full px-4 py-2"
                                variant="outline"
                              >
                                {item?.label}
                                {item?.count > 0 && (
                                  <Badge className="flex items-center justify-center rounded-full text-xs">
                                    {item?.count}
                                  </Badge>
                                )}
                              </Badge>
                            ))}
                      </div>
                    </div>
                  )}
                  {projects?.length > 0 && (
                    <div className="mt-5">
                      <h3 className="truncate font-semibold">Projects</h3>
                      <div className="mt-2 flex flex-wrap gap-2">
                        {isProjectCountLoading
                          ? projects?.map((item: any, index: number) => (
                              <React.Fragment key={index}>
                                <Skeleton className="flex items-center gap-x-2 rounded-full border px-4 py-2 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2">
                                  <span className="invisible opacity-0">
                                    {item?.label}
                                  </span>
                                </Skeleton>
                              </React.Fragment>
                            ))
                          : projects?.map((item: any, index: number) => (
                              <Badge
                                key={item?.value}
                                className="flex items-center gap-x-2 rounded-full px-4 py-2"
                                variant="outline"
                              >
                                {item?.label}
                                {item?.count > 0 && (
                                  <Badge className="flex items-center justify-center rounded-full text-xs">
                                    {item?.count}
                                  </Badge>
                                )}
                              </Badge>
                            ))}
                      </div>
                    </div>
                  )}
                  <div className="lg:hidden">
                    <div className="mt-5">
                      <div className="flex flex-wrap items-stretch gap-3">
                        {brokerFirm?.addresses &&
                          brokerFirm?.addresses.length > 0 &&
                          brokerFirm?.addresses.map(
                            (item: any, index: number) => (
                              <Card
                                key={index}
                                className="grid border-none p-0 shadow-none"
                              >
                                <CardHeader className="p-0">
                                  <CardTitle className="flex items-center capitalize">
                                    <Icon
                                      name="LuMapPin"
                                      className="mr-1 h-4 w-4"
                                    />
                                    {item.address_type || index === 0
                                      ? "Registered Address"
                                      : "Office Address"}
                                  </CardTitle>
                                </CardHeader>
                                <CardContent className="py-0">
                                  <div className="mt-2 text-sm">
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
                                  </div>
                                </CardContent>
                              </Card>
                            )
                          )}
                      </div>
                      {/* <p className="mb-3 flex items-start text-sm font-medium text-muted-foreground">
                        <Icon name="LuMapPin" className="mr-1 h-6 w-6" />
                        Name
                      </p> */}
                    </div>
                  </div>
                </div>
              </div>
              <div className="hidden w-auto lg:grid lg:w-1/4">
                <div className="flex flex-col">
                  <Card
                    className={cn(
                      "p-0 shadow-none",
                      brokerFirm?.general_information?.logo && "border-0 ring-0"
                    )}
                  >
                    <CardHeader className="h-full p-1">
                      <div className="relative flex h-full min-h-[280px] w-[320px] items-center justify-center overflow-hidden">
                        <Image
                          src={`${brokerFirm?.general_information?.logo ? `https://api.rezide.in/v1/admin/file/upload/${brokerFirm?.general_information?.logo}` : "/assets/image/empty.gif"}`}
                          alt={`${brokerFirm?.general_information?.firm_name}`}
                          sizes="100vw"
                          fill
                          priority
                          className="h-full w-full object-contain"
                        />
                      </div>
                    </CardHeader>
                  </Card>
                  <span className="flex justify-evenly p-3">
                    {brokerFirm?.general_information?.linkedln && (
                      <Button size={"icon"} asChild>
                        <Link
                          href={brokerFirm?.general_information?.linkedln}
                          target="_blank"
                        >
                          <Icon name="LuLinkedin" className="stroke-[#fff]" />
                        </Link>
                      </Button>
                    )}
                    {brokerFirm?.general_information?.facebook && (
                      <Button size={"icon"} asChild>
                        <Link
                          href={brokerFirm?.general_information?.facebook}
                          target="_blank"
                        >
                          <Icon name="LuFacebook" className="stroke-[#fff]" />
                        </Link>
                      </Button>
                    )}
                    {brokerFirm?.general_information?.instagram && (
                      <Button size={"icon"} asChild>
                        <Link
                          href={brokerFirm?.general_information?.instagram}
                          target="_blank"
                        >
                          <Icon name="LuInstagram" className="stroke-[#fff]" />
                        </Link>
                      </Button>
                    )}
                    {brokerFirm?.general_information?.youtube && (
                      <Button size={"icon"} asChild>
                        <Link
                          href={brokerFirm?.general_information?.youtube}
                          target="_blank"
                        >
                          <Icon name="LuYoutube" className="stroke-[#fff]" />
                        </Link>
                      </Button>
                    )}
                  </span>
                  <Card className="mt-6 bg-[#FAFAFA] p-0">
                    <BrokerForm
                      firstname={
                        userInfo?.data ? userInfo?.data?.firstname : ""
                      }
                      lastname={userInfo?.data ? userInfo?.data?.lastname : ""}
                      phone={userInfo?.data ? userInfo?.data?.phone : ""}
                      email={userInfo?.data ? userInfo?.data?.email : ""}
                      firmId={firmId}
                    />
                  </Card>
                </div>
              </div>
            </div>
          </Section>
          <Section className="pt-10">
            <SectionTitle
              title={`Firm Listings`}
              className="mb-5 flex justify-center text-center capitalize lg:hidden"
            />
            <Tabs
              defaultValue="available-sale"
              onValueChange={(tab) => setActiveTab(tab)}
            >
              <ScrollArea className="max-w-[23rem] lg:max-w-full">
                <div className="flex justify-between">
                  <SectionTitle
                    title={`Firm Listings`}
                    className="hidden capitalize lg:flex lg:text-xl"
                  />
                  <TabsList className="grid h-10 grid-cols-2 gap-1 rounded-full border bg-transparent px-1">
                    <TabsTrigger
                      value="available-sale"
                      className="text-sm hover:rounded-full hover:bg-[#eee] hover:text-[#000] hover:shadow-md data-[state=active]:rounded-full data-[state=active]:bg-black data-[state=active]:text-white data-[state=active]:shadow-md"
                    >
                      <div className="flex items-center gap-x-2">
                        Available Sale
                        {saleCount ? (
                          <Badge
                            variant={"secondary"}
                            className="flex items-center justify-center rounded-full text-xs"
                          >
                            {saleCount}
                          </Badge>
                        ) : null}
                      </div>
                    </TabsTrigger>
                    <TabsTrigger
                      value="available-rental"
                      className="text-sm hover:rounded-full hover:bg-[#eee] hover:text-[#000] hover:shadow-md data-[state=active]:rounded-full data-[state=active]:bg-black data-[state=active]:text-white data-[state=active]:shadow-md"
                    >
                      <div className="flex items-center gap-x-2">
                        Available Rental
                        {rentCount ? (
                          <Badge
                            variant={"secondary"}
                            className="flex items-center justify-center rounded-full text-xs"
                          >
                            {rentCount}
                          </Badge>
                        ) : null}
                      </div>
                    </TabsTrigger>
                  </TabsList>
                </div>
                <ScrollBar orientation="horizontal" />
              </ScrollArea>
              <TabsContent value="available-rental">
                {firmListings?.length > 0 ? (
                  isListingsLoading ? (
                    <Skelet />
                  ) : (
                    <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3">
                      {firmListings?.map((item: any, index: number) => (
                        <ListingCard
                          key={index}
                          listingId={item?._id}
                          isLoading={isListingsLoading}
                          show={true}
                        />
                      ))}
                    </div>
                  )
                ) : (
                  <div className="mt-5">
                    <div className="flex w-3/12 flex-col items-center justify-center rounded-xl border py-4 shadow">
                      <Image
                        src={"/assets/image/empty.gif"}
                        alt=""
                        width={250}
                        height={250}
                        className="object-contain"
                      />
                      <p className="text-center font-semibold text-[#242424]">
                        No listings found
                      </p>
                    </div>
                  </div>
                )}
                <div className="pt-10">
                  <Pagination data={filterRentData} />
                </div>
              </TabsContent>
              <TabsContent value="available-sale">
                {firmListings?.length > 0 ? (
                  isListingsLoading ? (
                    <Skelet />
                  ) : (
                    <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3">
                      {firmListings?.map((item: any, index: number) => (
                        <ListingCard
                          key={index}
                          listingId={item?._id}
                          isLoading={isListingsLoading}
                          show={true}
                        />
                      ))}
                    </div>
                  )
                ) : (
                  <div className="mt-5">
                    <div className="flex w-3/12 flex-col items-center justify-center rounded-xl border py-4 shadow">
                      <Image
                        src={"/assets/image/empty.gif"}
                        alt=""
                        width={250}
                        height={250}
                        className="object-contain"
                      />
                      <p className="text-center font-semibold text-[#242424]">
                        No listings found
                      </p>
                    </div>
                  </div>
                )}
                <div className="pt-10">
                  <Pagination data={filterSaleData} />
                </div>
              </TabsContent>
            </Tabs>
          </Section>
          {/* <Section className="pt-10">
        <SectionTitle
          title="Buildstone Transactions"
          className="mb-5 flex justify-center text-center lg:hidden"
        />
        <Tabs defaultValue="past-resale">
          <ScrollArea className="max-w-[23rem] lg:max-w-full">
            <div className="flex justify-between">
              <SectionTitle
                title="Buildstone Transactions"
                className="hidden lg:flex lg:text-xl"
              />
              <TabsList className="bg-transparent">
                <TabsTrigger
                  value="past-resale"
                  className="flex h-9 gap-2 border border-[#F3F0F0] bg-white px-[20px] py-[8px] font-semibold text-[#000000] data-[state=active]:bg-black data-[state=active]:text-white data-[state=active]:shadow-none lg:text-sm"
                >
                  <div className=" w-32 lg:w-auto">Past Resale</div>
                </TabsTrigger>
                <TabsTrigger
                  value="past-rental"
                  className="flex h-9 gap-2 border border-[#F3F0F0] bg-white px-[20px] py-[8px] font-semibold text-[#000000] data-[state=active]:bg-black data-[state=active]:text-white data-[state=active]:shadow-none lg:text-sm"
                >
                  <div className=" w-32 lg:w-auto">Past Rental</div>
                </TabsTrigger>
              </TabsList>
            </div>
            <ScrollBar orientation="horizontal" />
          </ScrollArea>
          <TabsContent value="past-resale">
            <ScrollArea className="max-w-[23rem] lg:max-w-full">
              <Table className="mt-5 border">
                <TableHeader>
                  <TableRow className="border">
                    <TableHead className="border bg-[#FAFAF9] p-4 text-center">
                      <div className=" w-40 lg:w-auto">Date</div>
                    </TableHead>
                    <TableHead className="border bg-[#FAFAF9] p-4 text-center">
                      <div className=" w-40 lg:w-auto">Project Name</div>
                    </TableHead>
                    <TableHead className="border bg-[#FAFAF9] p-4 text-center">
                      <div className=" w-40 lg:w-auto">Tower</div>
                    </TableHead>
                    <TableHead className="border bg-[#FAFAF9] p-4 text-center">
                      <div className=" w-40 lg:w-auto">Unit</div>
                    </TableHead>
                    <TableHead className="border bg-[#FAFAF9] p-4 text-center">
                      <div className=" w-40 lg:w-auto">Representing</div>
                    </TableHead>
                    <TableHead className="border bg-[#FAFAF9] p-4 text-center">
                      <div className=" w-40 lg:w-auto">Sale Consideration</div>
                    </TableHead>
                    <TableHead className="border bg-[#FAFAF9] p-4 text-center">
                      <div className=" w-40 lg:w-auto">Sqft.</div>
                    </TableHead>
                    <TableHead className="border bg-[#FAFAF9] p-4 text-center">
                      <div className=" w-40 lg:w-auto">Rate/sqft</div>
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow>
                    <TableCell className="border p-4">
                      <p className="text-center text-sm text-[#242424]">
                        12 Jan, 2023
                      </p>
                    </TableCell>
                    <TableCell className="border p-4">
                      <p className="text-center text-sm text-[#242424]">
                        Oberoi Splendor
                      </p>
                    </TableCell>
                    <TableCell className="border p-4">
                      <p className="text-right text-sm text-[#242424]">A</p>
                    </TableCell>
                    <TableCell className="border p-4">
                      <p className="text-center text-sm text-[#242424]">404</p>
                    </TableCell>
                    <TableCell className="border p-4">
                      <p className="text-center text-sm text-[#242424]">
                        Buyer
                      </p>
                    </TableCell>
                    <TableCell className="border p-4">
                      <p className="text-center text-sm text-[#242424]">
                        ₹ 1.2 Cr
                      </p>
                    </TableCell>
                    <TableCell className="border p-4">
                      <p className="text-center text-sm text-[#242424]">1797</p>
                    </TableCell>
                    <TableCell className="border p-4 text-center">
                      <p className="text-center text-sm text-[#242424]">
                        ₹ 3000
                      </p>
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="border p-4">
                      <p className="text-center text-sm text-[#242424]">
                        12 Jan, 2023
                      </p>
                    </TableCell>
                    <TableCell className="border p-4">
                      <p className="text-center text-sm text-[#242424]">
                        Oberoi Splendor
                      </p>
                    </TableCell>
                    <TableCell className="border p-4">
                      <p className="text-right text-sm text-[#242424]">A</p>
                    </TableCell>
                    <TableCell className="border p-4">
                      <p className="text-center text-sm text-[#242424]">404</p>
                    </TableCell>
                    <TableCell className="border p-4">
                      <p className="text-center text-sm text-[#242424]">
                        Buyer
                      </p>
                    </TableCell>
                    <TableCell className="border p-4">
                      <p className="text-center text-sm text-[#242424]">
                        ₹ 1.2 Cr
                      </p>
                    </TableCell>
                    <TableCell className="border p-4">
                      <p className="text-center text-sm text-[#242424]">1797</p>
                    </TableCell>
                    <TableCell className="border p-4 text-center">
                      <p className="text-center text-sm text-[#242424]">
                        ₹ 3000
                      </p>
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="border p-4">
                      <p className="text-center text-sm text-[#242424]">
                        12 Jan, 2023
                      </p>
                    </TableCell>
                    <TableCell className="border p-4">
                      <p className="text-center text-sm text-[#242424]">
                        Oberoi Splendor
                      </p>
                    </TableCell>
                    <TableCell className="border p-4">
                      <p className="text-right text-sm text-[#242424]">A</p>
                    </TableCell>
                    <TableCell className="border p-4">
                      <p className="text-center text-sm text-[#242424]">404</p>
                    </TableCell>
                    <TableCell className="border p-4">
                      <p className="text-center text-sm text-[#242424]">
                        Buyer
                      </p>
                    </TableCell>
                    <TableCell className="border p-4">
                      <p className="text-center text-sm text-[#242424]">
                        ₹ 1.2 Cr
                      </p>
                    </TableCell>
                    <TableCell className="border p-4">
                      <p className="text-center text-sm text-[#242424]">1797</p>
                    </TableCell>
                    <TableCell className="border p-4 text-center">
                      <p className="text-center text-sm text-[#242424]">
                        ₹ 3000
                      </p>
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="border p-4">
                      <p className="text-center text-sm text-[#242424]">
                        12 Jan, 2023
                      </p>
                    </TableCell>
                    <TableCell className="border p-4">
                      <p className="text-center text-sm text-[#242424]">
                        Oberoi Splendor
                      </p>
                    </TableCell>
                    <TableCell className="border p-4">
                      <p className="text-right text-sm text-[#242424]">A</p>
                    </TableCell>
                    <TableCell className="border p-4">
                      <p className="text-center text-sm text-[#242424]">404</p>
                    </TableCell>
                    <TableCell className="border p-4">
                      <p className="text-center text-sm text-[#242424]">
                        Buyer
                      </p>
                    </TableCell>
                    <TableCell className="border p-4">
                      <p className="text-center text-sm text-[#242424]">
                        ₹ 1.2 Cr
                      </p>
                    </TableCell>
                    <TableCell className="border p-4">
                      <p className="text-center text-sm text-[#242424]">1797</p>
                    </TableCell>
                    <TableCell className="border p-4 text-center">
                      <p className="text-center text-sm text-[#242424]">
                        ₹ 3000
                      </p>
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="border p-4">
                      <p className="text-center text-sm text-[#242424]">
                        12 Jan, 2023
                      </p>
                    </TableCell>
                    <TableCell className="border p-4">
                      <p className="text-center text-sm text-[#242424]">
                        Oberoi Splendor
                      </p>
                    </TableCell>
                    <TableCell className="border p-4">
                      <p className="text-right text-sm text-[#242424]">A</p>
                    </TableCell>
                    <TableCell className="border p-4">
                      <p className="text-center text-sm text-[#242424]">404</p>
                    </TableCell>
                    <TableCell className="border p-4">
                      <p className="text-center text-sm text-[#242424]">
                        Buyer
                      </p>
                    </TableCell>
                    <TableCell className="border p-4">
                      <p className="text-center text-sm text-[#242424]">
                        ₹ 1.2 Cr
                      </p>
                    </TableCell>
                    <TableCell className="border p-4">
                      <p className="text-center text-sm text-[#242424]">1797</p>
                    </TableCell>
                    <TableCell className="border p-4 text-center">
                      <p className="text-center text-sm text-[#242424]">
                        ₹ 3000
                      </p>
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="border p-4">
                      <p className="text-center text-sm text-[#242424]">
                        12 Jan, 2023
                      </p>
                    </TableCell>
                    <TableCell className="border p-4">
                      <p className="text-center text-sm text-[#242424]">
                        Oberoi Splendor
                      </p>
                    </TableCell>
                    <TableCell className="border p-4">
                      <p className="text-right text-sm text-[#242424]">A</p>
                    </TableCell>
                    <TableCell className="border p-4">
                      <p className="text-center text-sm text-[#242424]">404</p>
                    </TableCell>
                    <TableCell className="border p-4">
                      <p className="text-center text-sm text-[#242424]">
                        Buyer
                      </p>
                    </TableCell>
                    <TableCell className="border p-4">
                      <p className="text-center text-sm text-[#242424]">
                        ₹ 1.2 Cr
                      </p>
                    </TableCell>
                    <TableCell className="border p-4">
                      <p className="text-center text-sm text-[#242424]">1797</p>
                    </TableCell>
                    <TableCell className="border p-4 text-center">
                      <p className="text-center text-sm text-[#242424]">
                        ₹ 3000
                      </p>
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="border p-4">
                      <p className="text-center text-sm text-[#242424]">
                        12 Jan, 2023
                      </p>
                    </TableCell>
                    <TableCell className="border p-4">
                      <p className="text-center text-sm text-[#242424]">
                        Oberoi Splendor
                      </p>
                    </TableCell>
                    <TableCell className="border p-4">
                      <p className="text-right text-sm text-[#242424]">A</p>
                    </TableCell>
                    <TableCell className="border p-4">
                      <p className="text-center text-sm text-[#242424]">404</p>
                    </TableCell>
                    <TableCell className="border p-4">
                      <p className="text-center text-sm text-[#242424]">
                        Buyer
                      </p>
                    </TableCell>
                    <TableCell className="border p-4">
                      <p className="text-center text-sm text-[#242424]">
                        ₹ 1.2 Cr
                      </p>
                    </TableCell>
                    <TableCell className="border p-4">
                      <p className="text-center text-sm text-[#242424]">1797</p>
                    </TableCell>
                    <TableCell className="border p-4 text-center">
                      <p className="text-center text-sm text-[#242424]">
                        ₹ 3000
                      </p>
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="border p-4">
                      <p className="text-center text-sm text-[#242424]">
                        12 Jan, 2023
                      </p>
                    </TableCell>
                    <TableCell className="border p-4">
                      <p className="text-center text-sm text-[#242424]">
                        Oberoi Splendor
                      </p>
                    </TableCell>
                    <TableCell className="border p-4">
                      <p className="text-right text-sm text-[#242424]">A</p>
                    </TableCell>
                    <TableCell className="border p-4">
                      <p className="text-center text-sm text-[#242424]">404</p>
                    </TableCell>
                    <TableCell className="border p-4">
                      <p className="text-center text-sm text-[#242424]">
                        Buyer
                      </p>
                    </TableCell>
                    <TableCell className="border p-4">
                      <p className="text-center text-sm text-[#242424]">
                        ₹ 1.2 Cr
                      </p>
                    </TableCell>
                    <TableCell className="border p-4">
                      <p className="text-center text-sm text-[#242424]">1797</p>
                    </TableCell>
                    <TableCell className="border p-4 text-center">
                      <p className="text-center text-sm text-[#242424]">
                        ₹ 3000
                      </p>
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="border p-4">
                      <p className="text-center text-sm text-[#242424]">
                        12 Jan, 2023
                      </p>
                    </TableCell>
                    <TableCell className="border p-4">
                      <p className="text-center text-sm text-[#242424]">
                        Oberoi Splendor
                      </p>
                    </TableCell>
                    <TableCell className="border p-4">
                      <p className="text-right text-sm text-[#242424]">A</p>
                    </TableCell>
                    <TableCell className="border p-4">
                      <p className="text-center text-sm text-[#242424]">404</p>
                    </TableCell>
                    <TableCell className="border p-4">
                      <p className="text-center text-sm text-[#242424]">
                        Buyer
                      </p>
                    </TableCell>
                    <TableCell className="border p-4">
                      <p className="text-center text-sm text-[#242424]">
                        ₹ 1.2 Cr
                      </p>
                    </TableCell>
                    <TableCell className="border p-4">
                      <p className="text-center text-sm text-[#242424]">1797</p>
                    </TableCell>
                    <TableCell className="border p-4 text-center">
                      <p className="text-center text-sm text-[#242424]">
                        ₹ 3000
                      </p>
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="border p-4">
                      <p className="text-center text-sm text-[#242424]">
                        12 Jan, 2023
                      </p>
                    </TableCell>
                    <TableCell className="border p-4">
                      <p className="text-center text-sm text-[#242424]">
                        Oberoi Splendor
                      </p>
                    </TableCell>
                    <TableCell className="border p-4">
                      <p className="text-right text-sm text-[#242424]">A</p>
                    </TableCell>
                    <TableCell className="border p-4">
                      <p className="text-center text-sm text-[#242424]">404</p>
                    </TableCell>
                    <TableCell className="border p-4">
                      <p className="text-center text-sm text-[#242424]">
                        Buyer
                      </p>
                    </TableCell>
                    <TableCell className="border p-4">
                      <p className="text-center text-sm text-[#242424]">
                        ₹ 1.2 Cr
                      </p>
                    </TableCell>
                    <TableCell className="border p-4">
                      <p className="text-center text-sm text-[#242424]">1797</p>
                    </TableCell>
                    <TableCell className="border p-4 text-center">
                      <p className="text-center text-sm text-[#242424]">
                        ₹ 3000
                      </p>
                    </TableCell>
                  </TableRow>
                </TableBody>
              </Table>
              <ScrollBar orientation="horizontal" />
            </ScrollArea>
          </TabsContent>
          <TabsContent value="past-rental">
            <ScrollArea className="max-w-[23rem] lg:max-w-full">
              <Table className="mt-5 border">
                <TableHeader>
                  <TableRow className="border">
                    <TableHead className="border bg-[#FAFAF9] p-4 text-center">
                      <div className=" w-40 lg:w-auto">Date</div>
                    </TableHead>
                    <TableHead className="border bg-[#FAFAF9] p-4 text-center">
                      <div className=" w-40 lg:w-auto">Project Name</div>
                    </TableHead>
                    <TableHead className="border bg-[#FAFAF9] p-4 text-center">
                      <div className=" w-40 lg:w-auto">Tower</div>
                    </TableHead>
                    <TableHead className="border bg-[#FAFAF9] p-4 text-center">
                      <div className=" w-40 lg:w-auto">Unit</div>
                    </TableHead>
                    <TableHead className="border bg-[#FAFAF9] p-4 text-center">
                      <div className=" w-40 lg:w-auto">Representing</div>
                    </TableHead>
                    <TableHead className="border bg-[#FAFAF9] p-4 text-center">
                      <div className=" w-40 lg:w-auto">Rent</div>
                    </TableHead>
                    <TableHead className="border bg-[#FAFAF9] p-4 text-center">
                      <div className=" w-40 lg:w-auto">Sqft.</div>
                    </TableHead>
                    <TableHead className="border bg-[#FAFAF9] p-4 text-center">
                      <div className=" w-40 lg:w-auto">Rate/sqft</div>
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow>
                    <TableCell className="border p-4">
                      <p className="text-center text-sm text-[#242424]">
                        12 Jan, 2023
                      </p>
                    </TableCell>
                    <TableCell className="border p-4">
                      <p className="text-center text-sm text-[#242424]">
                        Oberoi Splendor
                      </p>
                    </TableCell>
                    <TableCell className="border p-4">
                      <p className="text-right text-sm text-[#242424]">A</p>
                    </TableCell>
                    <TableCell className="border p-4">
                      <p className="text-center text-sm text-[#242424]">404</p>
                    </TableCell>
                    <TableCell className="border p-4">
                      <p className="text-center text-sm text-[#242424]">
                        Buyer
                      </p>
                    </TableCell>
                    <TableCell className="border p-4">
                      <p className="text-center text-sm text-[#242424]">
                        ₹ 50,000 / Month
                      </p>
                    </TableCell>
                    <TableCell className="border p-4">
                      <p className="text-center text-sm text-[#242424]">1797</p>
                    </TableCell>
                    <TableCell className="border p-4 text-center">
                      <p className="text-center text-sm text-[#242424]">
                        ₹ 3000
                      </p>
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="border p-4">
                      <p className="text-center text-sm text-[#242424]">
                        12 Jan, 2023
                      </p>
                    </TableCell>
                    <TableCell className="border p-4">
                      <p className="text-center text-sm text-[#242424]">
                        Oberoi Splendor
                      </p>
                    </TableCell>
                    <TableCell className="border p-4">
                      <p className="text-right text-sm text-[#242424]">A</p>
                    </TableCell>
                    <TableCell className="border p-4">
                      <p className="text-center text-sm text-[#242424]">404</p>
                    </TableCell>
                    <TableCell className="border p-4">
                      <p className="text-center text-sm text-[#242424]">
                        Buyer
                      </p>
                    </TableCell>
                    <TableCell className="border p-4">
                      <p className="text-center text-sm text-[#242424]">
                        ₹ 50,000 / Month
                      </p>
                    </TableCell>
                    <TableCell className="border p-4">
                      <p className="text-center text-sm text-[#242424]">1797</p>
                    </TableCell>
                    <TableCell className="border p-4 text-center">
                      <p className="text-center text-sm text-[#242424]">
                        ₹ 3000
                      </p>
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="border p-4">
                      <p className="text-center text-sm text-[#242424]">
                        12 Jan, 2023
                      </p>
                    </TableCell>
                    <TableCell className="border p-4">
                      <p className="text-center text-sm text-[#242424]">
                        Oberoi Splendor
                      </p>
                    </TableCell>
                    <TableCell className="border p-4">
                      <p className="text-right text-sm text-[#242424]">A</p>
                    </TableCell>
                    <TableCell className="border p-4">
                      <p className="text-center text-sm text-[#242424]">404</p>
                    </TableCell>
                    <TableCell className="border p-4">
                      <p className="text-center text-sm text-[#242424]">
                        Buyer
                      </p>
                    </TableCell>
                    <TableCell className="border p-4">
                      <p className="text-center text-sm text-[#242424]">
                        ₹ 50,000 / Month
                      </p>
                    </TableCell>
                    <TableCell className="border p-4">
                      <p className="text-center text-sm text-[#242424]">1797</p>
                    </TableCell>
                    <TableCell className="border p-4 text-center">
                      <p className="text-center text-sm text-[#242424]">
                        ₹ 3000
                      </p>
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="border p-4">
                      <p className="text-center text-sm text-[#242424]">
                        12 Jan, 2023
                      </p>
                    </TableCell>
                    <TableCell className="border p-4">
                      <p className="text-center text-sm text-[#242424]">
                        Oberoi Splendor
                      </p>
                    </TableCell>
                    <TableCell className="border p-4">
                      <p className="text-right text-sm text-[#242424]">A</p>
                    </TableCell>
                    <TableCell className="border p-4">
                      <p className="text-center text-sm text-[#242424]">404</p>
                    </TableCell>
                    <TableCell className="border p-4">
                      <p className="text-center text-sm text-[#242424]">
                        Buyer
                      </p>
                    </TableCell>
                    <TableCell className="border p-4">
                      <p className="text-center text-sm text-[#242424]">
                        ₹ 50,000 / Month
                      </p>
                    </TableCell>
                    <TableCell className="border p-4">
                      <p className="text-center text-sm text-[#242424]">1797</p>
                    </TableCell>
                    <TableCell className="border p-4 text-center">
                      <p className="text-center text-sm text-[#242424]">
                        ₹ 3000
                      </p>
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="border p-4">
                      <p className="text-center text-sm text-[#242424]">
                        12 Jan, 2023
                      </p>
                    </TableCell>
                    <TableCell className="border p-4">
                      <p className="text-center text-sm text-[#242424]">
                        Oberoi Splendor
                      </p>
                    </TableCell>
                    <TableCell className="border p-4">
                      <p className="text-right text-sm text-[#242424]">A</p>
                    </TableCell>
                    <TableCell className="border p-4">
                      <p className="text-center text-sm text-[#242424]">404</p>
                    </TableCell>
                    <TableCell className="border p-4">
                      <p className="text-center text-sm text-[#242424]">
                        Buyer
                      </p>
                    </TableCell>
                    <TableCell className="border p-4">
                      <p className="text-center text-sm text-[#242424]">
                        ₹ 50,000 / Month
                      </p>
                    </TableCell>
                    <TableCell className="border p-4">
                      <p className="text-center text-sm text-[#242424]">1797</p>
                    </TableCell>
                    <TableCell className="border p-4 text-center">
                      <p className="text-center text-sm text-[#242424]">
                        ₹ 3000
                      </p>
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="border p-4">
                      <p className="text-center text-sm text-[#242424]">
                        12 Jan, 2023
                      </p>
                    </TableCell>
                    <TableCell className="border p-4">
                      <p className="text-center text-sm text-[#242424]">
                        Oberoi Splendor
                      </p>
                    </TableCell>
                    <TableCell className="border p-4">
                      <p className="text-right text-sm text-[#242424]">A</p>
                    </TableCell>
                    <TableCell className="border p-4">
                      <p className="text-center text-sm text-[#242424]">404</p>
                    </TableCell>
                    <TableCell className="border p-4">
                      <p className="text-center text-sm text-[#242424]">
                        Buyer
                      </p>
                    </TableCell>
                    <TableCell className="border p-4">
                      <p className="text-center text-sm text-[#242424]">
                        ₹ 50,000 / Month
                      </p>
                    </TableCell>
                    <TableCell className="border p-4">
                      <p className="text-center text-sm text-[#242424]">1797</p>
                    </TableCell>
                    <TableCell className="border p-4 text-center">
                      <p className="text-center text-sm text-[#242424]">
                        ₹ 3000
                      </p>
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="border p-4">
                      <p className="text-center text-sm text-[#242424]">
                        12 Jan, 2023
                      </p>
                    </TableCell>
                    <TableCell className="border p-4">
                      <p className="text-center text-sm text-[#242424]">
                        Oberoi Splendor
                      </p>
                    </TableCell>
                    <TableCell className="border p-4">
                      <p className="text-right text-sm text-[#242424]">A</p>
                    </TableCell>
                    <TableCell className="border p-4">
                      <p className="text-center text-sm text-[#242424]">404</p>
                    </TableCell>
                    <TableCell className="border p-4">
                      <p className="text-center text-sm text-[#242424]">
                        Buyer
                      </p>
                    </TableCell>
                    <TableCell className="border p-4">
                      <p className="text-center text-sm text-[#242424]">
                        ₹ 50,000 / Month
                      </p>
                    </TableCell>
                    <TableCell className="border p-4">
                      <p className="text-center text-sm text-[#242424]">1797</p>
                    </TableCell>
                    <TableCell className="border p-4 text-center">
                      <p className="text-center text-sm text-[#242424]">
                        ₹ 3000
                      </p>
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="border p-4">
                      <p className="text-center text-sm text-[#242424]">
                        12 Jan, 2023
                      </p>
                    </TableCell>
                    <TableCell className="border p-4">
                      <p className="text-center text-sm text-[#242424]">
                        Oberoi Splendor
                      </p>
                    </TableCell>
                    <TableCell className="border p-4">
                      <p className="text-right text-sm text-[#242424]">A</p>
                    </TableCell>
                    <TableCell className="border p-4">
                      <p className="text-center text-sm text-[#242424]">404</p>
                    </TableCell>
                    <TableCell className="border p-4">
                      <p className="text-center text-sm text-[#242424]">
                        Buyer
                      </p>
                    </TableCell>
                    <TableCell className="border p-4">
                      <p className="text-center text-sm text-[#242424]">
                        ₹ 50,000 / Month
                      </p>
                    </TableCell>
                    <TableCell className="border p-4">
                      <p className="text-center text-sm text-[#242424]">1797</p>
                    </TableCell>
                    <TableCell className="border p-4 text-center">
                      <p className="text-center text-sm text-[#242424]">
                        ₹ 3000
                      </p>
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="border p-4">
                      <p className="text-center text-sm text-[#242424]">
                        12 Jan, 2023
                      </p>
                    </TableCell>
                    <TableCell className="border p-4">
                      <p className="text-center text-sm text-[#242424]">
                        Oberoi Splendor
                      </p>
                    </TableCell>
                    <TableCell className="border p-4">
                      <p className="text-right text-sm text-[#242424]">A</p>
                    </TableCell>
                    <TableCell className="border p-4">
                      <p className="text-center text-sm text-[#242424]">404</p>
                    </TableCell>
                    <TableCell className="border p-4">
                      <p className="text-center text-sm text-[#242424]">
                        Buyer
                      </p>
                    </TableCell>
                    <TableCell className="border p-4">
                      <p className="text-center text-sm text-[#242424]">
                        ₹ 50,000 / Month
                      </p>
                    </TableCell>
                    <TableCell className="border p-4">
                      <p className="text-center text-sm text-[#242424]">1797</p>
                    </TableCell>
                    <TableCell className="border p-4 text-center">
                      <p className="text-center text-sm text-[#242424]">
                        ₹ 3000
                      </p>
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="border p-4">
                      <p className="text-center text-sm text-[#242424]">
                        12 Jan, 2023
                      </p>
                    </TableCell>
                    <TableCell className="border p-4">
                      <p className="text-center text-sm text-[#242424]">
                        Oberoi Splendor
                      </p>
                    </TableCell>
                    <TableCell className="border p-4">
                      <p className="text-right text-sm text-[#242424]">A</p>
                    </TableCell>
                    <TableCell className="border p-4">
                      <p className="text-center text-sm text-[#242424]">404</p>
                    </TableCell>
                    <TableCell className="border p-4">
                      <p className="text-center text-sm text-[#242424]">
                        Buyer
                      </p>
                    </TableCell>
                    <TableCell className="border p-4">
                      <p className="text-center text-sm text-[#242424]">
                        ₹ 50,000 / Month
                      </p>
                    </TableCell>
                    <TableCell className="border p-4">
                      <p className="text-center text-sm text-[#242424]">1797</p>
                    </TableCell>
                    <TableCell className="border p-4 text-center">
                      <p className="text-center text-sm text-[#242424]">
                        ₹ 3000
                      </p>
                    </TableCell>
                  </TableRow>
                </TableBody>
              </Table>
              <ScrollBar orientation="horizontal" />
            </ScrollArea>
          </TabsContent>
        </Tabs>
      </Section>
      <Section className="pt-10">
        <Pagination data={filterData} />
      </Section> */}
          {(brokerFirm?.managers || brokerFirm?.agents) && (
            <Section className="py-10">
              <SectionTitle title="TEAM MEMBERS" className="mb-5 text-center" />
              <CarouselTeam
                managers={brokerFirm?.managers}
                agents={brokerFirm?.agents}
                isAgent={false}
              />
            </Section>
          )}
        </>
      )}
    </>
  );
};

export default BrokerProfile;
