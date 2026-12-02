"use client";
import React from "react";
import { TableCell, TableRow, TableBody } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/elements/Icon";
import { useGetPartitionLabelsQuery } from "@/lib/slice/api/repositoryApiSlice";

interface PartitionsProps {
  label?: string;
  dataOne?: any;
  dataTwo?: any;
  dataThree?: any;
}

const Partitions = ({
  label,
  dataOne,
  dataTwo,
  dataThree,
}: PartitionsProps) => {
  const data_one =
    dataOne && dataOne?.filter((item: any) => item?.name === label);
  const data_two =
    dataTwo && dataTwo?.filter((item: any) => item?.name === label);
  const data_three =
    dataThree && dataThree?.filter((item: any) => item?.name === label);

  return (
    <>
      {((data_one && data_one[0]) ||
        (data_two && data_two[0]) ||
        (data_three && data_three[0])) && (
        <TableRow>
          <TableCell className="border">{label ? label : ``}</TableCell>
          <TableCell className="border">
            <div className="flex gap-2">
              <div>
                L
                <Badge
                  variant={"secondary"}
                  className="ml-2 w-16 justify-center rounded-none p-2"
                >
                  {data_one &&
                  data_one[0]?.length !== "-" &&
                  data_one[0]?.length !== "" &&
                  data_one[0]?.length !== undefined
                    ? Math.ceil(data_one[0]?.length)
                    : "-"}
                </Badge>
              </div>
              <div>
                B
                <Badge
                  variant={"secondary"}
                  className="ml-2 w-16 justify-center rounded-none p-2"
                >
                  {data_one &&
                  data_one[0]?.breadth !== "-" &&
                  data_one[0]?.breadth !== "" &&
                  data_one[0]?.breadth !== undefined
                    ? Math.ceil(data_one[0]?.breadth)
                    : "-"}
                </Badge>
              </div>
              <div>
                Area
                <Badge
                  variant={"secondary"}
                  className="ml-2 w-16 justify-center rounded-none p-2"
                >
                  {data_one &&
                  data_one[0]?.TotalArea !== "-" &&
                  data_one[0]?.TotalArea !== "" &&
                  data_one[0]?.TotalArea !== undefined
                    ? Math.ceil(data_one[0]?.TotalArea)
                    : "-"}
                </Badge>
              </div>
            </div>
          </TableCell>
          <TableCell className="border">
            <div className="flex gap-2">
              <div>
                L
                <Badge
                  variant={"secondary"}
                  className="ml-2 w-16 justify-center rounded-none p-2"
                >
                  {data_two &&
                  data_two[0]?.length !== "-" &&
                  data_two[0]?.length !== "" &&
                  data_two[0]?.length !== undefined
                    ? Math.ceil(data_two[0]?.length)
                    : "-"}
                </Badge>
              </div>
              <div>
                B
                <Badge
                  variant={"secondary"}
                  className="ml-2 w-16 justify-center rounded-none p-2"
                >
                  {data_two &&
                  data_two &&
                  data_two[0]?.breadth !== "-" &&
                  data_two[0]?.breadth !== "" &&
                  data_two[0]?.breadth !== undefined
                    ? Math.ceil(data_two[0]?.breadth)
                    : "-"}
                </Badge>
              </div>
              <div>
                Area
                <Badge
                  variant={"secondary"}
                  className="ml-2 w-16 justify-center rounded-none p-2"
                >
                  {data_two &&
                  data_two[0]?.TotalArea !== "-" &&
                  data_two[0]?.TotalArea !== "" &&
                  data_two[0]?.TotalArea !== undefined
                    ? Math.ceil(data_two[0]?.TotalArea)
                    : "-"}
                </Badge>
              </div>
            </div>
          </TableCell>
          <TableCell className="border">
            <div className="flex gap-2">
              <div>
                L
                <Badge
                  variant={"secondary"}
                  className="ml-2 w-16 justify-center rounded-none p-2"
                >
                  {data_three &&
                  data_three[0]?.length !== "-" &&
                  data_three[0]?.length !== "" &&
                  data_three[0]?.length !== undefined
                    ? Math.ceil(data_three[0]?.length)
                    : "-"}
                </Badge>
              </div>
              <div>
                B
                <Badge
                  variant={"secondary"}
                  className="ml-2 w-16 justify-center rounded-none p-2"
                >
                  {data_three &&
                  data_three[0]?.breadth !== "-" &&
                  data_three[0]?.breadth !== "" &&
                  data_three[0]?.breadth !== undefined
                    ? Math.ceil(data_three[0]?.breadth)
                    : "-"}
                </Badge>
              </div>
              <div>
                Area
                <Badge
                  variant={"secondary"}
                  className="ml-2 w-16 justify-center rounded-none p-2"
                >
                  {data_three &&
                  data_three[0]?.TotalArea !== "-" &&
                  data_three[0]?.TotalArea !== "" &&
                  data_three[0]?.TotalArea !== undefined
                    ? Math.ceil(data_three[0]?.TotalArea)
                    : "-"}
                </Badge>
              </div>
            </div>
          </TableCell>
        </TableRow>
      )}
    </>
  );
};

export default Partitions;
