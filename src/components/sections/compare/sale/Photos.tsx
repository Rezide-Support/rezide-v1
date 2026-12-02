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
import LightBox from "@/components/modal/LightBox";
import LightBoxSlider from "@/components/modal/LightBoxSlider";

interface PhotosProps {
  data?: any;
  label?: string;
  imageOne?: any;
  imageTwo?: any;
  imageThree?: any;
}

const Photos = ({
  data,
  label,
  imageOne,
  imageTwo,
  imageThree,
}: PhotosProps) => {
  const image_one =
    imageOne && imageOne?.filter((item: any) => item?.label === label);
  const image_two =
    imageTwo && imageTwo?.filter((item: any) => item?.label === label);
  const image_three =
    imageThree && imageThree?.filter((item: any) => item?.label === label);

  return (
    <>
      {((image_one && image_one[0]) ||
        (image_two && image_two[0]) ||
        (image_three && image_three[0])) && (
        <>
          <TableRow>
            <TableCell className="border text-center">
              <div className="flex items-center justify-center">
                <span>{label ? label : ``}</span>
                <LightBoxSlider
                  imageOne={`${image_one && image_one[0]?.url ? `https://api.rezide.in/v1/admin/file/upload/${image_one[0]?.url}` : `/assets/image/empty.gif`}`}
                  imageTwo={`${image_two && image_two[0]?.url ? `https://api.rezide.in/v1/admin/file/upload/${image_two[0]?.url}` : `/assets/image/empty.gif`}`}
                  imageThree={`${image_three && image_three[0]?.url ? `https://api.rezide.in/v1/admin/file/upload/${image_three[0]?.url}` : `/assets/image/empty.gif`}`}
                >
                  <Button type="button" variant={"link"}>
                    <Icon name="LuBox" className="h-5 w-5" />
                  </Button>
                </LightBoxSlider>
              </div>
            </TableCell>
            {data && data[0] && (
              <TableCell className="border">
                {image_one && image_one[0] ? (
                  <>
                    <div className="relative h-[150px] w-full overflow-hidden lg:h-[200px]">
                      <Image
                        src={`${
                          image_one[0]
                            ? `https://api.rezide.in/v1/admin/file/upload/${image_one[0]?.url}`
                            : `/assets/image/empty.gif`
                        }`}
                        fill
                        alt={`${image_one[0]?.label}`}
                        priority
                        className="m-auto h-full w-full cursor-pointer object-cover"
                      />
                      <div className="absolute right-0 top-0">
                        <LightBox
                          image={`https://api.rezide.in/v1/admin/file/upload/${image_one[0]?.url}`}
                        >
                          <Button
                            type="button"
                            variant={"link"}
                            className="text-white"
                          >
                            <Icon
                              name="LuBox"
                              className="h-5 w-5 fill-white text-white"
                            />
                          </Button>
                        </LightBox>
                      </div>
                    </div>
                  </>
                ) : (
                  <div className="relative h-[150px] w-full overflow-hidden lg:h-[200px]">
                    <Image
                      src={`/assets/image/empty.gif`}
                      fill
                      alt=""
                      priority
                      className="m-auto h-full w-full object-cover"
                    />
                  </div>
                )}
              </TableCell>
            )}
            {data && data[1] && (
              <TableCell className="border">
                {image_two && image_two[0] ? (
                  <>
                    <div className="relative h-[150px] w-full overflow-hidden lg:h-[200px]">
                      <Image
                        src={`${
                          image_two[0]
                            ? `https://api.rezide.in/v1/admin/file/upload/${image_two[0]?.url}`
                            : `/assets/image/empty.gif`
                        }`}
                        fill
                        alt={`${image_two[0]?.label}`}
                        priority
                        className="m-auto h-full w-full object-cover"
                      />
                      <div className="absolute right-0 top-0">
                        <LightBox
                          image={`https://api.rezide.in/v1/admin/file/upload/${image_two[0]?.url}`}
                        >
                          <Button
                            type="button"
                            variant={"link"}
                            className="text-white"
                          >
                            <Icon
                              name="LuBox"
                              className="h-5 w-5 fill-white text-white"
                            />
                          </Button>
                        </LightBox>
                      </div>
                    </div>
                  </>
                ) : (
                  <div className="relative h-[150px] w-full overflow-hidden lg:h-[200px]">
                    <Image
                      src={`/assets/image/empty.gif`}
                      fill
                      alt=""
                      priority
                      className="m-auto h-full w-full object-cover"
                    />
                  </div>
                )}
              </TableCell>
            )}
            {data && data[2] && (
              <TableCell className="border">
                {image_three && image_three[0] ? (
                  <>
                    <div className="relative h-[150px] w-full overflow-hidden lg:h-[200px]">
                      <Image
                        src={`${
                          image_three[0]
                            ? `https://api.rezide.in/v1/admin/file/upload/${image_three[0]?.url}`
                            : `/assets/image/empty.gif`
                        }`}
                        fill
                        alt={`${image_three[0]?.label}`}
                        priority
                        className="m-auto h-full w-full object-cover"
                      />
                      <div className="absolute right-0 top-0">
                        <LightBox
                          image={`https://api.rezide.in/v1/admin/file/upload/${image_three[0]?.url}`}
                        >
                          <Button
                            type="button"
                            variant={"link"}
                            className="text-white"
                          >
                            <Icon
                              name="LuBox"
                              className="h-5 w-5 fill-white text-white"
                            />
                          </Button>
                        </LightBox>
                      </div>
                    </div>
                  </>
                ) : (
                  <div className="relative h-[150px] w-full overflow-hidden lg:h-[200px]">
                    <Image
                      src={`/assets/image/empty.gif`}
                      fill
                      alt=""
                      priority
                      className="m-auto h-full w-full object-cover"
                    />
                  </div>
                )}
              </TableCell>
            )}
          </TableRow>
        </>
      )}
    </>
  );
};

export default Photos;
