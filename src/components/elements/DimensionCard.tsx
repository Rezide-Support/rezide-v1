import React from "react";
import { Card } from "../ui/card";
import { ScrollArea, ScrollBar } from "../ui/scroll-area";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { cn } from "@/lib/utils";
import { toFixedFormat } from "@/utils/helpers";

interface DimensionCardProps {
  className?: string;
  data?: any;
  configuration?: any;
}

const DimensionCard = ({
  data,
  configuration,
  className,
}: DimensionCardProps) => {
  return (
    <>
      <Card
        className={cn(
          "mt-3 rounded-xl border-none shadow-md before:blur-3xl lg:h-[666px] lg:rounded-none lg:border lg:border-[#BDBDBD] lg:shadow-none",
          className
        )}
      >
        <ScrollArea className="w-auto lg:h-full lg:w-auto">
          {/* <Table className="m-auto w-full border-collapse overflow-x-auto border border-[#F3F0F0] md:w-full">
            <TableHeader>
              <TableRow>
                <TableHead className="border border-[#F3F0F0] bg-[#FAFAF9] text-xs font-semibold text-[#242424] lg:text-sm">
                  Room
                </TableHead>
                <TableHead className="border border-[#F3F0F0] bg-[#FAFAF9] text-center text-xs font-semibold text-[#242424] lg:text-sm">
                  Length (ft.)
                </TableHead>
                <TableHead className="border border-[#F3F0F0] bg-[#FAFAF9] text-center text-xs font-semibold text-[#242424] lg:text-sm">
                  Breadth (ft.)
                </TableHead>
                <TableHead className="border border-[#F3F0F0] bg-[#FAFAF9] text-center text-xs font-semibold text-[#242424] lg:text-sm">
                  Area (sq. ft.)
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {configuration &&
              configuration?.layout === "Habitable" &&
              configuration?.partitions.length > 0 ? (
                configuration?.partitions.map((partition: any) => (
                  <TableRow
                    className="border-b border-[#F3F0F0]"
                    key={partition?._id}
                  >
                    <TableCell className="py-4 text-xs font-normal text-[#242424]">
                      {partition?.name}
                    </TableCell>
                    <TableCell className="text-center text-xs font-semibold text-[#242424]">
                      {partition?.length ? partition?.length : ``}
                    </TableCell>
                    <TableCell className="text-center text-xs font-semibold text-[#242424]">
                      {partition?.breadth ? partition?.breadth : ``}
                    </TableCell>
                    <TableCell className="text-center text-xs font-semibold text-[#242424]">
                      {partition?.TotalArea
                        ? (partition?.TotalArea).toFixed(2)
                        : ``}
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow className="border-b border-[#F3F0F0]">
                  <TableCell
                    colSpan={4}
                    className="py-4 text-center text-xs font-normal text-[#242424] lg:text-sm"
                  >
                    No Dimension found
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table> */}
          <div className="grid grid-cols-2 gap-2 p-0 md:grid-cols-3 md:p-4 lg:grid-cols-4 ">
                            {
                              configuration &&
                              configuration?.layout === "Habitable" &&
                              configuration?.partitions.length > 0 && configuration?.partitions.map((partition: any, partition_index: number) => (
                                <div
                                  className="rounded-xl border border-gray-300 px-4 py-2 md:w-auto"
                                  key={partition_index}
                                >
                                  <p className="text-xs font-semibold text-black md:text-sm">
                                    {partition.name}
                                  </p>
                                  <p className="text-xs text-gray-400">
                                    {partition.length}&quot; x{" "}
                                    {partition.breadth}
                                    &quot;
                                  </p>
                                  <p className="text-xs text-gray-400">
                                    {toFixedFormat(partition.TotalArea ?? partition.total_area)} sq.ft.
                                    Area
                                  </p>
                                </div>
                              ))
                            }
                            
                            {/* {plan.partitions?.map((partition: any, index: number) => {
                              return (
                                <>
                                  {plan.combined && partition.length > 0 ? (
                                    <div
                                      className="rounded-xl border border-gray-300 px-4 py-2 md:w-auto"
                                      key={index}
                                    >
                                      <p className="text-xs font-semibold text-black md:text-sm">
                                        {partition[index].name}
                                      </p>
                                      <p className="text-xs text-gray-400">
                                        {partition[index].length}&quot; x{" "}
                                        {partition[index].breadth}
                                        &quot;
                                      </p>
                                      <p className="text-xs text-gray-400">
                                        {toFixedFormat(partition[index].TotalArea)} sq.ft.
                                        Area
                                      </p>
                                    </div>
                                  ) : (
                                    <div
                                      className="rounded-xl border border-gray-300 px-4 py-2 md:w-auto"
                                      key={index}
                                    >
                                      <p className="text-xs font-semibold text-black md:text-sm">
                                        {partition.name}
                                      </p>
                                      <p className="text-xs text-gray-400">
                                        {partition.length}&quot; x {partition.breadth}
                                        &quot;
                                      </p>
                                      <p className="text-xs text-gray-400">
                                        {toFixedFormat(partition.TotalArea)} sq.ft. Area
                                      </p>
                                    </div>
                                  )}
                                </>
                              );
                            })} */}
                          </div>
          <ScrollBar orientation="horizontal" />
        </ScrollArea>
      </Card>
    </>
  );
};

export default DimensionCard;
