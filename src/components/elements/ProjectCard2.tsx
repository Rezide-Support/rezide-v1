import React from "react";
import { useRouter, usePathname, useSearchParams } from "next/navigation";
import { Card, CardContent, CardHeader } from "../ui/card";
import { Button } from "../ui/button";
import Link from "next/link";
import { Icon } from "./Icon";
import CarouselCommon from "../carousels/CarouselCommon";
import { useAppDispatch, useAppSelector } from "@/lib/hooks";
import {
  useAddShortlistMutation,
  useGetShortlistedQuery,
} from "@/lib/slice/api/listingApiSlice";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { addToCompare } from "@/lib/slice/compareSlice";
import { useGetProjectQuery } from "@/lib/slice/api/projectApiSlice";
import { Skeleton } from "../ui/skeleton";
import Image from "next/image";
import { useDialog } from "../providers/DialogProvider";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../ui/table";
import { currencyFormatWithCommas } from "@/utils/currencyFormat";
import { PriceRange } from "./ProjectFullWidthCard";
import { DrawerMenu } from "./DrawerMenu";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import PriceTabContent from "../sections/find-property/projects/ProjectTab";
import PriceModalContent from "../sections/find-property/projects/PriceModal";
import { cva, VariantProps } from "class-variance-authority";


const projectCardVariant = cva("", {
  variants: {
    variant: {
      default: "overflow-hidden",
      horizontal: "grid grid-cols-2 overflow-hidden",
    },
    size: {
      default: "max-w-screen-sm",
      xl: "max-w-screen-2xl grid",
    },
  },
  defaultVariants: {
    variant: "default",
    size: "default",
  },
});

export interface ProjectCardProps 
extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof projectCardVariant> {
  data?: any;
  isLoading?: any;
  show?: boolean;
  className?: string;
}

