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
import ConfigurationAvaliable from "./ConfigurationAvaliable";
import PrintButton from "@/components/elements/PrintButton";
import ComparePDFDownloadButton from "@/components/elements/ComparePDFDownloadButton";

export const LocalDate = (value: any) => {
  const date = new Date(value).toLocaleDateString("en-US", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

  return date;
};

function calculateAge(date: Date) {
  // Get the current date and previous date
  // Calculate the difference between the two dates
  // Get the year difference
  // Get the month difference
  // Return the difference in years and months
  const currentDate = new Date();
  const previousDate = new Date(date);
  const days = 1000 * 60 * 60 * 24;

  const diff = Math.abs(currentDate.getTime() - previousDate.getTime());
  const years = Math.floor(diff / (days * 365));
  const months = Math.floor((diff - years * days * 365) / (days * 30));

  return `${years} year${years > 1 ? "s" : ""} ${months} month${months > 1 ? "s" : ""}`;
  // return years > 0
  //   ? `${years} year${years > 1 ? "s" : ""} ${months} month${months > 1 ? "s" : ""}`
  //   : `${months} month${months > 1 ? "s" : ""}`;
}

function formatDate(date: any) {
  if (!date || typeof date.getFullYear !== "function") {
    console.error("Invalid date:", date);
    return ""; // Return an empty string or handle the error appropriately
  }

  const year = date.getFullYear();
  let month = date.getMonth() + 1; // Month is zero-based, so add 1
  if (month < 10) {
    month = "0" + month; // Add leading zero if month is less than 10
  }
  let day = date.getDate();
  if (day < 10) {
    day = "0" + day; // Add leading zero if day is less than 10
  }
  return year + "-" + month + "-" + day;
}

const Project = () => {
  const [projectAmenities, setProjectAmenities] =
    React.useState<boolean>(false);
  const [isPro, setIsPro] = React.useState<boolean>(false);
  const [isCon, setIsCon] = React.useState<boolean>(false);
  const [isProPic, setIsProPic] = React.useState<boolean>(false);
  const [isView, setIsView] = React.useState<boolean>(false);
  const [confiView, setConfiView] = React.useState<boolean>(false);
  const [showAmenityOne, setShowAmenityOne] = React.useState<boolean>(false);
  const [showAmenityTwo, setShowAmenityTwo] = React.useState<boolean>(false);
  const [showAmenityThree, setShowAmenityThree] =
    React.useState<boolean>(false);
  const [scroll, setScroll] = React.useState<boolean>(false);

  const tableRef = React.useRef<HTMLTableElement>(null);

  const dispatch = useAppDispatch();

  const togglAmenityOne = () => {
    setShowAmenityOne(!showAmenityOne);
  };

  const togglAmenityTwo = () => {
    setShowAmenityTwo(!showAmenityTwo);
  };

  const togglAmenityThree = () => {
    setShowAmenityThree(!showAmenityThree);
  };

  const togglePro = () => {
    setIsPro(!isPro);
  };

  const toggleCon = () => {
    setIsCon(!isCon);
  };

  const toggleProPic = () => {
    setIsProPic(!isProPic);
  };

  const toggleView = () => {
    setIsView(!isView);
  };

  //scroll to fixed
  // React.useEffect(() => {
  //   const handleScroll = () => {
  //     const table = tableRef.current;
  //     if (!table) return;

  //     const tableRect = table.getBoundingClientRect();
  //     const header = table.querySelector("thead");
  //     const headerRect = header?.getBoundingClientRect();

  //     if (tableRect.top < 0) {
  //       setScroll(!scroll);
  //       //  header?.classList.add(styles.fixedHeader);
  //       //  header?.setAttribute("style", `top: ${Math.abs(tableRect.top)}px`);
  //     } else {
  //       setScroll(false);
  //       //  header?.classList.remove(styles.fixedHeader);
  //       //  header?.removeAttribute("style");
  //     }
  //   };

  //   window.addEventListener("scroll", handleScroll);
  //   return () => {
  //     window.removeEventListener("scroll", handleScroll);
  //   };
  // }, [scroll]);

  const { userInfo } = useAppSelector((state) => state.auth);

  const projects = useAppSelector((state) => state.compare?.projects);
  const projectIds = projects.map((project: any) => project?._id);

  const { data: projectData } = useGetProjectsByIDQuery({ projectIds });

  const projectInfo: any = {};

  projectData?.data.map((project: any) => {
    projectInfo[project._id] = project;
  });

  let data: any[] = [];

  projectIds.map((project: any) => {
    data.push(projectInfo[project]);
  });

  // data[0] = projectInfo[projects[0]?._id];
  // data[1] = projectInfo[projects[1]?._id];
  // data[2] = projectInfo[projects[2]?._id];

  // const data =
  //   projectData && projectData?.data.length > 0 ? projectData?.data : ``;

  const photosOne =
    data && data[0]?.media?.images.length > 0
      ? data[0]?.media?.images
      : data[0]?.media?.sample_flats.length > 0
        ? data[0]?.media?.sample_flats
        : [];

  const photosTwo =
    data && data[1]?.media?.images.length > 0
      ? data[1]?.media?.images
      : data[1]?.media?.sample_flats.length > 0
        ? data[1]?.media?.sample_flats
        : [];

  const photosThree =
    data && data[2]?.media?.images.length > 0
      ? data[2]?.media?.images
      : data[2]?.media?.sample_flats.length > 0
        ? data[2]?.media?.sample_flats
        : [];

  const amenitiesOne = showAmenityOne
    ? data[0]?.amenities
    : data[0]?.amenities?.slice(0, 5);

  const amenitiesTwo = showAmenityTwo
    ? data[1]?.amenities
    : data[1]?.amenities?.slice(0, 5);

  const amenitiesThree = showAmenityThree
    ? data[2]?.amenities
    : data[2]?.amenities?.slice(0, 5);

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

  const sortProOne = data[0]?.amenities?.toSorted((a: any, b: any) =>
    a?.localeCompare(b)
  );

  const ProOne = projectAmenities ? sortProOne : sortProOne?.slice(0, 5);

  const sortProTwo = data[1]?.amenities?.toSorted((a: any, b: any) =>
    a?.localeCompare(b)
  );

  const ProTwo = projectAmenities ? sortProTwo : sortProTwo?.slice(0, 5);

  const sortProThree = data[2]?.amenities?.toSorted((a: any, b: any) =>
    a?.localeCompare(b)
  );

  const ProThree = projectAmenities ? sortProThree : sortProThree?.slice(0, 5);
  return (
    <Table
      ref={tableRef}
      className="max-h-96 w-full border-collapse overflow-x-auto"
    >
      <TableHeader className="">
        <TableRow>
          <TableHead className={cn("w-1/4 border p-4 text-center")}>
            {/* <PrintButton text="Compare in PDF" /> */}
            <ComparePDFDownloadButton text="Compare in PDF" ids={projectIds} />
          </TableHead>
          <TableHead className={cn("w-1/4 border p-4")}>
            <HeaderProjectImage
              data={data[0]}
              scroll={scroll}
              type="project"
              photos={photosOne[0]}
            />
          </TableHead>
          <TableHead className={cn("w-1/4 border p-4")}>
            <HeaderProjectImage
              data={data[1]}
              scroll={scroll}
              type="project"
              photos={photosTwo[0]}
            />
          </TableHead>
          <TableHead
            className={cn(
              "w-1/4 border p-4",
              `${scroll ? `sticky top-0` : ``}`
            )}
          >
            <HeaderProjectImage
              data={data[2]}
              scroll={scroll}
              type="project"
              photos={photosThree[0]}
            />
          </TableHead>
        </TableRow>
      </TableHeader>
      <TableBody className="">
        <TableRow>
          <TableCell className="border">Developer</TableCell>
          <TableCell className="border">
            {data &&
            data[0] &&
            data[0]?.general_information?.developer_id?.general_information
              ?.developer_name
              ? data[0]?.general_information?.developer_id?.general_information
                  ?.developer_name
              : `-`}
          </TableCell>
          <TableCell className="border">
            {data &&
            data[1] &&
            data[1]?.general_information?.developer_id?.general_information
              ?.developer_name
              ? data[1]?.general_information?.developer_id?.general_information
                  ?.developer_name
              : `-`}
          </TableCell>
          <TableCell className="border">
            {data &&
            data[2] &&
            data[2]?.general_information?.developer_id?.general_information
              ?.developer_name
              ? data[2]?.general_information?.developer_id?.general_information
                  ?.developer_name
              : `-`}
          </TableCell>
        </TableRow>
      </TableBody>
      <TableBody className="">
        <TableRow className="bg-[#eee]">
          <TableCell
            colSpan={4}
            className="border font-semibold uppercase text-black"
          >
            Location
          </TableCell>
        </TableRow>
        <TableRow>
          <TableCell className="border">Region</TableCell>
          <TableCell className="border">
            {data && data[0] && data[0]?.locality_and_address?.address?.region
              ? data[0]?.locality_and_address?.address?.region
              : `-`}
          </TableCell>
          <TableCell className="border">
            {data && data[1] && data[1]?.locality_and_address?.address?.region
              ? data[1]?.locality_and_address?.address?.region
              : `-`}
          </TableCell>
          <TableCell className="border">
            {data && data[2] && data[2]?.locality_and_address?.address?.region
              ? data[2]?.locality_and_address?.address?.region
              : `-`}
          </TableCell>
        </TableRow>
        <TableRow>
          <TableCell className="border">Sub-Region</TableCell>
          <TableCell className="border">
            {data &&
            data[0] &&
            data[0]?.locality_and_address?.address?.sub_region
              ? data[0]?.locality_and_address?.address?.sub_region
              : `-`}
          </TableCell>
          <TableCell className="border">
            {data &&
            data[1] &&
            data[1]?.locality_and_address?.address?.sub_region
              ? data[1]?.locality_and_address?.address?.sub_region
              : `-`}
          </TableCell>
          <TableCell className="border">
            {data &&
            data[2] &&
            data[2]?.locality_and_address?.address?.sub_region
              ? data[2]?.locality_and_address?.address?.sub_region
              : `-`}
          </TableCell>
        </TableRow>
        <TableRow>
          <TableCell className="border">Locality</TableCell>
          <TableCell className="border">
            {data && data[0] && data[0]?.locality_and_address?.address?.locality
              ? data[0]?.locality_and_address?.address?.locality
              : `-`}
          </TableCell>
          <TableCell className="border">
            {data && data[1] && data[1]?.locality_and_address?.address?.locality
              ? data[1]?.locality_and_address?.address?.locality
              : `-`}
          </TableCell>
          <TableCell className="border">
            {data && data[2] && data[2]?.locality_and_address?.address?.locality
              ? data[2]?.locality_and_address?.address?.locality
              : `-`}
          </TableCell>
        </TableRow>
      </TableBody>
      <TableBody>
        <TableRow className="bg-[#eee]">
          <TableCell
            colSpan={4}
            className="border font-semibold uppercase text-black"
          >
            PROPERTY SUMMARY
          </TableCell>
        </TableRow>
        <TableRow>
          <TableCell className="border">Property type</TableCell>
          <TableCell className="border">
            {data && data[0] && data[0]?.general_information?.project_type?.name
              ? data[0]?.general_information?.project_type?.name
              : `-`}
          </TableCell>
          <TableCell className="border">
            {data && data[1] && data[1]?.general_information?.project_type?.name
              ? data[1]?.general_information?.project_type?.name
              : `-`}
          </TableCell>
          <TableCell className="border">
            {data && data[2] && data[2]?.general_information?.project_type?.name
              ? data[2]?.general_information?.project_type?.name
              : `-`}
          </TableCell>
        </TableRow>
        <TableRow>
          <TableCell className="border">Completion Date</TableCell>
          <TableCell className="border">
            {data && data[0] && data[0]?.general_information?.completion_date
              ? LocalDate(data[0]?.general_information?.completion_date)
              : `-`}
          </TableCell>
          <TableCell className="border">
            {data && data[1] && data[1]?.general_information?.completion_date
              ? LocalDate(data[1]?.general_information?.completion_date)
              : `-`}
          </TableCell>
          <TableCell className="border">
            {data && data[2] && data[2]?.general_information?.completion_date
              ? LocalDate(data[2]?.general_information?.completion_date)
              : `-`}
          </TableCell>
        </TableRow>
        <TableRow>
          <TableCell className="border">Age of Project</TableCell>
          <TableCell className="border">
            {data && data[0] && data[0]?.general_information?.completion_date
              ? calculateAge(data[0]?.general_information?.completion_date)
              : `-`}
          </TableCell>
          <TableCell className="border">
            {data && data[1] && data[1]?.general_information?.completion_date
              ? calculateAge(data[1]?.general_information?.completion_date)
              : `-`}
          </TableCell>
          <TableCell className="border">
            {data && data[2] && data[2]?.general_information?.completion_date
              ? calculateAge(data[2]?.general_information?.completion_date)
              : `-`}
          </TableCell>
        </TableRow>
        <TableRow>
          <TableCell className="border">Plot Area</TableCell>
          <TableCell className="border">
            {data && data[0] && data[0]?.general_information?.completion_date
              ? `${data[0]?.general_information?.acres} ${data[0]?.general_information?.plot_area?.name || ""}`
              : `-`}
          </TableCell>
          <TableCell className="border">
            {data && data[1] && data[1]?.general_information?.completion_date
              ? `${data[1]?.general_information?.acres} ${data[1]?.general_information?.plot_area?.name}`
              : `-`}
          </TableCell>
          <TableCell className="border">
            {data && data[2] && data[2]?.general_information?.completion_date
              ? `${data[2]?.general_information?.acres} ${data[2]?.general_information?.plot_area?.name}`
              : `-`}
          </TableCell>
        </TableRow>
        <TableRow>
          <TableCell className="border">No. of Towers</TableCell>
          <TableCell className="border">
            {data && data[0] && data[0]?.general_information?.completion_date
              ? data[0]?.towerCount
              : `-`}
          </TableCell>
          <TableCell className="border">
            {data && data[1] && data[1]?.general_information?.completion_date
              ? data[1]?.towerCount
              : `-`}
          </TableCell>
          <TableCell className="border">
            {data && data[2] && data[2]?.general_information?.completion_date
              ? data[2]?.towerCount
              : `-`}
          </TableCell>
        </TableRow>
        <TableRow>
          <TableCell className="border">Total no. of Apartments</TableCell>
          <TableCell className="border">
            {data && data[0] && data[0]?.general_information?.completion_date
              ? data[0]?.no_units
              : `-`}
          </TableCell>
          <TableCell className="border">
            {data && data[1] && data[1]?.general_information?.completion_date
              ? data[1]?.no_units
              : `-`}
          </TableCell>
          <TableCell className="border">
            {data && data[2] && data[2]?.general_information?.completion_date
              ? data[2]?.no_units
              : `-`}
          </TableCell>
        </TableRow>
      </TableBody>
      <ConfigurationAvaliable data={data} />
      <TableBody className="">
        <TableRow className="bg-[#eee]">
          <TableCell
            colSpan={4}
            className="border font-semibold uppercase text-black"
          >
            PROJECT AMENITIES
          </TableCell>
        </TableRow>
        <TableRow>
          <TableCell className="border"></TableCell>
          <TableCell className="border text-center align-baseline">
            <div className="grid items-start gap-2">
              {ProOne &&
                ProOne?.map((item: any, index: number) => (
                  <div className="flex items-center gap-2" key={index}>
                    <Image
                      src={`https://api.rezide.in/v1/admin/repository/amenities/icon/${item}.svg`}
                      width={20}
                      height={20}
                      alt=""
                      priority
                      crossOrigin="anonymous"
                    />
                    <p className="text-sm font-normal text-[#242424]">{item}</p>
                  </div>
                ))}
            </div>
          </TableCell>
          <TableCell className="border text-center align-baseline">
            <div className="grid gap-2">
              {ProTwo &&
                ProTwo?.map((item: any, index: number) => (
                  <div className="flex items-center gap-2" key={index}>
                    <Image
                      src={`https://api.rezide.in/v1/admin/repository/amenities/icon/${item}.svg`}
                      width={20}
                      height={20}
                      alt=""
                      priority
                      crossOrigin="anonymous"
                    />
                    <p className="text-sm font-normal text-[#242424]">{item}</p>
                  </div>
                ))}
            </div>
          </TableCell>
          <TableCell className="border text-center align-baseline">
            <div className="grid gap-2">
              {ProThree &&
                ProThree?.map((item: any, index: number) => (
                  <div className="flex items-center gap-2" key={index}>
                    <Image
                      src={`https://api.rezide.in/v1/admin/repository/amenities/icon/${item}.svg`}
                      width={20}
                      height={20}
                      alt=""
                      priority
                      crossOrigin="anonymous"
                    />
                    <p className="text-sm font-normal text-[#242424]">{item}</p>
                  </div>
                ))}
            </div>
          </TableCell>
        </TableRow>
      </TableBody>
      <TableBody className="">
        <TableRow>
          <TableCell colSpan={4} className="border text-center">
            {(ProOne || ProTwo || ProThree) && (
              <div className="flex justify-center">
                <Button
                  variant={"outline"}
                  className="flex items-center rounded-full"
                  onClick={() => setProjectAmenities(!projectAmenities)}
                >
                  <span> {projectAmenities ? "Less More" : "View More"}</span>
                  <Icon
                    name={`${projectAmenities ? "LuChevronUp" : "LuChevronDown"}`}
                    className="ml-1 h-4 w-4"
                  />
                </Button>
              </div>
            )}
          </TableCell>
          {/* <TableCell className="border text-center">
            {ProTwo && (
              <div className="flex justify-center">
                <Button
                  variant={"outline"}
                  className="flex items-center rounded-full"
                  onClick={() => setProjectAmenities(!projectAmenities)}
                >
                  <span> {projectAmenities ? "Less More" : "View More"}</span>
                  <Icon
                    name={`${projectAmenities ? "LuChevronUp" : "LuChevronDown"}`}
                    className="ml-1 h-4 w-4"
                  />
                </Button>
              </div>
            )}
          </TableCell>
          <TableCell className="border text-center">
            {ProThree && (
              <div className="flex justify-center">
                <Button
                  variant={"outline"}
                  className="flex items-center rounded-full"
                  onClick={() => setProjectAmenities(!projectAmenities)}
                >
                  <span> {projectAmenities ? "Less More" : "View More"}</span>
                  <Icon
                    name={`${projectAmenities ? "LuChevronUp" : "LuChevronDown"}`}
                    className="ml-1 h-4 w-4"
                  />
                </Button>
              </div>
            )}
          </TableCell> */}
        </TableRow>
      </TableBody>
      <TableBody className="">
        <TableRow>
          <TableCell className="border text-center"></TableCell>
          <TableCell className="border text-center">
            {data && data[0] ? (
              <Button variant={"outline"} className="rounded-full" asChild>
                <Link
                  href={`${data && data[0] && data[0]?._id ? `/project/${data[0]?._id}` : `#`}`}
                  target="_blank"
                >
                  <span>View Details</span>
                  <Icon name="LuArrowRight" className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            ) : (
              `-`
            )}
          </TableCell>
          <TableCell className="border text-center">
            {data && data[1] ? (
              <Button variant={"outline"} className="rounded-full" asChild>
                <Link
                  href={`${data && data[1] && data[1]?._id ? `/project/${data[1]?._id}` : `#`}`}
                  target="_blank"
                >
                  <span>View Details</span>
                  <Icon name="LuArrowRight" className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            ) : (
              `-`
            )}
          </TableCell>
          <TableCell className="border text-center">
            {data && data[2] ? (
              <Button variant={"outline"} className="rounded-full" asChild>
                <Link
                  href={`${data && data[2] && data[2]?._id ? `/project/${data[2]?._id}` : `#`}`}
                  target="_blank"
                >
                  <span>View Details</span>
                  <Icon name="LuArrowRight" className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            ) : (
              `-`
            )}
          </TableCell>
        </TableRow>
      </TableBody>
    </Table>
  );
};

export default Project;
