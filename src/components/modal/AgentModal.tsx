"use client";
import React from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { Drawer, DrawerContent, DrawerTrigger } from "@/components/ui/drawer";
import { Separator } from "../ui/separator";
import { ScrollArea } from "../ui/scroll-area";
import Link from "next/link";
import { Card } from "../ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { rents } from "@/data/Data";
import { Icon } from "../elements/Icon";
import SectionTitle from "../elements/SectionTitle";
import { CarouselListingAgent } from "../carousels/CarouselListingAgent";
import {
  useGetBrokerQuery,
  useGetListingQuery,
  useGetListingsNewQuery,
} from "@/lib/slice/api/listingApiSlice";
import Image from "next/image";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { useSearchParams } from "next/navigation";
import { VisuallyHidden } from "@radix-ui/react-visually-hidden";
import { DialogTitle } from "@radix-ui/react-dialog";
import { DrawerMenu } from "../elements/DrawerMenu";
import BrokerForm from "../sections/find-property/BrokerForm";
import { useAppSelector } from "@/lib/hooks";
import { Modal } from "./Modal";
import { any } from "zod";

interface LocalityModalProps {
  brokers?: any;
  children?: any;
}

export function truncateString(str: string, maxLength: number): string {
  if (str.length <= maxLength) {
    return str;
  } else {
    return str.slice(0, maxLength) + "...";
  }
}