export const ProjectCard2 = ({
  data,
  show,
  className,
  isLoading,
  variant,
  size,
}: ProjectCardProps) => {
  const [imageLoaded, setImageLoaded] = React.useState(true);
  const { push } = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const dispatch = useAppDispatch();
  const [addingToCompare, setAddingToCompare] = React.useState(false);
  const showDialog = useDialog();

  const { userInfo } = useAppSelector((state) => state.auth);
  const { projects } = useAppSelector((state) => state.compare);

  // console.log('data',data)

  const {
    data: shortlisted,
    isLoading: isShortlistLoading,
    refetch: refetchShortlist,
  } = useGetShortlistedQuery(`${userInfo?.data?.id}`, {
    skip: !userInfo?.data,
    refetchOnMountOrArgChange: userInfo?.data,
  });

  const isShortlisted = shortlisted?.result?.shortlist?.some(
    (item: Record<string, any>) => {
                return item?.listing_id === data?._id;
    }
  );

  const [isPending, startTransition] = React.useTransition();
  const [shortlist, addShortlist] = React.useOptimistic(
    isShortlisted || false,
    (state, newValue) => {
      return newValue;
    }
  );

  const [toggleShortlist, { isLoading: isShortlisting }] =
    useAddShortlistMutation();

  const handleShortlist = async (shortlist: boolean) => {
    try {
      addShortlist(shortlist);

      if (userInfo?.data) {
        const args = new URLSearchParams();
        args.set("listing_id", data?._id);
        args.set("action", isShortlisted ? "remove" : "add");
        args.set(
          "type",
          pathname.includes("buildings")
            ? "project"
            : pathname.includes("sale")
            ? "sale"
            : "rent"
        );
        const url = `${userInfo?.data?.id}?${args.toString()}`;
        const res = await toggleShortlist(url);

        if ("data" in res && res?.data?.status === "success") {
          if (isShortlisted) {
            toast.success("Removed from shortlist");
          } else {
            toast.success("Shortlisted successfully");
          }
          refetchShortlist();
        }
      } else {
        push(`${pathname}?modal=signIn&${searchParams.toString()}`);
      }
    } catch (error) {
      console.error("An unexpected error happened:", error);
    }
  };

  const addToCompareHandler = () => {
    try {
      setAddingToCompare(true);
      if (userInfo?.data) {
        const compare =
          projects &&
          projects?.find(
            (project: Record<string, any>) => project._id === data?._id
          );
        if (!compare) {
          if (projects && projects?.length >= 3) {
            toast.error("You can only compare 3 projects at a time");
            return;
          }
        }
        dispatch(addToCompare({ project: data }));
        const checkCompare = projects?.some(
          (list: any) => list._id === data?._id
        );
        if (checkCompare) {
          toast.success("Removed from compare");
        } else {
          toast.success("Added to compare");
        }
      } else {
        push(`${pathname}?modal=signIn&${searchParams.toString()}`);
      }
    } catch (error) {
      toast.error("An unexpected error happened");
      console.error("An unexpected error happened:", error);
    } finally {
      setAddingToCompare(false);
    }
  };

  const image =
    data?.media?.images && data?.media?.images?.length > 0
      ? `https://api.rezide.in/v1/admin/file/upload/${data?.media?.images[0]?.url}`
      : "/assets/image/empty.gif";

  const handleImageLoad = () => {
    setImageLoaded(false);
  };

  const handlePriceRange = async () => {
    await showDialog({
      title: "Price Range",
      content: <PriceModalContent projectId={data?._id} />,
      dialogStyles: "max-w-[700px] lg:rounded-3xl md:rounded-2xl",
      titleStyles: "text-xl font-semibold text-center",
    });
  };

  const logo = `https://api.rezide.in/v1/admin/file/upload/${data?.general_information?.logo}`;

  return (
    <>
      {isLoading ? (
        <>
          <div className="flex flex-col space-y-3 overflow-hidden lg:max-w-screen-sm">
            <Skeleton className="h-[240px] w-full rounded-xl" />
            <div className="space-y-2">
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-full" />
            </div>
          </div>
        </>
      ) : (
        <>
          {/* <Card className={cn("overflow-hidden lg:max-w-screen-sm", className)}> */}
          <Card
              className={cn(projectCardVariant({ variant, size, className }))}
            >
            <CardHeader className="p-0">
              <div className="relative grid">
                <div className="col-start-1 row-start-1 flex h-[240px] w-full items-center overflow-hidden">
                  {show ? (
                    <>
                      <CarouselCommon
                        data={data?.media?.images}
                        linkurl={`${data?._id ? "/project/" + data?._id : "#"}`}
                        height={240}
                      />
                    </>
                  ) : imageLoaded ? (
                    <>
                      <Image
                        src={"/assets/image/gray-bg.png"}
                        fill
                        className="h-full w-full bg-secondary object-cover"
                        alt=""
                        priority
                        onLoad={handleImageLoad}
                      />
                    </>
                  ) : (
                    <>
                      <Link
                        href={`${data?._id ? "/project/" + data?._id : "#"}`}
                        target="_blank"
                      >
                        <Image
                          src={image}
                          fill
                          className="h-full w-full bg-secondary object-cover"
                          alt=""
                          priority
                          onLoad={handleImageLoad}
                        />
                      </Link>
                    </>
                  )}
                </div>
                <div className="absolute flex gap-2 right-2 top-2">
                  <button
                    className="hover:bg-transparent"
                    onClick={() => {
                      startTransition(() => handleShortlist(!shortlist));
                    }}
                  >
                    <Icon
                      name="LuHeart"
                      className={cn(
                        "h-6 w-6 stroke-gray-500 rounded-full bg-white p-1 stroke-2 transition hover:scale-110",
                        shortlist && "fill-red-500/50",
                        shortlist && isShortlisted && "fill-red-500",
                        !shortlist && isShortlisted && "fill-gray-600/10"
                      )}
                    />
                  </button>
                  {addingToCompare ? (
                    <Icon
                      name="LuLoaderCircle"
                      className="h-6 w-6 animate-spin"
                    />
                  ) : (
                    <button
                      className={cn("rounded-full")}
                      onClick={addToCompareHandler}
                    >
                      <Icon
                        name="LuScale"
                        className={cn(
                          "h-6 w-6 stroke-2 bg-white p-1 rounded-full text-muted-foreground hover:text-primary",
                          userInfo &&
                            projects &&
                            projects?.find(
                              (listing: Record<string, any>) =>
                                listing._id === data?._id
                            ) &&
                            "fill-green-500 text-green-500"
                        )}
                      />
                    </button>
                  )}
                </div>
              </div>
            </CardHeader>
            <CardContent className="px-4 py-2">
              <div className="mb-2 flex justify-between items-center">
                <div>
                  <h3 className="truncate font-semibold">
                    <Link
                      href={`${data?._id ? "/project/" + data?._id : "#"}`}
                      target="_blank"
                    >
                      {data?.general_information?.project_name
                        ? data?.general_information?.project_name
                        : ""}
                    </Link>
                  </h3>
                  <p className="text-xs font-medium text-muted-foreground">
                    {data?.locality_and_address?.address?.locality
                      ? data?.locality_and_address?.address?.locality
                      : ""}
                    ,{" "}
                    {data?.locality_and_address?.address?.sub_region
                      ? data?.locality_and_address?.address?.sub_region
                      : ""}
                  </p>
                </div>
                <div className="">
                  <Image
                    src={logo}
                    width={100}
                    height={100}
                    className="object-contain rounded-full h-10 w-10 border"
                    alt="CompanyLogo"
                  />
                </div>
              </div>
              <div className="flex flex-wrap justify-between">
                {/* Available Rent */}
                <Link
                  href={`${
                    data?.total_listing_rental_count &&
                    data?.total_listing_rental_count
                      ? `/find-property/rent/?property_purpose=rent&searchQuery=${
                          data?.general_information?.project_name
                            ? data?.general_information?.project_name
                            : ""
                        }`
                      : "#"
                  }`}
                  className="text-xs text-muted-foreground"
                  target="_blank"
                >
                  Available Rent
                  <span className="ml-2 text-sm font-medium text-[#0803FF]">
                    {data?.total_listing_rental_count
                      ? data?.total_listing_rental_count
                      : 0}
                  </span>
                </Link>

                {/* Available Sale */}
                <Link
                  href={`${
                    data?.total_listing_sale_count &&
                    data?.total_listing_sale_count
                      ? `/find-property/sale/?property_purpose=sale&searchQuery=${
                          data?.general_information?.project_name
                            ? data?.general_information?.project_name
                            : ""
                        }`
                      : "#"
                  }`}
                  className="text-xs text-muted-foreground"
                  target="_blank"
                >
                  Available Sale
                  <span className="ml-2 text-sm font-medium text-[#0803FF]">
                    {data?.total_listing_sale_count
                      ? data?.total_listing_sale_count
                      : 0}
                  </span>
                </Link>

                {/* Price Range */}
                <Button
                  variant={"link"}
                  className="h-auto p-0 text-xs hidden sm:block text-muted-foreground hover:text-[#0803FF] hover:no-underline"
                  onClick={handlePriceRange}
                >
                  Price Range
                </Button>

                <DrawerMenu
                  title="Price Range"
                  contentClassName="max-h-[90vh]"
                  content={() => (
                    <div className="mx-auto w-full h-[15rem] px-5 max-w-md relative overflow-auto">
                      {<PriceTabContent projectId={data?._id} />}
                    </div>
                  )}
                >
                  <Button
                    type="button"
                    variant={"link"}
                    className="h-auto p-0 text-xs block sm:hidden text-muted-foreground hover:text-[#0803FF] hover:no-underline"
                  >
                    Price Range
                  </Button>
                </DrawerMenu>
              </div>
            </CardContent>
          </Card>
        </>
      )}
    </>
  );
};
