"use client";
import React from "react";
import { TableCell, TableRow, TableBody } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/elements/Icon";
import { useGetPartitionLabelsQuery } from "@/lib/slice/api/repositoryApiSlice";

interface ProjectConfigurationProps {
  configOne?: any;
  configTwo?: any;
  configThree?: any;
  label?: any;
}

const ProjectConfiguration = ({
  configOne,
  configTwo,
  configThree,
  label,
}: ProjectConfigurationProps) => {
  const data_one = configOne?.filter(
    (item: any) => item?.config_type === label
  );
  const data_two = configTwo?.filter(
    (item: any) => item?.config_type === label
  );
  const data_three = configThree?.filter(
    (item: any) => item?.config_type === label
  );

  return (
    <>
      {((data_one && data_one[0]) ||
        (data_two && data_two[0]) ||
        (data_three && data_three[0])) && (
        <TableRow>
          <TableCell className="border align-baseline">
            {label ? label : ``}
          </TableCell>
          <TableCell className="border align-baseline">
            {data_one?.map((item: any, index: number) => {
              const area =
                item?.rera_area !== "-"
                  ? item?.rera_area
                  : item?.carpet_area !== "-"
                    ? item?.carpet_area
                    : item?.built_up_area !== "-"
                      ? item?.built_up_area
                      : item?.utility_area;
              return (
                <div className="mb-2 flex items-center gap-2" key={index}>
                  <div>
                    BHK
                    <Badge
                      variant={"secondary"}
                      className="ml-2 w-28 justify-center rounded-none p-2"
                    >
                      {item?.bhk ? item?.bhk : `-`}
                    </Badge>
                  </div>
                  <div>
                    Area
                    <Badge
                      variant={"secondary"}
                      className="ml-2 w-28 justify-center rounded-none p-2"
                    >
                      {area ? Math.ceil(area) + ` sq.ft.` : `-`}
                    </Badge>
                  </div>
                </div>
              );
            })}
          </TableCell>
          <TableCell className="border align-baseline">
            {data_two?.map((item: any, index: number) => {
              const area =
                item?.rera_area !== "-"
                  ? item?.rera_area
                  : item?.carpet_area !== "-"
                    ? item?.carpet_area
                    : item?.built_up_area !== "-"
                      ? item?.built_up_area
                      : item?.utility_area;
              return (
                <div className="mb-2 flex items-center gap-2" key={index}>
                  <div>
                    BHK
                    <Badge
                      variant={"secondary"}
                      className="ml-2 w-28 justify-center rounded-none p-2"
                    >
                      {item?.bhk ? item?.bhk : `-`}
                    </Badge>
                  </div>
                  <div>
                    Area
                    <Badge
                      variant={"secondary"}
                      className="ml-2 w-28 justify-center rounded-none p-2"
                    >
                      {area ? Math.ceil(area) + ` sq.ft.` : `-`}
                    </Badge>
                  </div>
                </div>
              );
            })}
          </TableCell>
          <TableCell className="border align-baseline">
            {data_three?.map((item: any, index: number) => {
              const area =
                item?.rera_area !== "-"
                  ? item?.rera_area
                  : item?.carpet_area !== "-"
                    ? item?.carpet_area
                    : item?.built_up_area !== "-"
                      ? item?.built_up_area
                      : item?.utility_area;
              return (
                <div className="mb-2 flex items-center gap-2" key={index}>
                  <div>
                    BHK
                    <Badge
                      variant={"secondary"}
                      className="ml-2 w-28 justify-center rounded-none p-2"
                    >
                      {item?.bhk ? item?.bhk : `-`}
                    </Badge>
                  </div>
                  <div>
                    Area
                    <Badge
                      variant={"secondary"}
                      className="ml-2 w-28 justify-center rounded-none p-2"
                    >
                      {area ? Math.ceil(area) + ` sq.ft.` : `-`}
                    </Badge>
                  </div>
                </div>
              );
            })}
          </TableCell>
        </TableRow>
      )}
    </>
  );
};

export default ProjectConfiguration;
