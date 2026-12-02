"use client";
import React from "react";
import { TableCell, TableRow, TableBody } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/elements/Icon";
import { useGetPartitionLabelsQuery } from "@/lib/slice/api/repositoryApiSlice";
import Configuration from "./Configuration";
import Partitions from "./Partitions";

interface PropertyConfigurationProps {
  data?: any;
}


  const areaTypes: any = {
    total_usable_area: "Usable Area",
    rera_area: "Rera",
    built_up_area: "Build Up",
    carpet_area: "Carpet",
  };
const PropertyConfiguration = ({ data }: PropertyConfigurationProps) => {
  const [isCon, setIsCon] = React.useState<boolean>(false);
  const [rows, setRows] = React.useState<any[]>([]); // Assuming row data structure
  const tableRef = React.useRef<any>(null);

  const toggleCon = () => {
    setIsCon(!isCon);
  };

  React.useEffect(() => {
    // Hide rows after 5th row
    const table = tableRef.current;

    if (table) {
      const rows = table.querySelectorAll("tr");
      rows.forEach((row: any, index: any) => {
        row.style.display = isCon || index < 5 ? "" : "none";
      });
    }
  }, [rows, tableRef, isCon]);

  const { data: labels, isLoading: isLabelLoading } =
    useGetPartitionLabelsQuery({});

  React.useEffect(() => {
    setRows(labels?.data);
  }, [labels?.data]);

  // const data_one =
  //   data[0]?.listing_details?.project?.configuration[0]?.partitions?.filter(
  //     (item: any) => {
  //       const findData = labels?.data?.find(
  //         (label: any) => label.name === item.name
  //       );

  //       return findData;
  //     }
  //   );
  // const data_two =
  //   data[1]?.listing_details?.project?.configuration[0]?.partitions?.filter(
  //     (item: any) => {
  //       const findData = labels?.data?.find(
  //         (label: any) => label.name === item.name
  //       );

  //       return findData;
  //     }
  //   );
  // const data_three =
  //   data[2]?.listing_details?.project?.configuration[0]?.partitions?.filter(
  //     (item: any) => {
  //       const findData = labels?.data?.find(
  //         (label: any) => label.name === item.name
  //       );

  //       return findData;
  //     }
  //   );

  const config_one = data[0]?.listing_details?.project?.configuration?.find(
    (item: any) => {
      // Filter items where layout is "Habitable"
      return item._id === data[0]?.listing_details?.unit_no?.config_id;
    }
  );

  const config_two = data[1]?.listing_details?.project?.configuration?.find(
    (item: any) => {
      // Filter items where layout is "Habitable"
      return item._id === data[1]?.listing_details?.unit_no?.config_id;
    }
  );

  const config_three = data[2]?.listing_details?.project?.configuration?.find(
    (item: any) => {
      // Filter items where layout is "Habitable"
      return item._id === data[2]?.listing_details?.unit_no?.config_id;
    }
  );

  const con_one = config_one && config_one ? config_one : `-`;
  const con_two = config_two && config_two ? config_two : `-`;
  const con_three = config_three && config_three ? config_three : `-`;

  return (
    <>
      <TableBody ref={tableRef}>
        <TableRow className="bg-[#eee]">
          <TableCell
            colSpan={4}
            className="border font-semibold uppercase text-black"
          >
            PROPERTY CONFIGURATION
          </TableCell>
        </TableRow>
        {/* configuration */}

        <Configuration
          label={"Area Type"}
          conf_one={areaTypes[data.length>0?(data[0]?.listing_details?.area_type||"rera_area"):"rera_area"]}
          conf_two={areaTypes[data.length>1?(data[1]?.listing_details?.area_type||"rera_area"):"rera_area"]}
          conf_three={areaTypes[data.length>2?(data[2]?.listing_details?.area_type||"rera_area"):"rera_area"]}
        />
        <Configuration
          label={"Area"}
          conf_one={data.length>0?(data[0]?.listing_details?.area||"0"):"0"}
          conf_two={data.length>1?(data[1]?.listing_details?.area||"0"):"0"}
          conf_three={data.length>2?(data[2]?.listing_details?.area||"0"):"0"}
        />
        {/* <Configuration
          label={"Built up area"}
          conf_one={con_one && con_one?.built_up_area}
          conf_two={con_two && con_two?.built_up_area}
          conf_three={con_three && con_three?.built_up_area}
        />
        <Configuration
          label={"Utility Area"}
          conf_one={con_one && con_one?.utility_area}
          conf_two={con_two && con_two?.utility_area}
          conf_three={con_three && con_three?.utility_area}
        />
        <Configuration
          label={"Balcony Area"}
          conf_one={con_one && con_one?.balcony_area}
          conf_two={con_two && con_two?.balcony_area}
          conf_three={con_three && con_three?.balcony_area}
        />
        <Configuration
          label={"Total Useable Area"}
          conf_one={con_one && con_one?.total_usable_area}
          conf_two={con_two && con_two?.total_usable_area}
          conf_three={con_three && con_three?.total_usable_area}
        />
        <Configuration
          label={"Total Sellable Area"}
          conf_one={con_one && con_one?.total_sellable_area}
          conf_two={con_two && con_two?.total_sellable_area}
          conf_three={con_three && con_three?.total_sellable_area}
        /> */}
        {/* partitions */}
        {labels?.data?.map((label: any, index: number) => {
          return (
            <Partitions
              key={index}
              label={label.name}
              dataOne={con_one && con_one?.partitions}
              dataTwo={con_two && con_two?.partitions}
              dataThree={con_three && con_three?.partitions}
            />
          );
        })}
        {/* <Partitions data={data} /> */}
      </TableBody>
      <TableBody>
        <TableRow>
          <TableCell colSpan={4} className="border text-center">
            <div className="flex justify-center">
              <Button
                variant={"outline"}
                className="flex items-center rounded-full"
                onClick={toggleCon}
              >
                <span>{isCon ? "View Less" : "View More"}</span>
                <Icon
                  name={`${isCon ? "LuChevronUp" : "LuChevronDown"}`}
                  className="ml-1 h-4 w-4"
                />
              </Button>
            </div>
          </TableCell>
        </TableRow>
      </TableBody>
    </>
  );
};

export default PropertyConfiguration;
