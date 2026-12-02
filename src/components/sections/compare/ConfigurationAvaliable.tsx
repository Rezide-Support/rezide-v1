"use client";
import React, { Children } from "react";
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
import Home from "../home/Home";
import {
  useAddShortlistMutation,
  useGetListingQuery,
  useGetListingsByIDQuery,
  useGetListingsByListingIDMutation,
  useGetListingsQuery,
  useGetShortlistedQuery,
} from "@/lib/slice/api/listingApiSlice";
import ImageSwitcher from "./ImageSwitcher";
import { ScrollArea } from "@/components/ui/scroll-area";
import Link from "next/link";
import { useGetProjectsByIDQuery } from "@/lib/slice/api/projectApiSlice";
import { removeFromCompare } from "@/lib/slice/compareSlice";
import { toast } from "sonner";
import HeaderImage from "./HeaderImage";
import HeaderProjectImage from "./HeaderProjectImage";
import ProjectConfiguration from "./ProjectConfiguration";
import {
  useGetConfigTypesQuery,
  useGetPartitionLabelsQuery,
} from "@/lib/slice/api/repositoryApiSlice";
import { currencyFormatWithCommas } from "@/utils/currencyFormat";

interface ConfigurationAvaliableProps {
  data?: any;
}

export interface FilteredConfigData {
  name: string;
  data?: {
    projectID: string;
    minArea: number;
    maxArea: number;
    minSale: number;
    maxSale: number;
    minRental: string;
    maxRental: string;
  }[];
}

const normalizeMoneyValue = (value: unknown): string => {
  if (value === null || value === undefined) {
    return "";
  }
  if (typeof value === "number") {
    return Number.isFinite(value) ? String(value) : "";
  }
  if (typeof value === "string") {
    return value.replace(/,/g, "");
  }
  return "";
};

