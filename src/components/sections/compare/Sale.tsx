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
import PropertyConfiguration from "./PropertyConfiguration";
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
import HeaderImage from "./HeaderImage";
import ProjectPhotos from "./sale/ProjectPhotos";
import PrintButton from "@/components/elements/PrintButton";
import ExternalViews from "./ExternalViews";

// export const getNumberFromString = (value: any) => {
//   const text = `${value}`;
//   const matches = text.match(/\d+/); // Extracts numbers from the string

//   if (matches && matches.length > 0) {
//     const number = parseInt(matches[0], 10); // Parses the first number found
//     return number;
//   } else {
//     return null; // No number found in the string
//   }
// };

function addPrefixIfSingleChar(value: any) {
  if (typeof value === "string" && value.length === 1) {
    return "Tower " + value;
  } else {
    return value;
  }
}

const getPriceValue = (...values: any[]) => {
  let zeroValue: number | undefined;
  for (const value of values) {
    if (value === null || value === undefined || value === "") continue;
    const numericValue = Number(value);
    if (!Number.isFinite(numericValue)) {
      continue;
    }
    if (numericValue > 0) {
      return numericValue;
    }
    if (numericValue === 0 && zeroValue === undefined) {
      zeroValue = 0;
    }
  }
  return zeroValue;
};

const formatListingPrice = (...values: any[]) => {
  const price = getPriceValue(...values);
  return price !== undefined ? price.toLocaleString("en-IN") : "-";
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
}