export function AgentModal({ brokers, children }: LocalityModalProps) {
  const params = useSearchParams();
  const city = params.get("city");
  const listingsQueryBody = city ? { city } : {};
  const { data } = useGetBrokerQuery(brokers);
  const {
    data: getListings,
    isFetching,
    isLoading,
  } = useGetListingsNewQuery(listingsQueryBody, {
    refetchOnMountOrArgChange: true,
  });

  const listings = getListings !== undefined ? getListings.data : "";
  const isMobile = useMediaQuery("(max-width: 430px)");
  const [contactModalOpen, setContactModalOpen] = React.useState(false);
  const [contactDrawerOpen, setContactDrawerOpen] = React.useState(false);
  const [modal, setModal] = React.useState(false);
  const [open, setOpen] = React.useState(false);
  const { userInfo } = useAppSelector((state) => state.auth);

  const broker_id =
    data && data?.manager ? data?.manager?._id : data?.agent?._id;

  const salutation =
    data && data?.manager
      ? data?.manager?.salutation?.label
      : data?.agent?.salutation?.label;

  const fname =
    data && data?.manager ? data?.manager?.fname : data?.agent?.fname;

  const lname =
    data && data?.manager ? data?.manager?.lname : data?.agent?.lname;

  const logo = data && data?.manager ? data?.manager?.logo : data?.agent?.logo;

  const mobile_no =
    data && data?.manager ? data?.manager?.mobile_no : data?.agent?.mobile_no;

  const email =
    data && data?.manager ? data?.manager?.email : data?.agent?.email;

  const alt_mobile_no =
    data && data?.manager
      ? data?.manager?.alt_mobile_no
      : data?.agent?.alt_mobile_no;

  const specialization =
    data && data?.manager
      ? data?.manager?.specialization
      : data?.agent?.specialization;

  const projects =
    data && data?.manager ? data?.manager?.projects : data?.agent?.projects;

  const localities =
    data && data?.manager ? data?.manager?.localities : data?.agent?.localities;

  const firmName =
    data && data?.general_information
      ? data?.general_information?.firm_name
      : "";

  const operating_since =
    data && data?.general_information?.operating_since?.value
      ? data?.general_information?.operating_since?.value
      : "NA";

  const language =
    data && data?.manager ? data?.manager?.language : data?.agent?.language;

  listings &&
    listings.map((listing: any) => ({
      brokerItem: listing?.brokerData,
    }));

  const brokerImage = logo
    ? `https://api.rezide.in/v1/admin/file/upload/${logo}`
    : "";

  const isSubmit = () => {
    setOpen(false);
    if (isSubmit()) {
      return mobile_no;
    } else {
      return mobile_no ? `${mobile_no.slice(0, 7)}xxxxx` : "NA";
    }
  };

  return (
    <>
      {!isMobile ? (
        <Dialog>
          <DialogTrigger asChild>{children}</DialogTrigger>
          <DialogContent className="h-[600px] bg-[#F3F0F0] sm:max-w-[400px] md:h-auto">
            <VisuallyHidden>
              <DialogTitle />
            </VisuallyHidden>
            <ScrollArea className="h-[600px]">
              <div className="mt-4 grid">
                <Card className="w-[350px] bg-white p-3 shadow-md">
                  <div className="flex items-center justify-between gap-x-4">
                    <div className="grid items-center justify-center">
                      <div className="text-center">
                        <Avatar className="m-auto h-24 w-24">
                          {logo ? (
                            <Image
                              src={`https://api.rezide.in/v1/admin/file/upload/${data && logo}`}
                              alt={`${fname} ${lname}`}
                              fill
                              priority
                              crossOrigin="anonymous"
                              className="aspect-square h-full w-full object-cover"
                            />
                          ) : (
                            <AvatarFallback>
                              {data && fname?.charAt(0) + lname?.charAt(0)}
                            </AvatarFallback>
                          )}
                          {/* <AvatarImage
                        src={`https://api.rezide.in/v1/admin/file/upload/${logo}`}
                        alt={`${fname} ${lname}`}
                        onLoadingStatusChange={(current) =>
                   
                        }
                      />
                      <AvatarFallback>
                        {data && fname?.charAt(0) + lname?.charAt(0)}
                      </AvatarFallback> */}
                        </Avatar>
                      </div>
                    </div>
                    <div className="flex-1">
                      <div className="w-full">
                        <span className="m-auto w-full cursor-pointer text-center font-semibold text-primary">
                          <Link
                            href={`/brokers/${firmName}/${broker_id}`}
                            target="_blank"
                            className="text-blue-400"
                          >
                            {truncateString(fname + " " + lname, 15)}
                          </Link>
                        </span>
                        <br />
                        <Link href={`/brokers/${firmName}`} target="_blank">
                          <span className="m-auto w-full cursor-pointer text-center text-sm capitalize">
                            {/* {data && data?.role} */}
                            {firmName && firmName}
                          </span>
                        </Link>
                        <Separator className="my-2" />
                        <div className="flex items-center justify-between space-x-2">
                          {/* <Button size={"icon"}>
                              <Icon name="LuLinkedin" className="stroke-[#fff]" />
                            </Button>
                            <Button size={"icon"}>
                              <Icon name="LuFacebook" className="stroke-[#fff]" />
                            </Button>
                            <Button size={"icon"}>
                              <Icon name="LuInstagram" className="stroke-[#fff]" />
                            </Button> */}
                          <span className="text-sm text-gray-500">
                            +
                            {mobile_no ? `${mobile_no.slice(0, 7)}xxxxx` : "NA"}
                          </span>
                          <Modal
                            trigger={
                              <Button
                                size="icon"
                                // onClick={() => {
                                //   setContactModalOpen(true);
                                //   setOpen(false);
                                // }}
                              >
                                <Icon name="MdCall" className="text-white" />
                              </Button>
                            }
                            openModal={contactModalOpen}
                            setOpenModal={setContactModalOpen}
                            content={
                              <div>
                                <BrokerForm
                                  firstname={`${userInfo ? userInfo?.data?.firstname : ``}`}
                                  lastname={`${userInfo ? userInfo?.data?.lastname : ``}`}
                                  phone={`${userInfo ? userInfo?.data?.phone : ``}`}
                                  data={data || {}}
                                  isCall={true}
                                  listingName={listings?.listingName}
                                  setIsOpen={setContactModalOpen}
                                />
                              </div>
                            }
                            title={
                              <div className="flex items-center justify-between">
                                <div className="flex gap-4">
                                  <div>
                                    <Avatar>
                                      {brokerImage ? (
                                        <Image
                                          src={brokerImage}
                                          alt=""
                                          fill
                                          priority
                                          crossOrigin="anonymous"
                                          className="h-full w-full object-cover"
                                        />
                                      ) : (
                                        <>
                                          <AvatarFallback>
                                            {data &&
                                              fname?.charAt(0) +
                                                lname?.charAt(0)}
                                          </AvatarFallback>
                                        </>
                                      )}
                                    </Avatar>
                                  </div>
                                  <div>
                                    <h3 className="text-base font-semibold text-[#242424]">
                                      {fname}
                                      {lname}
                                    </h3>
                                    <p className="text-xs font-medium text-[#6D6D6D]">
                                      {data &&
                                        data?.general_information &&
                                        data?.general_information?.firm_name}
                                    </p>
                                  </div>
                                </div>
                              </div>
                            }
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </Card>
                <div>
                  <div className="mt-5">
                    <h3 className="truncate font-semibold">Working since</h3>
                    <p className="mt-2 text-sm font-medium text-muted-foreground">
                      {operating_since}
                    </p>
                  </div>
                  <div className="mt-5">
                    <h3 className="truncate font-semibold">Spoken Languages</h3>
                    <p className="mt-2 text-sm font-medium text-muted-foreground">
                      {language && language.length > 0
                        ? language?.map((item: any) => {
                            return (
                              <span key={item?.value}>{item?.label}, </span>
                            );
                          })
                        : `NA`}
                    </p>
                  </div>
                </div>
                <Separator className="my-4" />
                <SectionTitle
                  title={`${data && fname} Listings`}
                  className="mb-2 lg:text-base xl:text-xl"
                />
                <CarouselListingAgent id={broker_id} />
              </div>
            </ScrollArea>
          </DialogContent>
        </Dialog>
      ) : (
        <Drawer>
          <DrawerTrigger asChild>{children}</DrawerTrigger>
          <DrawerContent className="h-[600px] bg-[#F3F0F0] sm:max-w-[400px]">
            <VisuallyHidden>
              <DialogTitle></DialogTitle>
            </VisuallyHidden>
            <div className="grid p-4 align-middle">
              <Card className="w-full bg-white p-3 shadow-md">
                <div className="flex items-center justify-between gap-x-4">
                  <div className="grid items-center justify-center">
                    <div className="text-center">
                      <Avatar className="m-auto h-24 w-24">
                        {logo ? (
                          <Image
                            src={`https://api.rezide.in/v1/admin/file/upload/${data && logo}`}
                            alt={`${fname} ${lname}`}
                            fill
                            priority
                            crossOrigin="anonymous"
                            className="aspect-square h-full w-full object-cover"
                          />
                        ) : (
                          <AvatarFallback>
                            {data && fname?.charAt(0) + lname?.charAt(0)}
                          </AvatarFallback>
                        )}
                      </Avatar>
                    </div>
                  </div>
                  <div className="flex-1">
                    <div className="w-full">
                      <span className="m-auto w-full cursor-pointer text-center font-semibold text-primary">
                        <Link
                          href={`/brokers/${firmName}/${broker_id}`}
                          target="_blank"
                          className="text-blue-400"
                        >
                          {truncateString(fname + " " + lname, 15)}
                        </Link>
                      </span>
                      <br />
                      <Link href={`/broker/${firmName}`}>
                        <span className="m-auto w-full cursor-pointer text-center text-sm capitalize">
                          {data &&
                            data?.general_information &&
                            data?.general_information?.firm_name}
                        </span>{" "}
                      </Link>
                      <Separator className="my-2" />
                      <div className="flex items-center justify-between space-x-3">
                        {/* <Button size={"icon"}>
                            <Icon name="LuLinkedin" className="stroke-[#fff]" />
                          </Button>
                          <Button size={"icon"}>
                            <Icon name="LuFacebook" className="stroke-[#fff]" />
                          </Button>
                          <Button size={"icon"}>
                            <Icon name="LuInstagram" className="stroke-[#fff]" />
                          </Button> */}
                        <span className="text-sm text-gray-500">
                          +{mobile_no ? `${mobile_no.slice(0, 7)}xxxxx` : "NA"}
                        </span>
                        <DrawerMenu
                          isOpen={contactDrawerOpen}
                          setIsOpen={setContactDrawerOpen}
                          contentClassName=""
                          content={() => (
                            <>
                              <div className="flex items-center justify-between px-3 pt-5">
                                <div className="flex gap-4">
                                  <div>
                                    <Avatar>
                                      {brokerImage ? (
                                        <Image
                                          src={brokerImage}
                                          alt=""
                                          fill
                                          priority
                                          crossOrigin="anonymous"
                                          className="h-full w-full object-cover"
                                        />
                                      ) : (
                                        <>
                                          <AvatarFallback>
                                            {data &&
                                              fname?.charAt(0) +
                                                lname?.charAt(0)}
                                          </AvatarFallback>
                                        </>
                                        // <AvatarFallback>
                                        //   {broker &&
                                        //   broker.agent !== null &&
                                        //   broker.agent !== undefined
                                        //     ? `${broker?.agent?.fname.charAt(
                                        //         0
                                        //       )}${broker?.agent?.lname.charAt(0)}`
                                        //     : `${broker?.manager?.fname.charAt(
                                        //         0
                                        //       )}${broker?.manager?.lname.charAt(0)}`}
                                        // </AvatarFallback>
                                      )}
                                    </Avatar>
                                  </div>
                                  <div>
                                    <h3 className="text-base font-semibold text-[#242424]">
                                      {fname} {lname}
                                    </h3>
                                    <p className="text-xs font-medium text-[#6D6D6D]">
                                      {data &&
                                        data?.general_information &&
                                        data?.general_information?.firm_name}
                                    </p>
                                  </div>
                                </div>
                              </div>
                              <div className="pb-5">
                                <BrokerForm
                                  firstname={`${userInfo ? userInfo?.data?.firstname : ``}`}
                                  lastname={`${userInfo ? userInfo?.data?.lastname : ``}`}
                                  phone={`${userInfo ? userInfo?.data?.phone : ``}`}
                                  data={data}
                                  isCall={true}
                                  listingName={data?.listingName}
                                  isOpen={contactDrawerOpen}
                                  setIsOpen={setContactDrawerOpen}
                                />
                              </div>
                            </>
                          )}
                          title="Contact"
                        >
                          <Button>
                            <Icon name="MdCall" className="text-white" />
                          </Button>
                        </DrawerMenu>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
              <div>
                <div className="mt-5">
                  <h3 className="truncate font-semibold">Working since</h3>
                  <p className="mt-2 text-sm font-medium text-muted-foreground">
                    {operating_since}
                  </p>
                </div>
                <div className="mt-5">
                  <h3 className="truncate font-semibold">Spoken Languages</h3>
                  <p className="mt-2 text-sm font-medium text-muted-foreground">
                    {language && language.length > 0
                      ? language?.map((item: any) => {
                          return <span key={item?.value}>{item?.label}, </span>;
                        })
                      : `NA`}
                  </p>
                </div>
              </div>
              <Separator className="my-4" />
              <SectionTitle
                title={`${data && fname} Listings`}
                className="mb-2 lg:text-base xl:text-xl"
              />
              <CarouselListingAgent id={broker_id} />
            </div>
          </DrawerContent>
        </Drawer>
      )}
      <div>
        {/* <Link href={'/https://web.whatsapp.com/send?text='} className="w-full flex items-center justify-center gap-2 rounded bg-transparent uppercase text-black py-1.5 text-sm border-2 font-semibold border-gray-300"><Icon name="FaWhatsapp" className="text-green-400"/>Whatsapp</Link>
      <Button className="w-full uppercase py-2 "><Icon name="MdCall" className="text-white"/>Call</Button> */}
      </div>
    </>
  );
}
