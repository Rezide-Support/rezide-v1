import React from "react";
import { TableBody, TableCell, TableRow } from "@/components/ui/table";
import ImageSwitcher from "./ImageSwitcher";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/elements/Icon";

interface ExternalViewsProps {
  data?: any;
}
const ExternalViews = ({ data }: ExternalViewsProps) => {
  const [isView, setIsView] = React.useState<boolean>(false);
  const [rows, setRows] = React.useState<any[]>([]); // Assuming row data structure
  const tableRef = React.useRef<any>(null);

  const toggleView = () => {
    setIsView(!isView);
  };

  React.useEffect(() => {
    // Hide rows after 5th row
    const table = tableRef.current;
    if (table) {
      const rows = table.querySelectorAll("tr");
      rows.forEach((row: any, index: any) => {
        row.style.display = isView || index < 5 ? "" : "none";
      });
    }
  }, [rows, tableRef, isView]);

  const labels = [
    { label: "Living Room" },
    { label: "Kitchen" },
    { label: "Bedroom 1" },
    { label: "Bedroom 2" },
    { label: "Bedroom 3" },
    { label: "Bedroom 4" },
  ];

  React.useEffect(() => {
    setRows(labels);
  }, []);

  const day_one = data[0]?.images?.ext_view_day?.filter((item: any) => {
    const findImage = labels?.find((label: any) => label.label === item.label);

    return findImage;
  });

  const day_two = data[1]?.images?.ext_view_day?.filter((item: any) => {
    const findImage = labels?.find((label: any) => label.label === item.label);

    return findImage;
  });

  const day_three = data[2]?.images?.ext_view_day?.filter((item: any) => {
    const findImage = labels?.find((label: any) => label.label === item.label);

    return findImage;
  });

  const night_one = data[0]?.images?.ext_view_night?.filter((item: any) => {
    const findImage = labels?.find((label: any) => label.label === item.label);

    return findImage;
  });

  const night_two = data[1]?.images?.ext_view_night?.filter((item: any) => {
    const findImage = labels?.find((label: any) => label.label === item.label);

    return findImage;
  });

  const night_three = data[2]?.images?.ext_view_night?.filter((item: any) => {
    const findImage = labels?.find((label: any) => label.label === item.label);

    return findImage;
  });
  return (
    <>
      {((day_one && day_one[0]) ||
        (day_two && day_two[0]) ||
        (day_three && day_three[0])) && (
        <>
          <TableBody className="" ref={tableRef}>
            <TableRow className="bg-[#eee]">
              <TableCell
                colSpan={4}
                className="border font-semibold uppercase text-black"
              >
                EXTERNAL VIEWS
              </TableCell>
            </TableRow>
            {labels?.map((label: any, index: number) => {
              return (
                <TableRow key={index}>
                  <ImageSwitcher
                    data={data}
                    day_1={day_one}
                    day_2={day_two}
                    day_3={day_three}
                    night_1={night_one}
                    night_2={night_two}
                    night_3={night_three}
                    label={label?.label}
                  />
                </TableRow>
              );
            })}
          </TableBody>
          <TableBody>
            <TableRow>
              <TableCell colSpan={4} className="border text-center">
                <div className="flex justify-center">
                  <Button
                    variant={"outline"}
                    className="flex items-center rounded-full"
                    onClick={toggleView}
                  >
                    <span>{isView ? "View Less" : "View More"}</span>
                    <Icon
                      name={`${isView ? "LuChevronUp" : "LuChevronDown"}`}
                      className="ml-1 h-4 w-4"
                    />
                  </Button>
                </div>
              </TableCell>
            </TableRow>
          </TableBody>
        </>
      )}
    </>
  );
};

export default ExternalViews;