const Sale = ({ projectHide }: { projectHide?: boolean }) => {
  const [isPro, setIsPro] = React.useState<boolean>(false);
  const [isCon, setIsCon] = React.useState<boolean>(false);
  const [isView, setIsView] = React.useState<boolean>(false);
  const [furnishingAmenities, setFurnishingAmenities] =
    React.useState<boolean>(false);
  const [apartmentAmenities, setApartmentAmenities] =
    React.useState<boolean>(false);
  const [projectAmenities, setProjectAmenities] =
    React.useState<boolean>(false);
  const [project, setProject] = React.useState("");
  const [saleData, setSaleData] = React.useState<any[]>([]);
  const [open, setOpen] = React.useState(false);
  const [value, setValue] = React.useState("");
  const [scroll, setScroll] = React.useState<boolean>(false);
  const { userInfo } = useAppSelector((state) => state.auth);
  const tableRef = React.useRef<HTMLTableElement>(null);

  //scroll to fixed
  React.useEffect(() => {
    const handleScroll = () => {
      const table = tableRef.current;
      if (!table) return;

      const tableRect = table.getBoundingClientRect();
      const header = table.querySelector("thead");
      const headerRect = header?.getBoundingClientRect();

      if (tableRect.top < 0) {
        setScroll(!scroll);
        // header?.classList.add(`sticky top: ${Math.abs(tableRect.top)}px`);
      } else {
        setScroll(false);
        // header?.classList.remove(`sticky top: ${Math.abs(tableRect.top)}px`);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const dispatch = useAppDispatch();

  const togglePro = () => {
    setIsPro(!isPro);
  };

  const toggleCon = () => {
    setIsCon(!isCon);
  };

  const toggleView = () => {
    setIsView(!isView);
  };

  const listings = useAppSelector((state) => state.compare?.listings);

  const resales = listings
    ?.filter(
      (listing: any) =>
        listing?.property_purpose === "sale" ||
        listing?.propertyPurpose === "sale"
    )
    .map((listing: any) => listing._id);

  const filterData = {
    listingIds: resales,
  };

  const { data: listingData } = useGetListingsByIDQuery(filterData);

  const listingInfo: any = {};

  listingData?.data.map((listing: any) => {
    listingInfo[listing._id] = listing;
  });

  let data: any[] = [];

  resales.map((listingId: any) => {
    data.push(listingInfo[listingId]);
  });

  // data[0] = listingInfo[resales[0]];
  // data[1] = listingInfo[resales[1]];
  // data[2] = listingInfo[resales[2]];

  // const data =
  //   listingData && listingData?.data.length > 0 ? listingData?.data : ``;

  const photosOne =
    data && data[0]?.images?.apartment.length > 0
      ? data[0]?.images?.apartment
      : data[0]?.listing_details?.project?.media?.sample_flats.length > 0
        ? data[0]?.listing_details?.project?.media?.sample_flats
        : data[0]?.listing_details?.project?.media?.images.length > 0
          ? data[0]?.listing_details?.project?.media?.images
          : [];

  const photosTwo =
    data && data[1]?.images?.apartment.length > 0
      ? data[1]?.images?.apartment
      : data[1]?.listing_details?.project?.media?.sample_flats.length > 0
        ? data[1]?.listing_details?.project?.media?.sample_flats
        : data[1]?.listing_details?.project?.media?.images.length > 0
          ? data[1]?.listing_details?.project?.media?.images
          : [];

  const photosThree =
    data && data[2]?.images?.apartment.length > 0
      ? data[2]?.images?.apartment
      : data[2]?.listing_details?.project?.media?.sample_flats.length > 0
        ? data[2]?.listing_details?.project?.media?.sample_flats
        : data[2]?.listing_details?.project?.media?.images.length > 0
          ? data[2]?.listing_details?.project?.media?.images
          : [];

  //day images
  const day_living_Area_one =
    data &&
    data[0]?.images?.ext_view_day?.filter(
      (item: any) => item?.label === "Living Area"
    );

  const day_living_Area_two =
    data &&
    data[1]?.images?.ext_view_day?.filter(
      (item: any) => item?.label === "Living Area"
    );

  const day_living_Area_three =
    data &&
    data[2]?.images?.ext_view_day?.filter(
      (item: any) => item?.label === "Living Area"
    );

  const day_kitchen_one =
    data &&
    data[0]?.images?.ext_view_day?.filter(
      (item: any) => item?.label === "Kitchen"
    );

  const day_kitchen_two =
    data &&
    data[1]?.images?.ext_view_day?.filter(
      (item: any) => item?.label === "Kitchen"
    );

  const day_kitchen_three =
    data &&
    data[2]?.images?.ext_view_day?.filter(
      (item: any) => item?.label === "Kitchen"
    );

  const day_laundary_room_one =
    data &&
    data[0]?.images?.ext_view_day?.filter(
      (item: any) => item?.label === "Laundry Room"
    );

  const day_laundary_room_two =
    data &&
    data[1]?.images?.ext_view_day?.filter(
      (item: any) => item?.label === "Laundry Room"
    );

  const day_laundary_room_three =
    data &&
    data[2]?.images?.ext_view_day?.filter(
      (item: any) => item?.label === "Laundry Room"
    );

  const day_dining_area_one =
    data &&
    data[0]?.images?.ext_view_day?.filter(
      (item: any) => item?.label === "Dining Area"
    );

  const day_dining_area_two =
    data &&
    data[1]?.images?.ext_view_day?.filter(
      (item: any) => item?.label === "Dining Area"
    );

  const day_dining_area_three =
    data &&
    data[2]?.images?.ext_view_day?.filter(
      (item: any) => item?.label === "Dining Area"
    );

  const day_living_area_balcony_one =
    data &&
    data[0]?.images?.ext_view_day?.filter(
      (item: any) => item?.label === "Living Area Balcony"
    );

  const day_living_area_balcony_two =
    data &&
    data[1]?.images?.ext_view_day?.filter(
      (item: any) => item?.label === "Living Area Balcony"
    );

  const day_living_area_balcony_three =
    data &&
    data[2]?.images?.ext_view_day?.filter(
      (item: any) => item?.label === "Living Area Balcony"
    );

  const day_entrance_lobby_one =
    data &&
    data[0]?.images?.ext_view_day?.filter(
      (item: any) => item?.label === "Entrance Lobby"
    );

  const day_entrance_lobby_two =
    data &&
    data[1]?.images?.ext_view_day?.filter(
      (item: any) => item?.label === "Entrance Lobby"
    );

  const day_entrance_lobby_three =
    data &&
    data[2]?.images?.ext_view_day?.filter(
      (item: any) => item?.label === "Entrance Lobby"
    );

  const day_bedroom_1_one =
    data &&
    data[0]?.images?.ext_view_day?.filter(
      (item: any) => item?.label === "Bedroom 1"
    );

  const day_bedroom_1_two =
    data &&
    data[1]?.images?.ext_view_day?.filter(
      (item: any) => item?.label === "Bedroom 1"
    );

  const day_bedroom_1_three =
    data &&
    data[2]?.images?.ext_view_day?.filter(
      (item: any) => item?.label === "Bedroom 1"
    );

  const day_bedroom_2_one =
    data &&
    data[0]?.images?.ext_view_day?.filter(
      (item: any) => item?.label === "Bedroom 2"
    );

  const day_bedroom_2_two =
    data &&
    data[1]?.images?.ext_view_day?.filter(
      (item: any) => item?.label === "Bedroom 2"
    );

  const day_bedroom_2_three =
    data &&
    data[2]?.images?.ext_view_day?.filter(
      (item: any) => item?.label === "Bedroom 2"
    );

  const day_bedroom_3_one =
    data &&
    data[0]?.images?.ext_view_day?.filter(
      (item: any) => item?.label === "Bedroom 3"
    );

  const day_bedroom_3_two =
    data &&
    data[1]?.images?.ext_view_day?.filter(
      (item: any) => item?.label === "Bedroom 3"
    );

  const day_bedroom_3_three =
    data &&
    data[2]?.images?.ext_view_day?.filter(
      (item: any) => item?.label === "Bedroom 3"
    );

  const day_bedroom_4_one =
    data &&
    data[0]?.images?.ext_view_day?.filter(
      (item: any) => item?.label === "Bedroom 4"
    );

  const day_bedroom_4_two =
    data &&
    data[1]?.images?.ext_view_day?.filter(
      (item: any) => item?.label === "Bedroom 4"
    );

  const day_bedroom_4_three =
    data &&
    data[2]?.images?.ext_view_day?.filter(
      (item: any) => item?.label === "Bedroom 4"
    );

  //night images
  const night_living_Area_one =
    data &&
    data[0]?.images?.ext_view_day?.filter(
      (item: any) => item?.label === "Living Area"
    );

  const night_living_Area_two =
    data &&
    data[1]?.images?.ext_view_day?.filter(
      (item: any) => item?.label === "Living Area"
    );

  const night_living_Area_three =
    data &&
    data[2]?.images?.ext_view_day?.filter(
      (item: any) => item?.label === "Living Area"
    );

  const night_kitchen_one =
    data &&
    data[0]?.images?.ext_view_day?.filter(
      (item: any) => item?.label === "Kitchen"
    );

  const night_kitchen_two =
    data &&
    data[1]?.images?.ext_view_day?.filter(
      (item: any) => item?.label === "Kitchen"
    );

  const night_kitchen_three =
    data &&
    data[2]?.images?.ext_view_day?.filter(
      (item: any) => item?.label === "Kitchen"
    );

  const night_laundary_room_one =
    data &&
    data[0]?.images?.ext_view_day?.filter(
      (item: any) => item?.label === "Laundry Room"
    );

  const night_laundary_room_two =
    data &&
    data[1]?.images?.ext_view_day?.filter(
      (item: any) => item?.label === "Laundry Room"
    );

  const night_laundary_room_three =
    data &&
    data[2]?.images?.ext_view_day?.filter(
      (item: any) => item?.label === "Laundry Room"
    );

  const night_dining_area_one =
    data &&
    data[0]?.images?.ext_view_day?.filter(
      (item: any) => item?.label === "Dining Area"
    );

  const night_dining_area_two =
    data &&
    data[1]?.images?.ext_view_day?.filter(
      (item: any) => item?.label === "Dining Area"
    );

  const night_dining_area_three =
    data &&
    data[2]?.images?.ext_view_day?.filter(
      (item: any) => item?.label === "Dining Area"
    );

  const night_living_area_balcony_one =
    data &&
    data[0]?.images?.ext_view_day?.filter(
      (item: any) => item?.label === "Living Area Balcony"
    );

  const night_living_area_balcony_two =
    data &&
    data[1]?.images?.ext_view_day?.filter(
      (item: any) => item?.label === "Living Area Balcony"
    );

  const night_living_area_balcony_three =
    data &&
    data[2]?.images?.ext_view_day?.filter(
      (item: any) => item?.label === "Living Area Balcony"
    );

  const night_entrance_lobby_one =
    data &&
    data[0]?.images?.ext_view_day?.filter(
      (item: any) => item?.label === "Entrance Lobby"
    );

  const night_entrance_lobby_two =
    data &&
    data[1]?.images?.ext_view_day?.filter(
      (item: any) => item?.label === "Entrance Lobby"
    );

  const night_entrance_lobby_three =
    data &&
    data[2]?.images?.ext_view_day?.filter(
      (item: any) => item?.label === "Entrance Lobby"
    );

  const night_bedroom_1_one =
    data &&
    data[0]?.images?.ext_view_day?.filter(
      (item: any) => item?.label === "Bedroom 1"
    );

  const night_bedroom_1_two =
    data &&
    data[1]?.images?.ext_view_day?.filter(
      (item: any) => item?.label === "Bedroom 1"
    );

  const night_bedroom_1_three =
    data &&
    data[2]?.images?.ext_view_day?.filter(
      (item: any) => item?.label === "Bedroom 1"
    );

  const night_bedroom_2_one =
    data &&
    data[0]?.images?.ext_view_day?.filter(
      (item: any) => item?.label === "Bedroom 2"
    );

  const night_bedroom_2_two =
    data &&
    data[1]?.images?.ext_view_day?.filter(
      (item: any) => item?.label === "Bedroom 2"
    );

  const night_bedroom_2_three =
    data &&
    data[2]?.images?.ext_view_day?.filter(
      (item: any) => item?.label === "Bedroom 2"
    );

  const night_bedroom_3_one =
    data &&
    data[0]?.images?.ext_view_day?.filter(
      (item: any) => item?.label === "Bedroom 3"
    );

  const night_bedroom_3_two =
    data &&
    data[1]?.images?.ext_view_day?.filter(
      (item: any) => item?.label === "Bedroom 3"
    );

  const night_bedroom_3_three =
    data &&
    data[2]?.images?.ext_view_day?.filter(
      (item: any) => item?.label === "Bedroom 3"
    );

  const night_bedroom_4_one =
    data &&
    data[0]?.images?.ext_view_day?.filter(
      (item: any) => item?.label === "Bedroom 4"
    );

  const night_bedroom_4_two =
    data &&
    data[1]?.images?.ext_view_day?.filter(
      (item: any) => item?.label === "Bedroom 4"
    );

  const night_bedroom_4_three =
    data &&
    data[2]?.images?.ext_view_day?.filter(
      (item: any) => item?.label === "Bedroom 4"
    );

  const sortFurOne = data[0]?.furnishingAmenities?.toSorted((a: any, b: any) =>
    a?.localeCompare(b)
  );

  const FurOne = furnishingAmenities ? sortFurOne : sortFurOne?.slice(0, 5);

  const sortFurTwo = data[1]?.furnishingAmenities?.toSorted((a: any, b: any) =>
    a?.localeCompare(b)
  );

  const FurTwo = furnishingAmenities ? sortFurTwo : sortFurTwo?.slice(0, 5);

  const sortFurThree = data[2]?.furnishingAmenities?.toSorted(
    (a: any, b: any) => a?.localeCompare(b)
  );

  const FurThree = furnishingAmenities
    ? sortFurThree
    : sortFurThree?.slice(0, 5);

  const sortAprOne = data[0]?.apartmentAmenities?.toSorted((a: any, b: any) =>
    a?.localeCompare(b)
  );

  const AprOne = apartmentAmenities ? sortAprOne : sortAprOne?.slice(0, 5);

  const sortAprTwo = data[1]?.apartmentAmenities?.toSorted((a: any, b: any) =>
    a?.localeCompare(b)
  );

  const AprTwo = apartmentAmenities ? sortAprTwo : sortAprTwo?.slice(0, 5);

  const sortAprThree = data[2]?.apartmentAmenities?.toSorted((a: any, b: any) =>
    a?.localeCompare(b)
  );

  const AprThree = apartmentAmenities
    ? sortAprThree
    : sortAprThree?.slice(0, 5);

  const sortProOne = data[0]?.listing_details?.project?.amenities?.toSorted(
    (a: any, b: any) => a?.localeCompare(b)
  );

  const ProOne = projectAmenities ? sortProOne : sortProOne?.slice(0, 5);

  const sortProTwo = data[1]?.listing_details?.project?.amenities?.toSorted(
    (a: any, b: any) => a?.localeCompare(b)
  );

  const ProTwo = projectAmenities ? sortProTwo : sortProTwo?.slice(0, 5);

  const sortProThree = data[2]?.listing_details?.project?.amenities?.toSorted(
    (a: any, b: any) => a?.localeCompare(b)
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
            <PrintButton text="Compare in PDF" listingIds={resales} />
          </TableHead>
          <TableHead className={cn("w-1/4 border p-4")}>
            <HeaderImage
              data={data[0]}
              scroll={scroll}
              type="sale"
              photos={photosOne[0]}
            />
          </TableHead>
          <TableHead className={cn("w-1/4 border p-4")}>
            <HeaderImage
              data={data[1]}
              scroll={scroll}
              type="sale"
              photos={photosTwo[0]}
            />
          </TableHead>
          <TableHead className={cn("w-1/4 border p-4")}>
            <HeaderImage
              data={data[2]}
              scroll={scroll}
              type="sale"
              photos={photosThree[0]}
            />
          </TableHead>
        </TableRow>
      </TableHeader>
      <TableBody className="">
        <TableRow className="bg-[#eee]">
          <TableCell
            colSpan={4}
            className="border font-semibold uppercase text-black"
          >
            Commercials
          </TableCell>
        </TableRow>
        <TableRow>
          <TableCell className="border">Availability Date</TableCell>
          <TableCell className="border">
            {data && data[0]?.commercial_details?.available_from ? (
              <>
                <span>
                  {new Date(
                    data[0]?.commercial_details?.available_from
                  ).toLocaleDateString("en-US", {
                    day: "2-digit",
                    month: "short",
                    year: "numeric",
                  })}
                </span>
              </>
            ) : (
              ""
            )}
          </TableCell>
          <TableCell className="border">
            {data && data[1]?.commercial_details?.available_from ? (
              <>
                <span>
                  {new Date(
                    data[1]?.commercial_details?.available_from
                  ).toLocaleDateString("en-US", {
                    day: "2-digit",
                    month: "short",
                    year: "numeric",
                  })}
                </span>
              </>
            ) : (
              ""
            )}
          </TableCell>
          <TableCell className="border">
            {data && data[2]?.commercial_details?.available_from ? (
              <>
                <span>
                  {new Date(
                    data[2]?.commercial_details?.available_from
                  ).toLocaleDateString("en-US", {
                    day: "2-digit",
                    month: "short",
                    year: "numeric",
                  })}
                </span>
              </>
            ) : (
              ""
            )}
          </TableCell>
        </TableRow>
        <TableRow>
          <TableCell className="border">Sale Price</TableCell>
          <TableCell className="border">
            {data && data[0]?.commercial_details?.property_purpose
              ? data[0]?.commercial_details?.property_purpose === "rent"
                ? `₹ ${formatListingPrice(
                    data[0]?.commercial_details?.monthly_rent,
                    data[0]?.commercial_details?.property_price,
                    data[0]?.commercial_details?.discount_price,
                    data[0]?.commercial_details?.sale_considration
                  )}/- p.m.`
                : data[0]?.commercial_details?.discount_price
                  ? `₹ ${formatListingPrice(
                      data[0]?.commercial_details?.discount_price,
                      data[0]?.commercial_details?.property_price,
                      data[0]?.commercial_details?.sale_considration
                    )}/-`
                  : `₹ ${formatListingPrice(
                      data[0]?.commercial_details?.sale_considration,
                      data[0]?.commercial_details?.property_price,
                      data[0]?.commercial_details?.discount_price
                    )}/-`
              : ``}
          </TableCell>
          <TableCell className="border">
            {data && data[1]?.commercial_details?.property_purpose
              ? data[1]?.commercial_details?.property_purpose === "rent"
                ? `₹ ${formatListingPrice(
                    data[1]?.commercial_details?.monthly_rent,
                    data[1]?.commercial_details?.property_price,
                    data[1]?.commercial_details?.discount_price,
                    data[1]?.commercial_details?.sale_considration
                  )}/- p.m.`
                : data[1]?.commercial_details?.discount_price
                  ? `₹ ${formatListingPrice(
                      data[1]?.commercial_details?.discount_price,
                      data[1]?.commercial_details?.property_price,
                      data[1]?.commercial_details?.sale_considration
                    )}/-`
                  : `₹ ${formatListingPrice(
                      data[1]?.commercial_details?.sale_considration,
                      data[1]?.commercial_details?.property_price,
                      data[1]?.commercial_details?.discount_price
                    )}/-`
              : ``}
          </TableCell>
          <TableCell className="border">
            {data && data[2]?.commercial_details?.property_purpose
              ? data[2]?.commercial_details?.property_purpose === "rent"
                ? `₹ ${formatListingPrice(
                    data[2]?.commercial_details?.monthly_rent,
                    data[2]?.commercial_details?.property_price,
                    data[2]?.commercial_details?.discount_price,
                    data[2]?.commercial_details?.sale_considration
                  )}/- p.m.`
                : data[2]?.commercial_details?.discount_price
                  ? `₹ ${formatListingPrice(
                      data[2]?.commercial_details?.discount_price,
                      data[2]?.commercial_details?.property_price,
                      data[2]?.commercial_details?.sale_considration
                    )}/-`
                  : `₹ ${formatListingPrice(
                      data[2]?.commercial_details?.sale_considration,
                      data[2]?.commercial_details?.property_price,
                      data[2]?.commercial_details?.discount_price
                    )}/-`
              : ``}
          </TableCell>
        </TableRow>
        <TableRow>
          <TableCell className="border">Rate Psf.</TableCell>
          <TableCell className="border">
            {data && data[0]?.commercial_details?.property_purpose ? (
              data[0]?.commercial_details?.property_purpose === "rent" ? (
                <p>
                  <span>
                    {data[0]?.commercial_details?.security_amount
                      ? `₹ ${data[0]?.commercial_details?.security_amount.toLocaleString(
                          "en-IN"
                        )}/-`
                      : ""}
                  </span>
                </p>
              ) : (
                <p>
                  <span>
                    ₹&nbsp;
                    {formatListingPrice(
                      data[0]?.commercial_details?.avg_rate_per_sqft
                    )}
                    /-
                  </span>
                </p>
              )
            ) : (
              ``
            )}
          </TableCell>
          <TableCell className="border">
            {data && data[1]?.commercial_details?.property_purpose ? (
              data[1]?.commercial_details?.property_purpose === "rent" ? (
                <p>
                  <span>
                    {data[1]?.commercial_details?.security_amount
                      ? `₹ ${data[1]?.commercial_details?.security_amount.toLocaleString(
                          "en-IN"
                        )}/-`
                      : ""}
                  </span>
                </p>
              ) : (
                <p>
                  <span>
                    ₹&nbsp;
                    {formatListingPrice(
                      data[1]?.commercial_details?.avg_rate_per_sqft
                    )}
                    /-
                  </span>
                </p>
              )
            ) : (
              ``
            )}
          </TableCell>
          <TableCell className="border">
            {data && data[2]?.commercial_details?.property_purpose ? (
              data[2]?.commercial_details?.property_purpose === "rent" ? (
                <p>
                  <span>
                    {data[2]?.commercial_details?.security_amount
                      ? `₹ ${data[2]?.commercial_details?.security_amount.toLocaleString(
                          "en-IN"
                        )}/-`
                      : ""}
                  </span>
                </p>
              ) : (
                <p>
                  <span>
                    ₹&nbsp;
                    {formatListingPrice(
                      data[2]?.commercial_details?.avg_rate_per_sqft
                    )}
                    /-
                  </span>
                </p>
              )
            ) : (
              ``
            )}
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
          <TableCell className="border">City</TableCell>
          <TableCell className="border">
            {data &&
            data[0] &&
            data[0]?.listing_details?.project?.locality_and_address?.address
              ?.city
              ? data[0]?.listing_details?.project?.locality_and_address?.address
                  ?.city
              : `-`}
          </TableCell>
          <TableCell className="border">
            {data &&
            data[1] &&
            data[1]?.listing_details?.project?.locality_and_address?.address
              ?.city
              ? data[1]?.listing_details?.project?.locality_and_address?.address
                  ?.city
              : `-`}
          </TableCell>
          <TableCell className="border">
            {data &&
            data[2] &&
            data[2]?.listing_details?.project?.locality_and_address?.address
              ?.city
              ? data[2]?.listing_details?.project?.locality_and_address?.address
                  ?.city
              : `-`}
          </TableCell>
        </TableRow>
        <TableRow>
          <TableCell className="border">Locality</TableCell>
          <TableCell className="border">
            {data &&
            data[0] &&
            data[0]?.listing_details?.project?.locality_and_address?.address
              ?.locality
              ? data[0]?.listing_details?.project?.locality_and_address?.address
                  ?.locality
              : `-`}
          </TableCell>
          <TableCell className="border">
            {data &&
            data[1] &&
            data[1]?.listing_details?.project?.locality_and_address?.address
              ?.locality
              ? data[1]?.listing_details?.project?.locality_and_address?.address
                  ?.locality
              : `-`}
          </TableCell>
          <TableCell className="border">
            {data &&
            data[2] &&
            data[2]?.listing_details?.project?.locality_and_address?.address
              ?.locality
              ? data[2]?.listing_details?.project?.locality_and_address?.address
                  ?.locality
              : `-`}
          </TableCell>
        </TableRow>
        {!projectHide && (
          <>
            <TableRow>
              <TableCell className="border">Complex Name</TableCell>
              <TableCell className="border">
                {data &&
                data[0] &&
                data[0]?.listing_details?.project?.general_information
                  ?.project_name
                  ? data[0]?.listing_details?.project?.general_information
                      ?.project_name
                  : `-`}
              </TableCell>
              <TableCell className="border">
                {data &&
                data[1] &&
                data[1]?.listing_details?.project?.general_information
                  ?.project_name
                  ? data[1]?.listing_details?.project?.general_information
                      ?.project_name
                  : `-`}
              </TableCell>
              <TableCell className="border">
                {data &&
                data[2] &&
                data[2]?.listing_details?.project?.general_information
                  ?.project_name
                  ? data[2]?.listing_details?.project?.general_information
                      ?.project_name
                  : `-`}
              </TableCell>
            </TableRow>
          </>
        )}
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
            {data && data[0] && data[0]?.listing_details?.unit_type
              ? data[0]?.listing_details?.unit_type
              : `-`}
          </TableCell>
          <TableCell className="border">
            {data && data[1] && data[1]?.listing_details?.unit_type
              ? data[1]?.listing_details?.unit_type
              : `-`}
          </TableCell>
          <TableCell className="border">
            {data && data[2] && data[2]?.listing_details?.unit_type
              ? data[2]?.listing_details?.unit_type
              : `-`}
          </TableCell>
        </TableRow>
        <TableRow>
          <TableCell className="border">Tower</TableCell>
          <TableCell className="border">
            {data &&
            data[0] &&
            data[0]?.listing_details?.tower?.general_information?.tower_name
              ? data[0]?.listing_details?.towerHide === false
                ? addPrefixIfSingleChar(
                    data[0]?.listing_details?.tower?.general_information
                      ?.tower_name
                  )
                : "-"
              : `-`}
          </TableCell>
          <TableCell className="border">
            {data &&
            data[1] &&
            data[1]?.listing_details?.tower?.general_information?.tower_name
              ? data[1]?.listing_details?.towerHide === false
                ? addPrefixIfSingleChar(
                    data[1]?.listing_details?.tower?.general_information
                      ?.tower_name
                  )
                : "-"
              : `-`}
          </TableCell>
          <TableCell className="border">
            {data &&
            data[2] &&
            data[2]?.listing_details?.tower?.general_information?.tower_name
              ? data[2]?.listing_details?.towerHide === false
                ? addPrefixIfSingleChar(
                    data[2]?.listing_details?.tower?.general_information
                      ?.tower_name
                  )
                : "-"
              : `-`}
          </TableCell>
        </TableRow>
        <TableRow>
          <TableCell className="border">Age of Property</TableCell>
          <TableCell className="border">
            {data &&
            data[0] &&
            data[0]?.listing_details?.project?.general_information
              ?.completion_date
              ? calculateAge(
                  data[0]?.listing_details?.project?.general_information
                    ?.completion_date
                )
              : `-`}
            {/* {data && data[0] && data[0]?.listing_details?.building_age
          ? data[0]?.listing_details?.building_age
          : `-`} */}
          </TableCell>
          <TableCell className="border">
            {data &&
            data[1] &&
            data[1]?.listing_details?.project?.general_information
              ?.completion_date
              ? calculateAge(
                  data[1]?.listing_details?.project?.general_information
                    ?.completion_date
                )
              : `-`}
          </TableCell>
          <TableCell className="border">
            {data &&
            data[2] &&
            data[2]?.listing_details?.project?.general_information
              ?.completion_date
              ? calculateAge(
                  data[2]?.listing_details?.project?.general_information
                    ?.completion_date
                )
              : `-`}
          </TableCell>
        </TableRow>
        <TableRow>
          <TableCell className="border">Total Floors</TableCell>
          <TableCell className="border">
            {data &&
              data[0] &&
              parseInt(
                data[0]?.listing_details?.tower?.["levels_prefix"][
                  "no_of_levels_above"
                ]
              ) -
                parseInt(
                  data[0]?.listing_details?.tower?.["series_suffix"][
                    "level_start"
                  ]["value"]
                ) +
                1}
          </TableCell>
          <TableCell className="border">
            {data &&
              data[1] &&
              parseInt(
                data[1]?.listing_details?.tower?.["levels_prefix"][
                  "no_of_levels_above"
                ]
              ) -
                parseInt(
                  data[1]?.listing_details?.tower?.["series_suffix"][
                    "level_start"
                  ]["value"]
                ) +
                1}
          </TableCell>
          <TableCell className="border">
            {data &&
              data[2] &&
              parseInt(
                data[2]?.listing_details?.tower?.["levels_prefix"][
                  "no_of_levels_above"
                ]
              ) -
                parseInt(
                  data[2]?.listing_details?.tower?.["series_suffix"][
                    "level_start"
                  ]["value"]
                ) +
                1}
          </TableCell>
        </TableRow>
        {isPro ? (
          <>
            <TableRow>
              <TableCell className="border">Apartment on floor</TableCell>
              <TableCell className="border">
                {data && data[0] && data[0]?.listing_details?.floor_no
                  ? data[0]?.listing_details?.floorHide === false
                    ? data[0]?.listing_details?.floor_no
                    : data[0]?.listing_details?.UnitFloorPosition
                  : `-`}
              </TableCell>
              <TableCell className="border">
                {data && data[1] && data[1]?.listing_details?.floor_no
                  ? data[1]?.listing_details?.floorHide === false
                    ? data[1]?.listing_details?.floor_no
                    : data[1]?.listing_details?.UnitFloorPosition
                  : `-`}
              </TableCell>
              <TableCell className="border">
                {data && data[2] && data[2]?.listing_details?.floor_no
                  ? data[2]?.listing_details?.floorHide === false
                    ? data[2]?.listing_details?.floor_no
                    : data[2]?.listing_details?.UnitFloorPosition
                  : `-`}
              </TableCell>
            </TableRow>
            <TableRow>
              <TableCell className="border">Unit no</TableCell>
              <TableCell className="border">
                {data && data[0] && data[0]?.listing_details?.unit_no?.unit
                  ? data[0]?.listing_details?.unitHide === false
                    ? data[0]?.listing_details?.unit_no?.unit
                    : "-"
                  : `-`}
              </TableCell>
              <TableCell className="border">
                {data && data[1] && data[1]?.listing_details?.unit_no?.unit
                  ? data[1]?.listing_details?.unitHide === false
                    ? data[1]?.listing_details?.unit_no?.unit
                    : "-"
                  : `-`}
              </TableCell>
              <TableCell className="border">
                {data && data[2] && data[2]?.listing_details?.unit_no?.unit
                  ? data[2]?.listing_details?.unitHide === false
                    ? data[2]?.listing_details?.unit_no?.unit
                    : "-"
                  : `-`}
              </TableCell>
            </TableRow>
            <TableRow>
              <TableCell className="border">Bedrooms</TableCell>
              <TableCell className="border">
                {data && data[0] && data[0]?.listing_details?.bhk?.name
                  ? data[0]?.listing_details?.bhk?.name
                  : `-`}
              </TableCell>
              <TableCell className="border">
                {data && data[1] && data[1]?.listing_details?.bhk?.name
                  ? data[1]?.listing_details?.bhk?.name
                  : `-`}
              </TableCell>
              <TableCell className="border">
                {data && data[2] && data[2]?.listing_details?.bhk?.name
                  ? data[2]?.listing_details?.bhk?.name
                  : `-`}
              </TableCell>
            </TableRow>
            <TableRow>
              <TableCell className="border">Bathrooms</TableCell>
              <TableCell className="border">
                {data && data[0] && data[0]?.listing_details?.no_of_bathrooms
                  ? data[0]?.listing_details?.no_of_bathrooms
                  : `-`}
              </TableCell>
              <TableCell className="border">
                {data && data[1] && data[1]?.listing_details?.no_of_bathrooms
                  ? data[1]?.listing_details?.no_of_bathrooms
                  : `-`}
              </TableCell>
              <TableCell className="border">
                {data && data[2] && data[2]?.listing_details?.no_of_bathrooms
                  ? data[2]?.listing_details?.no_of_bathrooms
                  : `-`}
              </TableCell>
            </TableRow>
            <TableRow>
              <TableCell className="border">Balconies</TableCell>
              <TableCell className="border">
                {data && data[0] && data[0]?.listing_details?.no_of_balconies
                  ? data[0]?.listing_details?.no_of_balconies
                  : `-`}
              </TableCell>
              <TableCell className="border">
                {data && data[1] && data[1]?.listing_details?.no_of_balconies
                  ? data[1]?.listing_details?.no_of_balconies
                  : `-`}
              </TableCell>
              <TableCell className="border">
                {data && data[2] && data[2]?.listing_details?.no_of_balconies
                  ? data[2]?.listing_details?.no_of_balconies
                  : `-`}
              </TableCell>
            </TableRow>
            <TableRow>
              <TableCell className="border">Car parks</TableCell>
              <TableCell className="border">
                {data && data[0] && data[0]?.listing_details?.no_of_parkings
                  ? data[0]?.listing_details?.no_of_parkings
                  : `-`}
              </TableCell>
              <TableCell className="border">
                {data && data[1] && data[1]?.listing_details?.no_of_parkings
                  ? data[1]?.listing_details?.no_of_parkings
                  : `-`}
              </TableCell>
              <TableCell className="border">
                {data && data[2] && data[2]?.listing_details?.no_of_parkings
                  ? data[2]?.listing_details?.no_of_parkings
                  : `-`}
              </TableCell>
            </TableRow>
            <TableRow>
              <TableCell className="border">View / Overlooking</TableCell>
              <TableCell className="border">
                {data && data[0] && data[0]?.listing_details?.view
                  ? data[0]?.listing_details?.view
                  : `-`}
              </TableCell>
              <TableCell className="border">
                {data && data[1] && data[1]?.listing_details?.view
                  ? data[1]?.listing_details?.view
                  : `-`}
              </TableCell>
              <TableCell className="border">
                {data && data[2] && data[2]?.listing_details?.view
                  ? data[2]?.listing_details?.view
                  : `-`}
              </TableCell>
            </TableRow>
            <TableRow>
              <TableCell className="border">Vastu (Main Door)</TableCell>
              <TableCell className="border">
                <div className="flex gap-2">
                  {data && data[0] ? (
                    <>
                      <div>
                        Entry
                        <Badge
                          variant={"secondary"}
                          className="ml-2 w-16 justify-center rounded-none p-2"
                        >
                          {data[0]?.listing_details?.entry_direction
                            ? data[0]?.listing_details?.entry_direction
                            : "-"}
                        </Badge>
                      </div>
                      <div>
                        Exit
                        <Badge
                          variant={"secondary"}
                          className="ml-2 w-16 justify-center rounded-none p-2"
                        >
                          {data[0]?.listing_details?.exit_direction
                            ? data[0]?.listing_details?.exit_direction
                            : "-"}
                        </Badge>
                      </div>
                    </>
                  ) : (
                    `-`
                  )}
                </div>
              </TableCell>
              <TableCell className="border">
                <div className="flex gap-2">
                  {data && data[1] ? (
                    <>
                      <div>
                        Entry
                        <Badge
                          variant={"secondary"}
                          className="ml-2 w-16 justify-center rounded-none p-2"
                        >
                          {data[1]?.listing_details?.entry_direction
                            ? data[1]?.listing_details?.entry_direction
                            : "-"}
                        </Badge>
                      </div>
                      <div>
                        Exit
                        <Badge
                          variant={"secondary"}
                          className="ml-2 w-16 justify-center rounded-none p-2"
                        >
                          {data[1]?.listing_details?.exit_direction
                            ? data[1]?.listing_details?.exit_direction
                            : "-"}
                        </Badge>
                      </div>
                    </>
                  ) : (
                    `-`
                  )}
                </div>
              </TableCell>
              <TableCell className="border">
                <div className="flex gap-2">
                  {data && data[2] ? (
                    <>
                      <div>
                        Entry
                        <Badge
                          variant={"secondary"}
                          className="ml-2 w-16 justify-center rounded-none p-2"
                        >
                          {data[2]?.listing_details?.entry_direction
                            ? data[2]?.listing_details?.entry_direction
                            : "-"}
                        </Badge>
                      </div>
                      <div>
                        Exit
                        <Badge
                          variant={"secondary"}
                          className="ml-2 w-16 justify-center rounded-none p-2"
                        >
                          {data[2]?.listing_details?.exit_direction
                            ? data[2]?.listing_details?.exit_direction
                            : "-"}
                        </Badge>
                      </div>
                    </>
                  ) : (
                    `-`
                  )}
                </div>
              </TableCell>
            </TableRow>
          </>
        ) : (
          ``
        )}
      </TableBody>
      <TableBody>
        <TableRow>
          <TableCell colSpan={4} className="border text-center">
            <div className="flex justify-center">
              <Button
                variant={"outline"}
                className="flex items-center rounded-full"
                onClick={togglePro}
              >
                <span>{isPro ? "View Less" : "View More"}</span>
                <Icon
                  name={`${isPro ? "LuChevronUp" : "LuChevronDown"}`}
                  className="ml-1 h-4 w-4"
                />
              </Button>
            </div>
          </TableCell>
        </TableRow>
      </TableBody>
      <PropertyConfiguration data={data} />
      <ProjectPhotos data={data} />
      <ExternalViews data={data} />
      <TableBody className="">
        <TableRow className="bg-[#eee]">
          <TableCell
            colSpan={4}
            className="border font-semibold uppercase text-black"
          >
            FURNISHING
          </TableCell>
        </TableRow>
        <TableRow>
          <TableCell className="border font-semibold text-black">
            Status
          </TableCell>
          <TableCell className="border text-center font-semibold text-black">
            {data && data[0] && data[0]?.commercial_details?.furnishing?.name
              ? data[0]?.commercial_details?.furnishing?.name
              : `-`}
          </TableCell>
          <TableCell className="border text-center font-semibold text-black">
            {data && data[1] && data[1]?.commercial_details?.furnishing?.name
              ? data[1]?.commercial_details?.furnishing?.name
              : `-`}
          </TableCell>
          <TableCell className="border font-semibold text-black">
            {data && data[2] && data[2]?.commercial_details?.furnishing?.name
              ? data[2]?.commercial_details?.furnishing?.name
              : `-`}
          </TableCell>
        </TableRow>
        <TableRow>
          <TableCell className="border"></TableCell>
          <TableCell className="border text-center align-baseline">
            <div className="grid gap-2">
              {FurOne &&
                FurOne?.map((item: any, index: number) => {
                  return (
                    <div className="flex items-center gap-2" key={index}>
                      <Image
                        src={`https://api.rezide.in/v1/admin/repository/amenities/icon/${item}.svg`}
                        width={20}
                        height={20}
                        alt=""
                        priority
                        crossOrigin="anonymous"
                      />
                      <p className="text-sm font-normal text-[#242424]">
                        {item}
                      </p>
                    </div>
                  );
                })}
            </div>
          </TableCell>
          <TableCell className="border text-center align-baseline">
            <div className="grid gap-2">
              {FurTwo &&
                FurTwo?.map((item: any, index: number) => {
                  return (
                    <div className="flex items-center gap-2" key={index}>
                      <Image
                        src={`https://api.rezide.in/v1/admin/repository/amenities/icon/${item}.svg`}
                        width={20}
                        height={20}
                        alt=""
                        priority
                        crossOrigin="anonymous"
                      />
                      <p className="text-sm font-normal text-[#242424]">
                        {item}
                      </p>
                    </div>
                  );
                })}
            </div>
          </TableCell>
          <TableCell className="border text-center align-baseline">
            <div className="grid gap-2">
              {FurThree &&
                FurThree?.map((item: any, index: number) => {
                  return (
                    <div className="flex items-center gap-2" key={index}>
                      <Image
                        src={`https://api.rezide.in/v1/admin/repository/amenities/icon/${item}.svg`}
                        width={20}
                        height={20}
                        alt=""
                        priority
                        crossOrigin="anonymous"
                      />
                      <p className="text-sm font-normal text-[#242424]">
                        {item}
                      </p>
                    </div>
                  );
                })}
            </div>
          </TableCell>
        </TableRow>
      </TableBody>
      <TableBody className="">
        <TableRow>
          <TableCell colSpan={4} className="border text-center">
            {(FurOne || FurTwo || FurThree) && (
              <div className="flex justify-center">
                <Button
                  variant={"outline"}
                  className="flex items-center rounded-full"
                  onClick={() => setFurnishingAmenities(!furnishingAmenities)}
                >
                  <span>
                    {" "}
                    {furnishingAmenities ? "View Less" : "View More"}
                  </span>
                  <Icon
                    name={`${furnishingAmenities ? "LuChevronUp" : "LuChevronDown"}`}
                    className="ml-1 h-4 w-4"
                  />
                </Button>
              </div>
            )}
          </TableCell>
        </TableRow>
      </TableBody>
      <TableBody className="">
        <TableRow className="bg-[#eee]">
          <TableCell
            colSpan={4}
            className="border font-semibold uppercase text-black"
          >
            APARTMENT AMENITIES
          </TableCell>
        </TableRow>
        <TableRow>
          <TableCell className="border"></TableCell>
          <TableCell className="border text-center align-baseline">
            <div className="grid gap-2">
              {AprOne &&
                AprOne?.map((item: any, index: number) => {
                  return (
                    <div className="flex items-center gap-2" key={index}>
                      <Image
                        src={`https://api.rezide.in/v1/admin/repository/amenities/icon/${item}.svg`}
                        width={20}
                        height={20}
                        alt=""
                        priority
                        crossOrigin="anonymous"
                      />
                      <p className="text-sm font-normal text-[#242424]">
                        {item}
                      </p>
                    </div>
                  );
                })}
            </div>
          </TableCell>
          <TableCell className="border text-center align-baseline">
            <div className="grid gap-2">
              {AprTwo &&
                AprTwo?.map((item: any, index: number) => {
                  return (
                    <div className="flex items-center gap-2" key={index}>
                      <Image
                        src={`https://api.rezide.in/v1/admin/repository/amenities/icon/${item}.svg`}
                        width={20}
                        height={20}
                        alt=""
                        priority
                        crossOrigin="anonymous"
                      />
                      <p className="text-sm font-normal text-[#242424]">
                        {item}
                      </p>
                    </div>
                  );
                })}
            </div>
          </TableCell>
          <TableCell className="border text-center align-baseline">
            <div className="grid gap-2">
              {AprThree &&
                AprThree?.map((item: any, index: number) => {
                  return (
                    <div className="flex items-center gap-2" key={index}>
                      <Image
                        src={`https://api.rezide.in/v1/admin/repository/amenities/icon/${item}.svg`}
                        width={20}
                        height={20}
                        alt=""
                        priority
                        crossOrigin="anonymous"
                      />
                      <p className="text-sm font-normal text-[#242424]">
                        {item}
                      </p>
                    </div>
                  );
                })}
            </div>
          </TableCell>
        </TableRow>
      </TableBody>
      <TableBody className="">
        <TableRow>
          <TableCell colSpan={4} className="border text-center">
            {(AprOne || AprTwo || AprThree) && (
              <div className="flex justify-center">
                <Button
                  variant={"outline"}
                  className="flex items-center rounded-full"
                  onClick={() => setApartmentAmenities(!apartmentAmenities)}
                >
                  <span> {apartmentAmenities ? "View Less" : "View More"}</span>
                  <Icon
                    name={`${apartmentAmenities ? "LuChevronUp" : "LuChevronDown"}`}
                    className="ml-1 h-4 w-4"
                  />
                </Button>
              </div>
            )}
          </TableCell>
        </TableRow>
      </TableBody>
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
            <div className="grid gap-2">
              {ProOne &&
                ProOne?.map((item: any, index: number) => {
                  return (
                    <div className="flex items-center gap-2" key={index}>
                      <Image
                        src={`https://api.rezide.in/v1/admin/repository/amenities/icon/${item}.svg`}
                        width={20}
                        height={20}
                        alt=""
                        priority
                        crossOrigin="anonymous"
                      />
                      <p className="text-sm font-normal text-[#242424]">
                        {item}
                      </p>
                    </div>
                  );
                })}
            </div>
          </TableCell>
          <TableCell className="border text-center align-baseline">
            <div className="grid gap-2">
              {ProTwo &&
                ProTwo?.map((item: any, index: number) => {
                  return (
                    <div className="flex items-center gap-2" key={index}>
                      <Image
                        src={`https://api.rezide.in/v1/admin/repository/amenities/icon/${item}.svg`}
                        width={20}
                        height={20}
                        alt=""
                        priority
                        crossOrigin="anonymous"
                      />
                      <p className="text-sm font-normal text-[#242424]">
                        {item}
                      </p>
                    </div>
                  );
                })}
            </div>
          </TableCell>
          <TableCell className="border text-center align-baseline">
            <div className="grid gap-2">
              {ProThree &&
                ProThree?.map((item: any, index: number) => {
                  return (
                    <div className="flex items-center gap-2" key={index}>
                      <Image
                        src={`https://api.rezide.in/v1/admin/repository/amenities/icon/${item}.svg`}
                        width={20}
                        height={20}
                        alt=""
                        priority
                        crossOrigin="anonymous"
                      />
                      <p className="text-sm font-normal text-[#242424]">
                        {item}
                      </p>
                    </div>
                  );
                })}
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
                  <span> {projectAmenities ? "View Less" : "View More"}</span>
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
                  <span> {projectAmenities ? "View Less" : "View More"}</span>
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
                  <span> {projectAmenities ? "View Less" : "View More"}</span>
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
      {/* <TableBody>
    <TableRow>
      <TableCell colSpan={4} className="border text-center">
        <div className="flex justify-center">
          <Button
            variant={"outline"}
            className="flex items-center rounded-full"
          >
            <span>View More</span>
            <Icon name={"LuChevronDown"} className="ml-1 h-4 w-4" />
          </Button>
        </div>
      </TableCell>
    </TableRow>
  </TableBody> */}
      <TableBody className="">
        <TableRow>
          <TableCell className="border text-center"></TableCell>
          <TableCell className="border text-center">
            {data && data[0] ? (
              <Button variant={"outline"} className="rounded-full" asChild>
                <Link
                  href={`${data && data[0] && data[0]?._id ? `/listing/${data[0]?._id}` : `#`}`}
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
                  href={`${data && data[1] && data[1]?._id ? `/listing/${data[1]?._id}` : `#`}`}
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
                  href={`${data && data[2] && data[2]?._id ? `/listing/${data[2]?._id}` : `#`}`}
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

export default Sale;
