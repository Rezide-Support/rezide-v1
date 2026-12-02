"use client";
import React from "react";
import Section from "@/components/elements/Section";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/elements/Icon";
import { Badge } from "@/components/ui/badge";
import { AddressModal } from "@/components/modal/AddressModal";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import SectionTitle from "@/components/elements/SectionTitle";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { ListingCard, Skelet } from "@/components/elements/ListingCard";
import Pagination from "@/components/elements/Pagination";
import {
  useGetBrokerQuery,
  useGetListingWithParamsQuery,
  useGetListingsQuery,
} from "@/lib/slice/api/listingApiSlice";
import {
  useGetBrokerByFirmIDQuery,
  useGetBrokerByNameQuery,
  useGetLocalityCountsQuery,
  useGetProjectCountsQuery,
  useGetSubRegionCountsQuery,
} from "@/lib/slice/api/BrokerApiSlice";
import Link from "next/link";
import BrokerForm from "./BrokerForm";
import { useAppSelector } from "@/lib/hooks";
import VCard from "vcard-creator";
import { Skeleton } from "@/components/ui/skeleton";

interface AgentProfileTwoProps {
  params?: any;
  searchParams?: any;
}

const AgentProfileTwo = ({ params, searchParams }: AgentProfileTwoProps) => {
  const { userInfo } = useAppSelector((state) => state.auth);
  const [activeTab, setActiveTab] = React.useState("available-sale");

  const utmSource = searchParams?.utmSource;

  const { data: broker, isLoading: isBrokerLoading } = useGetBrokerQuery(
    params?.slug?.[1],
    {
      skip: !params?.slug?.[1],
      refetchOnMountOrArgChange: true,
    }
  );

  const brokerProfile = isBrokerLoading
    ? null
    : broker?.role === "agent"
      ? broker?.agent
      : broker?.manager;
  const brokerId = brokerProfile?._id;

  const { data: firm, isLoading: isFirmLoading } = useGetBrokerByNameQuery(
    {
      searchParams: params?.slug?.[0]?.replace(/%20/g, " "),
    },
    {
      refetchOnMountOrArgChange: true,
      skip: !params?.slug?.[0],
    }
  );

  const brokerFirm = isFirmLoading ? null : firm?.data[0];

  const managers = brokerFirm?.managers?.filter(
    (manager: any) => manager?._id !== brokerProfile?._id
  );
  const agents = brokerFirm?.agents?.filter(
    (agent: any) => agent?._id !== brokerProfile?._id
  );

  const pageSize = searchParams?.pageSize || 9;
  const pageNo = searchParams.page || 1;

  const listingParams = new URLSearchParams();
  listingParams.set("broker_id", brokerProfile?._id);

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

  const { data: subRegionCount, isLoading: isSubRegionCountLoading } =
    useGetSubRegionCountsQuery({
      id: brokerId,
      body: {
        type: "broker_id",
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
      id: brokerId,
      body: {
        type: "broker_id",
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
      id: brokerId,
      body: {
        type: "broker_id",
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
    { text: "Find-broker", href: "/find-broker" },
    {
      text: brokerFirm?.general_information?.firm_name,
      href: `/brokers/${brokerFirm?.general_information?.firm_name}`,
    },
    {
      text: brokerProfile?.fname + " " + brokerProfile?.lname,
      href: `#`,
    },
  ];

  // Save contact to phonebook in android and ios
  const saveContact = () => {
    const fname = brokerProfile?.fname;
    const lname = brokerProfile?.lname;
    const mobile_no = `+${brokerProfile?.mobile_no}`;
    const email = brokerProfile?.email;

    // Get the contact information from the website
    var contact = {
      name: `${fname} ${lname}`,
      phone: mobile_no,
      email: `${email}`,
      website: `https://cdn.rezide.in/${fname}${lname}`,
    };

    // if (!isContactsAPISupported) {
    // Create vCard
    const vCard = new VCard();
    vCard.addName(contact.name);
    vCard.addEmail(contact.email);
    vCard.addPhoneNumber(contact.phone);
    vCard.addURL(contact.website);

    const vCardData = vCard.toString();

    const blob = new Blob([vCardData], { type: "text/vcard" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${contact.name}.vcf`;
    a.style.display = "none";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    // }

    // var vcard =
    //   "BEGIN:VCARD\nVERSION:4.0\nFN:" +
    //   contact.name +
    //   "\nTEL;TYPE=work,voice:" +
    //   contact.phone +
    //   "\nEMAIL:" +
    //   contact.email +
    //   "\nEND:VCARD";
    // var blob = new Blob([vcard], { type: "text/vcard" });
    // var url = URL.createObjectURL(blob);

    // const newLink = document.createElement("a");
    // newLink.download = contact.name + ".vcf";
    // newLink.textContent = contact.name;
    // newLink.href = url;

    // newLink.click();
  };

  // const saveContact = () => {
  //   // Get the contact information from the website
  //   const contact = {
  //     name: brokers && fname + " " + lname,
  //     phone: brokers && mobile_no,
  //     email: email,
  //     website: firmData && firmData[0]?.general_information?.website,
  //   };
  //   // create a vcard file
  //   const vcard =
  //     "BEGIN:VCARD\nVERSION:4.0\nFN:" +
  //     contact.name +
  //     "\nTEL;TYPE=work,voice:" +
  //     contact.phone +
  //     "\nEMAIL:" +
  //     contact.email +
  //     "\nURL:" +
  //     contact.website +
  //     "\nEND:VCARD";
  //   const blob = new Blob([vcard], { type: "text/vcard" });
  //   const url = URL.createObjectURL(blob);

  //   const newLink = document.createElement("a");
  //   newLink.download = contact.name + ".vcf";
  //   newLink.textContent = contact.name;
  //   newLink.href = url;

  //   newLink.click();
  // };

  // https://rezide.in/agents/65f427bb5150cb2794b2d40e?utmSource=nfc

  return (
    <>
      {isBrokerLoading || isFirmLoading ? (
        <Section className="flex h-screen w-screen items-center justify-center">
          <span className="flex items-center justify-center">
            <Icon name="LuLoaderCircle" className="h-10 w-10 animate-spin" />
          </span>
        </Section>
      ) : (
        <>
          <Section className="pb-10 pt-5">
            <div className="grid justify-between gap-4 lg:flex">
              <div className="w-auto lg:w-3/4">
                <div className="grid grid-cols-1">
                  <div>
                    <h3 className="flex items-center justify-between truncate font-semibold">
                      <div>{`${brokerProfile?.fname} ${brokerProfile?.lname}`}</div>
                      <div className="block lg:hidden">
                        <Button
                          size={"sm"}
                          className="text-xs"
                          onClick={saveContact}
                        >
                          Save Contact
                        </Button>
                      </div>
                    </h3>
                    <p className="mt-2 text-sm font-medium text-muted-foreground">
                      {brokerFirm?.general_information?.firm_name}
                    </p>
                  </div>
                  <Separator className="" />
                  <div className="py-5 lg:hidden">
                    <Card className="p-0 shadow-none">
                      <CardHeader className="items-center p-0">
                        {/* TODO: Add isMobile - conditional rendering for Desktop and mobile */}
                        <Image
                          src={
                            brokerProfile?.logo
                              ? `https://api.rezide.in/v1/admin/file/upload/${brokerProfile?.logo}`
                              : "/assets/image/empty.gif"
                          }
                          alt="agent profile image"
                          width={331}
                          height={200}
                          priority
                          className="h-[200px] object-contain"
                        />
                      </CardHeader>
                    </Card>
                    <Separator className="mt-5" />
                    <div className="flex justify-around p-3">
                      <Button size={"icon"} asChild>
                        <Link
                          href={
                            brokerFirm?.general_information?.linkedln
                              ? brokerFirm?.general_information?.linkedln
                              : "#"
                          }
                          target="_blank"
                        >
                          <Icon name="LuLinkedin" className="stroke-[#fff]" />
                        </Link>
                      </Button>
                      <Button size={"icon"} asChild>
                        <Link
                          href={
                            brokerFirm?.general_information?.facebook
                              ? brokerFirm?.general_information?.facebook
                              : "#"
                          }
                          target="_blank"
                        >
                          <Icon name="LuFacebook" className="stroke-[#fff]" />
                        </Link>
                      </Button>
                      <Button size={"icon"} asChild>
                        <Link
                          href={
                            brokerFirm?.general_information?.instagram
                              ? brokerFirm?.general_information?.instagram
                              : "#"
                          }
                          target="_blank"
                        >
                          <Icon name="LuInstagram" className="stroke-[#fff]" />
                        </Link>
                      </Button>
                      <Button size={"icon"} asChild>
                        <Link
                          href={
                            brokerFirm?.general_information?.youtube
                              ? brokerFirm?.general_information?.youtube
                              : "#"
                          }
                          target="_blank"
                        >
                          <Icon name="LuYoutube" className="stroke-[#fff]" />
                        </Link>
                      </Button>
                    </div>
                  </div>
                  <div className="mt-5">
                    <h3 className="truncate font-semibold">About me</h3>
                    <p className="mt-2 whitespace-pre-wrap text-sm font-medium text-muted-foreground">
                      {brokerProfile?.bio}
                    </p>
                  </div>
                  <div className="mt-5 grid grid-cols-1 lg:grid-cols-3">
                    <div>
                      <h3 className="truncate font-semibold">Working since</h3>
                      <p className="mt-2 text-sm font-medium text-muted-foreground ">
                        {brokerProfile?.operating_since
                          ? brokerProfile?.operating_since?.value
                          : "N/A"}
                      </p>
                    </div>
                    <div>
                      <h3 className="truncate font-semibold">
                        Spoken Language
                      </h3>
                      <p className="mt-2 text-sm font-medium text-muted-foreground">
                        {brokerProfile?.language?.length > 0
                          ? brokerProfile?.language
                              ?.map((item: any) => item.label)
                              .join(", ")
                          : "N/A"}
                      </p>
                    </div>
                    <div className="hidden lg:block">
                      <h3 className="truncate font-semibold">Address</h3>
                      <AddressModal
                        className=""
                        titleName="View"
                        subTitle="View all addresses of the broker firm here"
                        description={brokerFirm?.addresses}
                        linkName="View"
                      />
                    </div>
                  </div>
                  <div className="mt-5">
                    <h3 className="truncate font-semibold">
                      Area of Specialization
                    </h3>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {brokerProfile?.specialization?.length > 0 ? (
                        brokerProfile?.specialization?.map(
                          (item: any, index: number) => (
                            <Badge
                              key={item?._id}
                              className="rounded-full px-4 py-2"
                              variant="outline"
                            >
                              {item?.label}
                            </Badge>
                          )
                        )
                      ) : (
                        <p className="text-muted-foreground">N/A</p>
                      )}
                    </div>
                  </div>
                  <div className="mt-5">
                    <h3 className="truncate font-semibold">Sub Regions</h3>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {subRegions?.length > 0 ? (
                        subRegions?.map((item: any, index: number) => (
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
                        ))
                      ) : (
                        <p className="text-muted-foreground">N/A</p>
                      )}
                    </div>
                  </div>
                  <div className="mt-5">
                    <h3 className="truncate font-semibold">Localities</h3>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {localities?.length > 0 ? (
                        localities?.map((item: any, index: number) => (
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
                        ))
                      ) : (
                        <p className="text-muted-foreground">N/A</p>
                      )}
                    </div>
                  </div>
                  <div className="mt-5">
                    <h3 className="truncate font-semibold">Projects</h3>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {projects?.length > 0 ? (
                        projects?.map((item: any, index: number) => (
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
                        ))
                      ) : (
                        <p className="text-muted-foreground">N/A</p>
                      )}
                    </div>
                  </div>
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
                      {/* <p className="mb-3 flex items-center text-sm font-medium text-muted-foreground">
                        <Icon name="LuMapPin" className="mr-1 h-6 w-6" />
                        Name
                      </p> */}
                    </div>
                  </div>
                </div>
              </div>
              <div className="hidden w-auto lg:grid lg:w-1/4">
                <div className="grid grid-cols-1">
                  <Card className="p-0 shadow-none">
                    <CardHeader className="h-full p-1">
                      <div className="relative flex h-full min-h-[160px] w-auto items-center justify-center overflow-hidden">
                        <Image
                          src={
                            brokerProfile?.logo
                              ? `https://api.rezide.in/v1/admin/file/upload/${brokerProfile?.logo}`
                              : "/assets/image/empty.gif"
                          }
                          alt={
                            brokerProfile?.fname + " " + brokerProfile?.lname
                          }
                          sizes="100vw"
                          fill
                          priority
                          className="object-contain"
                        />
                      </div>
                    </CardHeader>
                  </Card>
                  <div className="flex justify-around p-3">
                    <Button size={"icon"} asChild>
                      <Link
                        href={
                          brokerFirm?.general_information?.linkedln
                            ? brokerFirm?.general_information?.linkedln
                            : "#"
                        }
                        target="_blank"
                      >
                        <Icon name="LuLinkedin" className="stroke-[#fff]" />
                      </Link>
                    </Button>
                    <Button size={"icon"} asChild>
                      <Link
                        href={
                          brokerFirm?.general_information?.facebook
                            ? brokerFirm?.general_information?.facebook
                            : "#"
                        }
                        target="_blank"
                      >
                        <Icon name="LuFacebook" className="stroke-[#fff]" />
                      </Link>
                    </Button>
                    <Button size={"icon"} asChild>
                      <Link
                        href={
                          brokerFirm?.general_information?.instagram
                            ? brokerFirm?.general_information?.instagram
                            : "#"
                        }
                        target="_blank"
                      >
                        <Icon name="LuInstagram" className="stroke-[#fff]" />
                      </Link>
                    </Button>
                    <Button size={"icon"} asChild>
                      <Link
                        href={
                          brokerFirm?.general_information?.youtube
                            ? brokerFirm?.general_information?.youtube
                            : "#"
                        }
                        target="_blank"
                      >
                        <Icon name="LuYoutube" className="stroke-[#fff]" />
                      </Link>
                    </Button>
                  </div>
                  <Card className="bg-[#FAFAFA] p-0">
                    <BrokerForm
                      firstname={
                        userInfo?.data ? userInfo?.data?.firstname : ""
                      }
                      lastname={userInfo?.data ? userInfo?.data?.lastname : ""}
                      phone={userInfo?.data ? userInfo?.data?.phone : ""}
                      email={userInfo?.data ? userInfo?.data?.email : ""}
                      firmId={brokerFirm?._id}
                    />
                  </Card>
                </div>
              </div>
            </div>
          </Section>
          {firmListings?.length > 0 && (
            <Section className="pt-10">
              <SectionTitle
                title={`${brokerProfile?.fname} ${brokerProfile?.lname} Listings`}
                className="mb-5 flex justify-center text-center capitalize lg:hidden"
              />
              <Tabs
                defaultValue="available-sale"
                onValueChange={(tab) => setActiveTab(tab)}
              >
                <ScrollArea className="max-w-[23rem] lg:max-w-full">
                  <div className="flex justify-center lg:justify-between">
                    <SectionTitle
                      title={`${brokerProfile?.fname} ${brokerProfile?.lname} Listings`}
                      className="hidden capitalize lg:flex"
                    />
                    <TabsList className="grid h-10 grid-cols-2 gap-1 rounded-full border bg-transparent px-1">
                      <TabsTrigger
                        value="available-sale"
                        className="text-sm hover:rounded-full hover:bg-[#eee] hover:text-[#000] hover:shadow-md data-[state=active]:rounded-full data-[state=active]:bg-black data-[state=active]:text-white data-[state=active]:shadow-md"
                      >
                        <div className="flex items-center gap-x-2">
                          Available Sale
                          {saleCount && (
                            <Badge
                              variant={"secondary"}
                              className="flex items-center justify-center rounded-full text-xs"
                            >
                              {saleCount}
                            </Badge>
                          )}
                        </div>
                      </TabsTrigger>
                      <TabsTrigger
                        value="available-rental"
                        className="text-sm hover:rounded-full hover:bg-[#eee] hover:text-[#000] hover:shadow-md data-[state=active]:rounded-full data-[state=active]:bg-black data-[state=active]:text-white data-[state=active]:shadow-md"
                      >
                        <div className="flex items-center gap-x-2">
                          Available Rental
                          {rentCount && (
                            <Badge
                              variant={"secondary"}
                              className="flex items-center justify-center rounded-full text-xs"
                            >
                              {rentCount}
                            </Badge>
                          )}
                        </div>
                      </TabsTrigger>
                    </TabsList>
                  </div>
                  <ScrollBar orientation="horizontal" />
                </ScrollArea>
                <TabsContent value="available-rental">
                  <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3">
                    {firmListings?.length > 0 ? (
                      isListingsLoading ? (
                        <Skelet />
                      ) : (
                        firmListings?.map((item: any, index: number) => (
                          <ListingCard
                            key={index}
                            listingId={item?._id}
                            isLoading={isListingsLoading}
                            show={true}
                          />
                        ))
                      )
                    ) : (
                      <div className="flex w-full items-center justify-center">
                        <p className="text-center text-sm text-[#242424]">
                          No rental listings available
                        </p>
                      </div>
                    )}
                  </div>
                  <div className="pt-10">
                    <Pagination data={filterRentData} />
                  </div>
                </TabsContent>
                <TabsContent value="available-sale">
                  <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3">
                    {firmListings?.length > 0 ? (
                      isListingsLoading ? (
                        <Skeleton />
                      ) : (
                        firmListings?.map((item: any, index: number) => (
                          <ListingCard
                            key={index}
                            listingId={item?._id}
                            isLoading={isListingsLoading}
                            show={true}
                          />
                        ))
                      )
                    ) : (
                      <div className="flex w-full items-center justify-center">
                        <p className="text-center text-sm text-[#242424]">
                          No sale listings available
                        </p>
                      </div>
                    )}
                  </div>
                  <div className="pt-10">
                    <Pagination data={filterSaleData} />
                  </div>
                </TabsContent>
              </Tabs>
            </Section>
          )}
          {/* <Section className="pt-10">
        <Pagination data={filterData} />
      </Section> */}
          {/* <Section className="pt-10">
        <SectionTitle
          title={`${fname + " " + lname} Transactions`}
          className="mb-5 flex justify-center text-center capitalize lg:hidden"
        />
        <Tabs defaultValue="past-resale">
          <ScrollArea className="max-w-[23rem] lg:max-w-full">
            <div className="flex justify-between">
              <SectionTitle
                title={`${fname + " " + lname} Transactions`}
                className="hidden capitalize lg:flex"
              />
              <TabsList className="grid h-10 grid-cols-2 gap-1 rounded-full border bg-transparent px-1">
                <TabsTrigger
                  value="past-resale"
                  className="text-sm hover:rounded-full hover:bg-[#eee] hover:text-[#000] hover:shadow-md data-[state=active]:rounded-full data-[state=active]:bg-black data-[state=active]:text-white data-[state=active]:shadow-md"
                >
                  <div className=" w-32 lg:w-auto">Past Resale</div>
                </TabsTrigger>
                <TabsTrigger
                  value="past-rental"
                  className="text-sm hover:rounded-full hover:bg-[#eee] hover:text-[#000] hover:shadow-md data-[state=active]:rounded-full data-[state=active]:bg-black data-[state=active]:text-white data-[state=active]:shadow-md"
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
          {/* {(managers || agents) && (
            <Section className="py-10">
              <SectionTitle title="OTHER AGENTS" className="mb-5 text-center" />
              <CarouselTeam managers={managers} agents={agents} isAgent />
            </Section>
          )} */}
        </>
      )}
    </>
  );
};

export default AgentProfileTwo;
