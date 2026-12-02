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

interface ProjectCardProps {
  data?: any;
  isLoading?:any;
  show?: boolean;
  className?: string;
}

export const ProjectCard = ({
 data,
  show,
  className,
  isLoading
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

  // const { data: getProjects, isLoading: isProjectLoading } =
  //   useGetProjectQuery(projectID);

  // const data = getProjects ? getProjects?.project : [];

  // console.log('project',data)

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

      // await new Promise((resolve) => setTimeout(resolve, 2000));

      if (userInfo?.data) {
        const args = new URLSearchParams();
        args.set("listing_id", data._id);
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
            (project: Record<string, any>) => project._id === data._id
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
    data?.images && data?.images?.length > 0
      ? `https://api.rezide.in/v1/admin/file/upload/${data?.images[0]?.url}`
      : "/assets/image/empty.gif";

  const handleImageLoad = () => {
    setImageLoaded(false);
  };

  


 
  const handlePriceRange = async () => {
    await showDialog({
      title: "Price Range",
      content: <PriceModalContent projectId={data?._id}/>,
      dialogStyles: "max-w-[700px] lg:rounded-3xl md:rounded-2xl",
      titleStyles: "text-xl font-semibold text-center",
    });
  };

  const logo=`https://api.rezide.in/v1/admin/file/upload/${data?.logo}`
  // console.log('projectid',data?._id)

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
          <Card className={cn("overflow-hidden lg:max-w-screen-sm", className)}>
            <CardHeader className="p-0">
              <div className="relative grid">
                <div className="col-start-1 row-start-1 flex h-[240px] w-full items-center overflow-hidden">
                  {show ? (
                    <>
                      <CarouselCommon
                        data={data?.images}
                        linkurl={`${data._id ? "/project/" + data._id : "#"}`}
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
                <div className=" absolute  flex gap-2 right-2 top-2">
                  <button
                   
                    className="hover:bg-transparent"
                    onClick={() => {
                      startTransition(() => handleShortlist(!shortlist));
                    }}
                  >
                    <Icon
                      name="LuHeart"
                      className={cn(
                        "h-6 w-6   stroke-gray-500 rounded-full bg-white p-1 stroke-2 transition hover:scale-110",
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
                  <h3 className=" truncate font-semibold">
                    <Link
                      href={`${data?._id ? "/project/" + data?._id : "#"}`}
                      target="_blank"
                    >
                      {data?.project_name
                        ? data?.project_name
                        : ""}
                    </Link>
                  </h3>
                  <p className="text-xs font-medium text-muted-foreground">
                    {data?.locality
                      ? data?.locality
                      : ""}
                    ,{" "}
                    {data?.sub_region
                      ? data?.sub_region
                      : ""}
                  </p>
                </div>
                <div className="">
                  <Image src={logo} width={100} height={100} className="object-contain rounded-full h-10 w-10 border" alt="CompanyLogo"/>
                </div>
                
              </div>
              <div className="flex flex-wrap justify-between">
                {/* Available Rent */}
                <Link
                  href={`${
                    data?.rental_count &&
                    data?.rental_count
                      ? `/find-property/rent/?property_purpose=rent&searchQuery=${
                          data?.project_name
                            ? data?.project_name
                            : ""
                        }`
                      : "#"
                  }`}
                  className="text-xs text-muted-foreground"
                  target="_blank"
                >
                  Available Rent
                  <span className="ml-2 text-sm font-medium text-[#0803FF]">
                    {data.rental_count
                      ? data.rental_count
                      : 0}
                  </span>
                </Link>

                {/* Available Sale */}
                <Link
                  href={`${
                    data.sale_count &&
                    data.sale_count
                      ? `/find-property/sale/?property_purpose=sale&searchQuery=${
                          data?.project_name
                            ? data?.project_name
                            : ""
                        }`
                      : "#"
                  }`}
                  className="text-xs text-muted-foreground"
                  target="_blank"
                >
                  Available Sale
                  <span className="ml-2 text-sm font-medium text-[#0803FF]">
                    {data?.sale_count
                      ? data?.sale_count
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
                            {/* <ShareCard
                              photos={photos[0]}
                              name={listing.listing_details?.listing_name}
                              id={listingId}
                              bhk={listing?.listing_details?.bhk?.name}
                              fullUrl={fullUrl}
                              price={SharePrice}
                            /> */}
                            {<PriceTabContent projectId={data?._id}/>}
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