const ConfigurationAvaliable = ({ data }: ConfigurationAvaliableProps) => {
  const [confiView, setConfiView] = React.useState<boolean>(false);

  const { data: labels, isLoading: isLabelLoading } = useGetConfigTypesQuery(
    {}
  );

  const config_one = data[0]?.configuration?.filter((item: any) => {
    const find = labels?.data?.find(
      (label: any) => label.name === item.config_type
    );

    return find;
  });
  const config_two = data[1]?.configuration?.filter((item: any) => {
    const find = labels?.data?.find(
      (label: any) => label.name === item.config_type
    );

    return find;
  });
  const config_three = data[2]?.configuration?.filter((item: any) => {
    const find = labels?.data?.find(
      (label: any) => label.name === item.config_type
    );

    return find;
  });

  let filteredConfigurationData: FilteredConfigData[] = [];
  data &&
    data.length > 0 &&
    data.map((project: any) => {
      project &&
        project?.price_range &&
        project.price_range.length > 0 &&
        project.price_range.map((price_range: any) => {
          const foundIndex = filteredConfigurationData.findIndex(
            (config: FilteredConfigData) => config.name === price_range.name
          );
          if (foundIndex === -1) {
            // Push new data
            filteredConfigurationData.push({
              name: price_range.name,
              data: [
                {
                  projectID: project._id,
                  minArea: price_range.minArea_search,
                  maxArea: price_range.maxArea_search,
                  minSale: price_range.saleMin_search,
                  maxSale: price_range.saleMax_search,
                  minRental: normalizeMoneyValue(price_range.rentalMin),
                  maxRental: normalizeMoneyValue(price_range.rentalMax),
                },
              ],
            });
          } else {
            // Add to existing
            filteredConfigurationData[foundIndex].data?.push({
              projectID: project._id,
              minArea: price_range.minArea_search,
              maxArea: price_range.maxArea_search,
              minSale: price_range.saleMin_search,
              maxSale: price_range.saleMax_search,
              minRental: normalizeMoneyValue(price_range.rentalMin),
              maxRental: normalizeMoneyValue(price_range.rentalMax),
            });
          }
        });
    });

  return (
    <>
      <TableBody>
        <TableRow className="bg-[#eee]">
          <TableCell
            colSpan={4}
            className="border font-semibold uppercase text-black"
          >
            Configuration Available
          </TableCell>
        </TableRow>
        {/* {labels?.data?.map((label: any, index: number) => {
          return (
            <ProjectConfiguration
              key={index}
              label={label.name}
              configOne={config_one}
              configTwo={config_two}
              configThree={config_three}
            />
          );
        })} */}
        {/* <TableRow>
          <TableCell className="border align-baseline">
            "BHK"
          </TableCell>
        </TableRow> */}
        <>
          {filteredConfigurationData &&
            filteredConfigurationData.length > 0 &&
            filteredConfigurationData.map(
              (config: FilteredConfigData, index: number) => {
                return (
                  <TableRow key={index}>
                    <TableCell className="border align-baseline">
                      {config.name || ""}
                    </TableCell>
                    {/* {config?.data &&
                      config.data.length > 0 &&
                      config.data.map((item: any, configItemIndex: number) => { */}
                    {Array.from({ length: 3 }).map((_: any, configItemIndex: number) => {
                      const item = config?.data ? config?.data?.find((item: any) => item.projectID === data[configItemIndex]?._id) : "";
                      if (item) {
                        return (
                          <TableCell className="border align-baseline" key={configItemIndex}>
                            <div className="flex justify-between">
                              <p className="text-gray-400">Area (sqft.)</p>
                              <p>{item?.minArea || ""} - {item?.maxArea || ""}</p>
                            </div><div className="flex justify-between">
                              <p className="text-gray-400">Rental price</p>
                              {
                                item?.minRental && item?.maxRental ? <p>₹ {currencyFormatWithCommas(Number(item.minRental))} - {currencyFormatWithCommas(Number(item.maxRental))}</p> : <p>N/A</p>
                              }
                            </div>
                            <div className="flex justify-between">
                              <p className="text-gray-400">Sale price</p>
                              {
                                item?.minSale && item?.maxSale ? <p>₹ {currencyFormatWithCommas(Number(item.minSale))} - {currencyFormatWithCommas(Number(item.maxSale))}</p> : <p>N/A</p>
                              }
                            </div>
                          </TableCell>
                        )
                      }
                      return <TableCell className="border align-baseline text-center" key={configItemIndex}>Not available</TableCell>
                    })}
                  </TableRow>
                );
              }
            )}
        </>
      </TableBody>
      {/* <TableBody className="">
        <TableRow>
          <TableCell className="border text-center"></TableCell>
          <TableCell className="border text-center">
            {confiView && (
              <div className="flex justify-center">
                <Button
                  variant={"outline"}
                  className="flex items-center rounded-full"
                  onClick={() => setConfiView(!confiView)}
                >
                  <span> {confiView ? "Less More" : "View More"}</span>
                  <Icon
                    name={`${confiView ? "LuChevronUp" : "LuChevronDown"}`}
                    className="ml-1 h-4 w-4"
                  />
                </Button>
              </div>
            )}
          </TableCell>
          <TableCell className="border text-center">
            {confiView && (
              <div className="flex justify-center">
                <Button
                  variant={"outline"}
                  className="flex items-center rounded-full"
                  onClick={() => setConfiView(!confiView)}
                >
                  <span> {confiView ? "Less More" : "View More"}</span>
                  <Icon
                    name={`${confiView ? "LuChevronUp" : "LuChevronDown"}`}
                    className="ml-1 h-4 w-4"
                  />
                </Button>
              </div>
            )}
          </TableCell>
          <TableCell className="border text-center">
            {confiView && (
              <div className="flex justify-center">
                <Button
                  variant={"outline"}
                  className="flex items-center rounded-full"
                  onClick={() => setConfiView(!confiView)}
                >
                  <span> {confiView ? "Less More" : "View More"}</span>
                  <Icon
                    name={`${confiView ? "LuChevronUp" : "LuChevronDown"}`}
                    className="ml-1 h-4 w-4"
                  />
                </Button>
              </div>
            )}
          </TableCell>
        </TableRow>
      </TableBody> */}
    </>
  );
};

export default ConfigurationAvaliable;
