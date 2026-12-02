"use client";
import React from "react";
import Image from "next/image";
import Section from "@/components/elements/Section";
import SectionTitle from "@/components/elements/SectionTitle";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Icon } from "@/components/elements/Icon";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";
import { useAppDispatch, useAppSelector } from "@/lib/hooks";
import { usePathname, useRouter } from "next/navigation";
import {
  useAddShortlistMutation,
  useGetListingQuery,
  useGetListingsByIDQuery,
  useGetListingsByListingIDMutation,
  useGetListingsQuery,
  useGetShortlistedQuery,
} from "@/lib/slice/api/listingApiSlice";
import { ScrollArea } from "@/components/ui/scroll-area";
import Link from "next/link";
import { removeFromCompare } from "@/lib/slice/compareSlice";
import { useGetProjectsQuery } from "@/lib/slice/api/projectApiSlice";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
} from "@/components/ui/command";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { toast } from "sonner";
import Photos from "./Photos";
import { useGetPartitionLabelsQuery } from "@/lib/slice/api/repositoryApiSlice";

interface ProjectPhotosProps {
  data?: any;
}

const ProjectPhotos = ({ data }: ProjectPhotosProps) => {
  const [isProPic, setIsProPic] = React.useState<boolean>(false);
  const [rows, setRows] = React.useState<any[]>([]); // Assuming row data structure
  const tableRef = React.useRef<any>(null);

  const toggleProPic = () => {
    setIsProPic(!isProPic);
  };

  React.useEffect(() => {
    // Hide rows after 5th row
    const table = tableRef.current;
    if (table) {
      const rows = table.querySelectorAll("tr");
      rows.forEach((row: any, index: any) => {
        row.style.display = isProPic || index < 5 ? "" : "none";
      });
    }
  }, [rows, tableRef, isProPic]);

  const { data: labels, isLoading: isLabelLoading } =
    useGetPartitionLabelsQuery({});

  React.useEffect(() => {
    setRows(labels?.data);
  }, [labels?.data]);

  const image_one = data[0]?.images?.apartment?.filter((item: any) => {
    const findImage = labels?.data?.find(
      (label: any) => label.name === item.label
    );

    return findImage;
  });

  const image_two = data[1]?.images?.apartment?.filter((item: any) => {
    const findImage = labels?.data?.find(
      (label: any) => label.name === item.label
    );

    return findImage;
  });
  const image_three = data[2]?.images?.apartment?.filter((item: any) => {
    const findImage = labels?.data?.find(
      (label: any) => label.name === item.label
    );

    return findImage;
  });

  return (
    <>
      <TableBody className="" ref={tableRef}>
        <TableRow className="bg-[#eee]">
          <TableCell
            colSpan={4}
            className="border font-semibold uppercase text-black"
          >
            PROPERTY PHOTOS
          </TableCell>
        </TableRow>
        {labels?.data?.map((label: any, index: number) => {
          return (
            <Photos
              data={data}
              key={index}
              label={label.name}
              imageOne={image_one}
              imageTwo={image_two}
              imageThree={image_three}
            />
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
                onClick={toggleProPic}
              >
                <span>{isProPic ? "View Less" : "View More"}</span>
                <Icon
                  name={`${isProPic ? "LuChevronUp" : "LuChevronDown"}`}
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

export default ProjectPhotos;
