"use client";
import React from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Dashboard from "./Dashboard";
import SectionTitle from "@/components/elements/SectionTitle";
import { Separator } from "@/components/ui/separator";
import { visitData } from "@/data/Data";
import { Icon } from "@/components/elements/Icon";
import {
  Table,
  TableBody,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import ExpandableTableRow from "@/components/elements/ExpandableTableRow";
import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { DrawerMenu } from "@/components/elements/DrawerMenu";
import { ScrollArea } from "@/components/ui/scroll-area";
import StatusOffer from "@/components/elements/StatusOffer";
import ComingSoon from "../coming-soon/ComingSoon";
import NoData from "@/components/elements/NoData";

const Visits = () => {
  const renderLegacyVisits = false;

  if (!renderLegacyVisits) {
    return (
      <Dashboard>
        <ComingSoon />
      </Dashboard>
    );
  }

  return (
    <Dashboard>
      <div className="mb-10">
        <div className="my-5 flex items-center gap-2 lg:hidden">
          <SectionTitle title="Visits Scheduled for Me" className="text-base" />
          <Icon name="LuChevronRight" />
        </div>
        <Tabs defaultValue="sale" className="w-full">
          <div className="my-4 items-center justify-between lg:flex">
            <SectionTitle
              title="Visits Scheduled for Me"
              className="hidden text-base lg:block"
            />
            <TabsList className="grid h-10 grid-cols-2 gap-1 rounded-full border bg-transparent px-1">
              <TabsTrigger
                value="sale"
                className="text-sm hover:rounded-full hover:bg-[#eee] hover:text-[#000] hover:shadow-md data-[state=active]:rounded-full data-[state=active]:bg-black data-[state=active]:text-white data-[state=active]:shadow-md"
              >
                Sale
              </TabsTrigger>
              <TabsTrigger
                value="rental"
                className="text-sm hover:rounded-full hover:bg-[#eee] hover:text-[#000] hover:shadow-md data-[state=active]:rounded-full data-[state=active]:bg-black data-[state=active]:text-white data-[state=active]:shadow-md"
              >
                Rental
              </TabsTrigger>
            </TabsList>
          </div>
          <TabsContent value="sale" className=" bg-transparent">
            {/* <div className="grid gap-4 lg:hidden lg:gap-0">
              <div className="item">
                <div className="rounded-[8px] border border-[#BDBDBD] bg-[#fff]">
                  <div className=" relative">
                    <Image
                      src={"/assets/image/project.png"}
                      width={314}
                      height={174}
                      alt=""
                      priority
                      className="h-full w-full"
                    />
                  </div>
                  <div className="px-4">
                    <div className="my-4 flex items-center justify-between">
                      <h3 className="text-sm font-semibold text-[#6A6A6A]">
                        C 303, Oberoi splendor
                        <Link
                          href=""
                          className="mt-1 flex items-center gap-2 text-xs text-[#0803FF]"
                        >
                          <Icon name="LuMapPin" />
                          <span> JVLR, Jogeshwari East</span>
                        </Link>
                      </h3>
                      <Icon name="LuArrowUpRight" />
                    </div>
                    <div className="my-4 flex items-end justify-between">
                      <div className="grid gap-2">
                        <div className="flex items-center gap-2">
                          <Icon name="LuUser" />
                          <div className="text-xs font-medium text-[#6D6D6D]">
                            Owner Name:
                          </div>
                          <div className="text-xs font-medium text-[#000000]">
                            Ajay Sharma
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Icon name="LuEye" />
                          <div className="text-xs font-medium text-[#6D6D6D]">
                            Broker Showing:
                          </div>
                          <div className="text-xs font-medium text-[#000000]">
                            Akhil Bisht
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Icon name="LuUserSquare" />
                          <div className="text-xs font-medium text-[#6D6D6D]">
                            Your Broker:
                          </div>
                          <div className="text-xs font-medium text-[#000000]">
                            Mateen Khan
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <Link href="">
                          <Icon name="FaWhatsapp" />
                        </Link>
                        <Link href="">
                          <Icon name="LuPhone" />
                        </Link>
                      </div>
                    </div>
                    <Separator className="my-3" />
                    <div className="flex flex-wrap justify-between gap-1 bg-[#E3E3E3] px-2 py-6">
                      <div className="grid items-center justify-center gap-2 align-middle">
                        <p className="text-center text-xs font-semibold uppercase text-[#000000]">
                          Status
                        </p>
                        <Badge className="rounded-[20px] bg-[#637CFF] text-xs">
                          Requested
                        </Badge>
                      </div>
                      <div className="grid items-center justify-center gap-2 align-middle">
                        <p className="text-center text-xs font-semibold uppercase text-[#000000]">
                          Requested on
                        </p>
                        <p className="text-xs">9 Aug, 2023 | 10:30 AM</p>
                      </div>
                    </div>
                    <div className="my-4">
                      <p className="text-xs font-medium text-[#6D6D6D] md:text-sm">
                        Last Updated: 8 Aug, ‘23 | 5 PM
                      </p>
                    </div>
                    <Separator className="my-3" />
                    <div className="grid grid-cols-2 gap-4 pb-3">
                      <DrawerMenu
                        content={() => (
                          <div className="p-4">
                            <ScrollArea className="mx-3 grid h-[250px] w-[250px] justify-center">
                              <StatusOffer
                                title="Confirmed"
                                time="26 July, ‘23 | 4:30 PM"
                                className=""
                                color="green"
                              />
                              <StatusOffer
                                title="You rescheduled"
                                time="26 July, ‘23 | 4:30 PM"
                                className=""
                                color="orange"
                              />
                              <StatusOffer
                                title="Requested"
                                time="26 July, ‘23 | 4:30 PM"
                                className=""
                                color="blue"
                              />
                              <StatusOffer
                                title="Owner rescheduled"
                                time="26 July, ‘23 | 4:30 PM"
                                className=""
                                color="orange"
                              />
                              <StatusOffer
                                title="Considering"
                                time="26 July, ‘23 | 4:30 PM"
                                className=""
                                color="dark-green"
                              />
                              <StatusOffer
                                title="Pending confirmation"
                                time="26 July, ‘23 | 4:30 PM"
                                className=""
                                color="yellow"
                              />
                              <StatusOffer
                                title="Owner cancelled"
                                time="26 July, ‘23 | 4:30 PM"
                                className=""
                                color="red"
                              />
                              <StatusOffer
                                title="You cancelled"
                                time="26 July, ‘23 | 4:30 PM"
                                className=""
                                color="red"
                              />
                              <StatusOffer
                                title="Attended"
                                time="26 July, ‘23 | 4:30 PM"
                                className=""
                                color="gray"
                              />
                              <StatusOffer
                                title="Not considering"
                                time="26 July, ‘23 | 4:30 PM"
                                className="hidden"
                                color="dark-gray"
                              />
                            </ScrollArea>
                          </div>
                        )}
                        title="View History"
                        footer={() => <></>}
                      >
                        <Button variant={"outline"} asChild>
                          <Link href={"#"}> View History</Link>
                        </Button>
                      </DrawerMenu>
                      <DrawerMenu
                        content={() => (
                          <div className="p-4">
                            <ScrollArea className="mx-3 h-[250px] w-full">
                              <div className="grid gap-2">
                                <Link
                                  href="/"
                                  className="flex items-center gap-2"
                                >
                                  <div className="rounded-full bg-[#FFAE651F] p-2">
                                    <Icon
                                      name="LuRotateCw"
                                      className="h-4 w-4 stroke-[#FFAE65]"
                                    />
                                  </div>

                                  <span className="text-sm">Reschedule</span>
                                </Link>
                                <Link
                                  href="/"
                                  className="flex items-center gap-2"
                                >
                                  <div className="rounded-full bg-[#FE61611F] p-2">
                                    <Icon
                                      name="LuX"
                                      className="h-4 w-4 stroke-[#FE6161]"
                                    />
                                  </div>
                                  <span className="text-sm">Cancel</span>
                                </Link>
                                <Link
                                  href="/"
                                  className="flex items-center gap-2"
                                >
                                  <div className="rounded-full bg-[#84DF5921] p-2">
                                    <Icon
                                      name="LuCheck"
                                      className="h-4 w-4 stroke-[#84DF59]"
                                    />
                                  </div>
                                  <span className="text-sm">Confirm</span>
                                </Link>
                                <Link
                                  href="/"
                                  className="flex items-center gap-2"
                                >
                                  <div className="rounded-full bg-[#637CFF1F] p-2">
                                    <Icon
                                      name="LuUserSquare"
                                      className="h-4 w-4 stroke-[#637CFF]"
                                    />
                                  </div>
                                  <span className="text-sm">Attended</span>
                                </Link>
                                <Link
                                  href="/"
                                  className="flex items-center gap-2"
                                >
                                  <div className="rounded-full bg-[#FE61611F] p-2">
                                    <Icon
                                      name="LuX"
                                      className="h-4 w-4 stroke-[#FE6161]"
                                    />
                                  </div>
                                  <span className="text-sm">
                                    Not considering
                                  </span>
                                </Link>
                                <Link
                                  href="/"
                                  className="flex items-center gap-2"
                                >
                                  <div className="rounded-full bg-[#84DF5921] p-2">
                                    <Icon
                                      name="LuCheck"
                                      className="h-4 w-4 stroke-[#84DF59]"
                                    />
                                  </div>
                                  <span className="text-sm">Move to offer</span>
                                </Link>
                                <Link
                                  href="/"
                                  className="flex items-center gap-2"
                                >
                                  <div className="rounded-full bg-[#FFDC6245] p-2">
                                    <Icon
                                      name="LuClock"
                                      className="h-4 w-4 stroke-[#D2AA2E]"
                                    />
                                  </div>
                                  <span className="text-sm">Considering</span>
                                </Link>
                              </div>
                            </ScrollArea>
                          </div>
                        )}
                        title="Update Status"
                        footer={() => <></>}
                      >
                        <Button asChild>
                          <Link href={"#"}> Update Status</Link>
                        </Button>
                      </DrawerMenu>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="hidden lg:block">
              <Separator className="my-5" />
              <Table className="w-[1000px]">
                <TableHeader>
                  <TableRow className="border border-[#F3F0F0] bg-[#F3F0F0] text-sm font-semibold text-[#242424]">
                    <TableHead className="w-[20px] border border-[#ddd] py-4 text-sm font-semibold text-[#242424]"></TableHead>
                    <TableHead className="w-[200px] border border-[#ddd] py-4 text-sm font-semibold text-[#242424]">
                      Property name & address
                    </TableHead>
                    <TableHead className="w-[150px] border border-[#ddd] py-4 text-sm font-semibold text-[#242424]">
                      Broker Details
                    </TableHead>
                    <TableHead className="w-[150px] border border-[#ddd] py-4 text-sm font-semibold text-[#242424]">
                      Scheduled for
                    </TableHead>
                    <TableHead className="w-[180px] border border-[#ddd] py-4 text-sm font-semibold text-[#242424]">
                      Status
                    </TableHead>
                    <TableHead className="w-[150px] border border-[#ddd] py-4 text-sm font-semibold text-[#242424]">
                      Remarks
                    </TableHead>
                    <TableHead className="w-[120px] border border-[#ddd] py-4 text-right text-sm font-semibold text-[#242424]">
                      Action
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {visitData.map((rowData, index) => (
                    <ExpandableTableRow key={index} rowData={rowData} />
                  ))}
                </TableBody>
              </Table>
            </div> */}
            <NoData />
          </TabsContent>
          <TabsContent value="rental" className=" bg-transparent">
            {/* <div className="grid gap-4 lg:hidden lg:gap-0">
              <div className="item">
                <div className="rounded-[8px] border border-[#BDBDBD] bg-[#fff]">
                  <div className=" relative">
                    <Image
                      src={"/assets/image/project.png"}
                      width={314}
                      height={174}
                      alt=""
                      priority
                      className="h-full w-full"
                    />
                  </div>
                  <div className="px-4">
                    <div className="my-4 flex items-center justify-between">
                      <h3 className="text-sm font-semibold text-[#6A6A6A]">
                        C 303, Oberoi splendor
                        <Link
                          href=""
                          className="mt-1 flex items-center gap-2 text-xs text-[#0803FF]"
                        >
                          <Icon name="LuMapPin" />
                          <span> JVLR, Jogeshwari East</span>
                        </Link>
                      </h3>
                      <Icon name="LuArrowUpRight" />
                    </div>
                    <div className="my-4 flex items-end justify-between">
                      <div className="grid gap-2">
                        <div className="flex items-center gap-2">
                          <Icon name="LuUser" />
                          <div className="text-xs font-medium text-[#6D6D6D]">
                            Owner Name:
                          </div>
                          <div className="text-xs font-medium text-[#000000]">
                            Ajay Sharma
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Icon name="LuEye" />
                          <div className="text-xs font-medium text-[#6D6D6D]">
                            Broker Showing:
                          </div>
                          <div className="text-xs font-medium text-[#000000]">
                            Akhil Bisht
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Icon name="LuUserSquare" />
                          <div className="text-xs font-medium text-[#6D6D6D]">
                            Your Broker:
                          </div>
                          <div className="text-xs font-medium text-[#000000]">
                            Mateen Khan
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <Link href="">
                          <Icon name="FaWhatsapp" />
                        </Link>
                        <Link href="">
                          <Icon name="LuPhone" />
                        </Link>
                      </div>
                    </div>
                    <Separator className="my-3" />
                    <div className="flex flex-wrap justify-between gap-1 bg-[#E3E3E3] px-2 py-6">
                      <div className="grid items-center justify-center gap-2 align-middle">
                        <p className="text-center text-xs font-semibold uppercase text-[#000000]">
                          Status
                        </p>
                        <Badge className="rounded-[20px] bg-[#637CFF] text-xs">
                          Requested
                        </Badge>
                      </div>
                      <div className="grid items-center justify-center gap-2 align-middle">
                        <p className="text-center text-xs font-semibold uppercase text-[#000000]">
                          Requested on
                        </p>
                        <p className="text-xs">9 Aug, 2023 | 10:30 AM</p>
                      </div>
                    </div>
                    <div className="my-4">
                      <p className="text-xs font-medium text-[#6D6D6D] md:text-sm">
                        Last Updated: 8 Aug, ‘23 | 5 PM
                      </p>
                    </div>
                    <Separator className="my-3" />
                    <div className="grid grid-cols-2 gap-4 pb-3">
                      <DrawerMenu
                        content={() => (
                          <div className="p-4">
                            <ScrollArea className="mx-3 grid h-[250px] w-[250px] justify-center">
                              <StatusOffer
                                title="Confirmed"
                                time="26 July, ‘23 | 4:30 PM"
                                className=""
                                color="green"
                              />
                              <StatusOffer
                                title="You rescheduled"
                                time="26 July, ‘23 | 4:30 PM"
                                className=""
                                color="orange"
                              />
                              <StatusOffer
                                title="Requested"
                                time="26 July, ‘23 | 4:30 PM"
                                className=""
                                color="blue"
                              />
                              <StatusOffer
                                title="Owner rescheduled"
                                time="26 July, ‘23 | 4:30 PM"
                                className=""
                                color="orange"
                              />
                              <StatusOffer
                                title="Considering"
                                time="26 July, ‘23 | 4:30 PM"
                                className=""
                                color="dark-green"
                              />
                              <StatusOffer
                                title="Pending confirmation"
                                time="26 July, ‘23 | 4:30 PM"
                                className=""
                                color="yellow"
                              />
                              <StatusOffer
                                title="Owner cancelled"
                                time="26 July, ‘23 | 4:30 PM"
                                className=""
                                color="red"
                              />
                              <StatusOffer
                                title="You cancelled"
                                time="26 July, ‘23 | 4:30 PM"
                                className=""
                                color="red"
                              />
                              <StatusOffer
                                title="Attended"
                                time="26 July, ‘23 | 4:30 PM"
                                className=""
                                color="gray"
                              />
                              <StatusOffer
                                title="Not considering"
                                time="26 July, ‘23 | 4:30 PM"
                                className="hidden"
                                color="dark-gray"
                              />
                            </ScrollArea>
                          </div>
                        )}
                        title="View History"
                        footer={() => <></>}
                      >
                        <Button variant={"outline"} asChild>
                          <Link href={"#"}> View History</Link>
                        </Button>
                      </DrawerMenu>
                      <DrawerMenu
                        content={() => (
                          <div className="p-4">
                            <ScrollArea className="mx-3 h-[250px] w-full">
                              <div className="grid gap-2">
                                <Link
                                  href="/"
                                  className="flex items-center gap-2"
                                >
                                  <div className="rounded-full bg-[#FFAE651F] p-2">
                                    <Icon
                                      name="LuRotateCw"
                                      className="h-4 w-4 stroke-[#FFAE65]"
                                    />
                                  </div>

                                  <span className="text-sm">Reschedule</span>
                                </Link>
                                <Link
                                  href="/"
                                  className="flex items-center gap-2"
                                >
                                  <div className="rounded-full bg-[#FE61611F] p-2">
                                    <Icon
                                      name="LuX"
                                      className="h-4 w-4 stroke-[#FE6161]"
                                    />
                                  </div>
                                  <span className="text-sm">Cancel</span>
                                </Link>
                                <Link
                                  href="/"
                                  className="flex items-center gap-2"
                                >
                                  <div className="rounded-full bg-[#84DF5921] p-2">
                                    <Icon
                                      name="LuCheck"
                                      className="h-4 w-4 stroke-[#84DF59]"
                                    />
                                  </div>
                                  <span className="text-sm">Confirm</span>
                                </Link>
                                <Link
                                  href="/"
                                  className="flex items-center gap-2"
                                >
                                  <div className="rounded-full bg-[#637CFF1F] p-2">
                                    <Icon
                                      name="LuUserSquare"
                                      className="h-4 w-4 stroke-[#637CFF]"
                                    />
                                  </div>
                                  <span className="text-sm">Attended</span>
                                </Link>
                                <Link
                                  href="/"
                                  className="flex items-center gap-2"
                                >
                                  <div className="rounded-full bg-[#FE61611F] p-2">
                                    <Icon
                                      name="LuX"
                                      className="h-4 w-4 stroke-[#FE6161]"
                                    />
                                  </div>
                                  <span className="text-sm">
                                    Not considering
                                  </span>
                                </Link>
                                <Link
                                  href="/"
                                  className="flex items-center gap-2"
                                >
                                  <div className="rounded-full bg-[#84DF5921] p-2">
                                    <Icon
                                      name="LuCheck"
                                      className="h-4 w-4 stroke-[#84DF59]"
                                    />
                                  </div>
                                  <span className="text-sm">Move to offer</span>
                                </Link>
                                <Link
                                  href="/"
                                  className="flex items-center gap-2"
                                >
                                  <div className="rounded-full bg-[#FFDC6245] p-2">
                                    <Icon
                                      name="LuClock"
                                      className="h-4 w-4 stroke-[#D2AA2E]"
                                    />
                                  </div>
                                  <span className="text-sm">Considering</span>
                                </Link>
                              </div>
                            </ScrollArea>
                          </div>
                        )}
                        title="Update Status"
                        footer={() => <></>}
                      >
                        <Button asChild>
                          <Link href={"#"}> Update Status</Link>
                        </Button>
                      </DrawerMenu>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="hidden lg:block">
              <Separator className="my-5" />
              <Table className="w-[1000px]">
                <TableHeader>
                  <TableRow className="border border-[#F3F0F0] bg-[#F3F0F0] text-sm font-semibold text-[#242424]">
                    <TableHead className="w-[20px] border border-[#ddd] py-4 text-sm font-semibold text-[#242424]"></TableHead>
                    <TableHead className="w-[200px] border border-[#ddd] py-4 text-sm font-semibold text-[#242424]">
                      Property name & address
                    </TableHead>
                    <TableHead className="w-[150px] border border-[#ddd] py-4 text-sm font-semibold text-[#242424]">
                      Broker Details
                    </TableHead>
                    <TableHead className="w-[150px] border border-[#ddd] py-4 text-sm font-semibold text-[#242424]">
                      Scheduled for
                    </TableHead>
                    <TableHead className="w-[180px] border border-[#ddd] py-4 text-sm font-semibold text-[#242424]">
                      Status
                    </TableHead>
                    <TableHead className="w-[150px] border border-[#ddd] py-4 text-sm font-semibold text-[#242424]">
                      Remarks
                    </TableHead>
                    <TableHead className="w-[120px] border border-[#ddd] py-4 text-right text-sm font-semibold text-[#242424]">
                      Action
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {visitData.map((rowData, index) => (
                    <ExpandableTableRow key={index} rowData={rowData} />
                  ))}
                </TableBody>
              </Table>
            </div> */}
            <NoData />
          </TabsContent>
        </Tabs>
      </div>
    </Dashboard>
  );
};

export default Visits;
