"use client";
import React from "react";
import { TableCell, TableRow } from "@/components/ui/table";
import { Icon } from "./Icon";
import { cn } from "@/lib/utils";
import { Badge } from "../ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "../ui/button";
import Link from "next/link";
import { Card } from "../ui/card";
import { ListingCard } from "./ListingCard";
import { ScrollArea } from "../ui/scroll-area";
import StatusOffer from "./StatusOffer";
import { rentData } from "@/data/Data";
import { ListingCard2 } from "./ListingCard2";

const ExpandableTableRow = ({ rowData }: { rowData?: any }) => {
  const [isExpanded, setIsExpanded] = React.useState(false);

  const toggleRow = () => {
    setIsExpanded(!isExpanded);
  };
  return (
    <>
      <TableRow className="border border-[#F3F0F0]" onClick={toggleRow}>
        {rowData.map((cellData: any, index: number) => (
          <>
            <TableCell className="border border-[#F3F0F0] py-4">
              <Icon name={`${isExpanded ? "LuChevronUp" : "LuChevronDown"}`} />
            </TableCell>
            <TableCell className="border border-[#F3F0F0] py-4" key={index}>
              {cellData.name}
            </TableCell>
            <TableCell className="border border-[#F3F0F0] py-4" key={index}>
              {cellData.broker_name}
              <br />
              <span className="text-xs text-[#6D6D6D]">
                {cellData.broker_phone}
              </span>
            </TableCell>
            <TableCell className="border border-[#F3F0F0] py-4" key={index}>
              {cellData.broker_name}
              <br />
              <span className="text-xs text-[#6D6D6D]">
                {cellData.broker_phone}
              </span>
            </TableCell>
            <TableCell className="border border-[#F3F0F0] py-4">
              <Badge
                className={cn(
                  "bg-blue rounded-full",
                  cellData.status === "Requested" ? "bg-blue" : "bg-orange"
                )}
              >
                {cellData.status}
              </Badge>
            </TableCell>
            <TableCell className="border border-[#F3F0F0]">
              {cellData.remarks}
            </TableCell>
            <TableCell className=" border border-[#F3F0F0] text-right">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="border-none">
                    <Icon name="LuEllipsis" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-56">
                  <DropdownMenuLabel className="text-xs">
                    VISIT ACTION
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuGroup>
                    <DropdownMenuItem className="text-xs">
                      <Link href="/" className="flex items-center gap-2">
                        <div className="rounded-full bg-[#FFAE651F] p-2">
                          <Icon
                            name="LuRotateCw"
                            className="h-4 w-4 stroke-[#FFAE65]"
                          />
                        </div>

                        <span>Reschedule</span>
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem className="text-xs">
                      <Link href="/" className="flex items-center gap-2">
                        <div className="rounded-full bg-[#FE61611F] p-2">
                          <Icon
                            name="LuX"
                            className="h-4 w-4 stroke-[#FE6161]"
                          />
                        </div>
                        <span>Cancel</span>
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem className="text-xs">
                      <Link href="/" className="flex items-center gap-2">
                        <div className="rounded-full bg-[#84DF5921] p-2">
                          <Icon
                            name="LuCheck"
                            className="h-4 w-4 stroke-[#84DF59]"
                          />
                        </div>
                        <span>Confirm</span>
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem className="text-xs">
                      <Link href="/" className="flex items-center gap-2">
                        <div className="rounded-full bg-[#637CFF1F] p-2">
                          <Icon
                            name="LuSquareUser"
                            className="h-4 w-4 stroke-[#637CFF]"
                          />
                        </div>
                        <span>Attended</span>
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem className="text-xs">
                      <Link href="/" className="flex items-center gap-2">
                        <div className="rounded-full bg-[#FE61611F] p-2">
                          <Icon
                            name="LuX"
                            className="h-4 w-4 stroke-[#FE6161]"
                          />
                        </div>
                        <span>Not considering</span>
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem className="text-xs">
                      <Link href="/" className="flex items-center gap-2">
                        <div className="rounded-full bg-[#84DF5921] p-2">
                          <Icon
                            name="LuCheck"
                            className="h-4 w-4 stroke-[#84DF59]"
                          />
                        </div>
                        <span>Move to offer</span>
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem className="text-xs">
                      <Link href="/" className="flex items-center gap-2">
                        <div className="rounded-full bg-[#FFDC6245] p-2">
                          <Icon
                            name="LuClock"
                            className="h-4 w-4 stroke-[#D2AA2E]"
                          />
                        </div>
                        <span>Considering</span>
                      </Link>
                    </DropdownMenuItem>
                  </DropdownMenuGroup>
                </DropdownMenuContent>
              </DropdownMenu>
            </TableCell>
          </>
        ))}
      </TableRow>

      <TableRow className={cn("contents border border-[#F3F0F0]")}>
        <TableCell className=" p-0" colSpan={7}>
          <div
            className={cn(
              "grid grid-rows-[0fr] overflow-hidden px-2 py-0 transition-all duration-200",
              isExpanded && "grid-rows-[1fr] py-2"
            )}
          >
            <div className="overflow-hidden">
              <Card className="m-2 grid grid-cols-2 gap-4 bg-[#FAFAF9] p-3">
                <div>
                  <ListingCard2 listing={""} isLoading={""} show={true} />
                </div>
                <div className="grid items-center justify-center">
                  <div className="mx-3 my-3 h-[300px]">
                    <ScrollArea className="mx-3 grid h-[300px] w-[300px] justify-center">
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
                </div>
              </Card>
            </div>
          </div>
        </TableCell>
      </TableRow>
    </>
  );
};

export default ExpandableTableRow;
