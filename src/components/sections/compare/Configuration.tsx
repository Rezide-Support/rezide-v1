"use client";
import React from "react";
import { TableCell, TableRow, TableBody } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/elements/Icon";
import { useGetPartitionLabelsQuery } from "@/lib/slice/api/repositoryApiSlice";

interface ConfigurationProps {
  conf_one?: any;
  conf_two?: any;
  conf_three?: any;
  label?: any;
}

const Configuration = ({
  conf_one,
  conf_two,
  conf_three,
  label,
}: ConfigurationProps) => {
  const formatValue = (val: any) => {
    if (val === "-" || val === "" || val === undefined || val === null) return "-";
    const num = Number(val);
    return Number.isFinite(num) ? Math.ceil(num) : String(val);
  };

  return (
    <>
      {(conf_one !== "-" && conf_one !== "" && conf_one !== undefined) ||
      (conf_two !== "-" && conf_two !== "" && conf_two !== undefined) ||
      (conf_three !== "-" && conf_three !== "" && conf_three !== undefined) ? (
        <TableRow>
          <TableCell className="border whitespace-nowrap">{label ? label : ``}</TableCell>
          <TableCell className="border">
            <>
              <span className="whitespace-nowrap">Area</span>
              <Badge
                variant={"secondary"}
                className="ml-2 w-16 justify-center rounded-none p-2 whitespace-nowrap"
              >
                {formatValue(conf_one)}
              </Badge>
            </>
          </TableCell>
          <TableCell className="border">
            <>
              <span className="whitespace-nowrap">Area</span>
              <Badge
                variant={"secondary"}
                className="ml-2 w-16 justify-center rounded-none p-2 whitespace-nowrap"
              >
                {formatValue(conf_two)}
              </Badge>
            </>
          </TableCell>
          <TableCell className="border">
            <>
              <span className="whitespace-nowrap">Area</span>
              <Badge
                variant={"secondary"}
                className="ml-2 w-16 justify-center rounded-none p-2 whitespace-nowrap"
              >
                {formatValue(conf_three)}
              </Badge>
            </>
          </TableCell>
        </TableRow>
      ) : (
        ``
      )}
    </>
  );
};

export default Configuration;
