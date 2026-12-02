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

interface ProjectCardProps {
  projectID?: any;
}

export const ProjectCardTwo = ({ projectID }: ProjectCardProps) => {
  const { push } = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const dispatch = useAppDispatch();
  const [addingToCompare, setAddingToCompare] = React.useState(false);

  const { userInfo } = useAppSelector((state) => state.auth);
  const { projects } = useAppSelector((state) => state.compare);

  const { data: getData } = useGetProjectQuery(projectID);

  const data = getData ? getData?.project : null;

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

  return (
    <>
      <Card className="overflow-hidden lg:max-w-screen-sm">
        <CardHeader className="p-0">
          <div className="relative grid">
            <div className="col-start-1 row-start-1 flex h-[240px] w-full items-center overflow-hidden">
              <CarouselCommon
                data={data?.media?.images}
                linkurl={`${data?._id ? "/project/" + data?._id : "#"}`}
                height={240}
              />
            </div>
            <div className=" absolute right-2 top-2">
              <Button
                variant={"ghost"}
                size={"icon"}
                className="hover:bg-transparent"
                onClick={() => {
                  startTransition(() => handleShortlist(!shortlist));
                }}
              >
                <Icon
                  name="LuHeart"
                  className={cn(
                    "h-6 w-6 fill-gray-600/50 stroke-white stroke-2 transition hover:scale-110",
                    shortlist && "fill-red-500/50",
                    shortlist && isShortlisted && "fill-red-500",
                    !shortlist && isShortlisted && "fill-gray-600/10"
                  )}
                />
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent className="px-4 py-2">
          <div className="mb-2 flex justify-between">
            <div>
              <h3 className=" truncate font-semibold">
                <Link href={`${data?._id ? "/project/" + data?._id : "#"}`}>
                  {data?.general_information?.project_name
                    ? data?.general_information?.project_name
                    : ""}
                </Link>
              </h3>
              <p className="text-xs font-medium text-muted-foreground">
                {data?.locality_and_address?.address?.locality
                  ? data?.locality_and_address?.address?.locality
                  : ""}
                {data?.locality_and_address?.address?.sub_region
                  ? data?.locality_and_address?.address?.sub_region
                  : ""}
              </p>
            </div>
            {addingToCompare ? (
              <Icon name="LuLoaderCircle" className="h-6 w-6 animate-spin" />
            ) : (
              <Button
                variant={"ghost"}
                size={"icon"}
                className={cn("rounded-full")}
                onClick={addToCompareHandler}
              >
                <Icon
                  name="LuScale"
                  className={cn(
                    "h-6 w-6 stroke-2  text-muted-foreground hover:text-primary",
                    projects &&
                      projects?.find(
                        (listing: Record<string, any>) =>
                          listing._id === data?._id
                      ) &&
                      "fill-green-500 text-green-500"
                  )}
                />
              </Button>
            )}
          </div>
          <div className="flex flex-wrap justify-between">
            {/* <Link
              href={`${
                data.total_listing_rental_count &&
                data.total_listing_rental_count
                  ? `/find-property/rent/?property_purpose=rent&searchQuery=${
                      data?.general_information?.project_name
                        ? data?.general_information?.project_name
                        : ""
                    }`
                  : "#"
              }`}
              className="text-xs text-muted-foreground"
            >
              Available Rent
              <span className="ml-2 text-sm font-medium text-[#0803FF]">
                {data.total_listing_rental_count
                  ? data.total_listing_rental_count
                  : 0}
              </span>
            </Link>
            <Link
              href={`${
                data.total_listing_sale_count && data.total_listing_sale_count
                  ? `/find-property/sale/?property_purpose=sale&searchQuery=${
                      data?.general_information?.project_name
                        ? data?.general_information?.project_name
                        : ""
                    }`
                  : "#"
              }`}
              className="text-xs text-muted-foreground"
            >
              Available Sale
              <span className="ml-2 text-sm font-medium text-[#0803FF]">
                {data.total_listing_sale_count
                  ? data.total_listing_sale_count
                  : 0}
              </span>
            </Link> */}
          </div>
        </CardContent>
      </Card>
    </>
  );
};
