"use client";
import React, { Suspense } from "react";
import { Icon } from "@/components/elements/Icon";
import { cn } from "@/lib/utils";
import { useScrollDirection } from "@/hooks/useScrollDirection";
import Link from "next/link";
import { DrawerMenu } from "@/components/elements/DrawerMenu";
import { Button } from "@/components/ui/button";
import { CompareCard } from "@/components/elements/CompareCard";
import { AccountList } from "@/components/elements/AccountList";
import { SheetMenu } from "@/components/elements/SheetMenu";
import { ScrollArea } from "@/components/ui/scroll-area";
import { FiltertList } from "@/components/elements/FilterList";
import { useAppDispatch, useAppSelector, useAppStore } from "@/lib/hooks";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import SheetFilter from "@/components/elements/SheetFilter";
import { SignInForm } from "@/features/authentication/components/SignInForm";
import SheetSignIn from "@/components/elements/SheetSignIn";
import { SignIn } from "@/features/authentication/SignIn";
import { SignInMobile } from "@/features/authentication/SignInMobile";
import RequestVisit from "@/components/elements/RequestVisit";
import { toast } from "sonner";
import { addToCompare } from "@/lib/slice/compareSlice";
import {
  useAddShortlistMutation,
  useGetShortlistedQuery,
} from "@/lib/slice/api/listingApiSlice";
import { useGetProjectQuery } from "@/lib/slice/api/projectApiSlice";

export const MobileBottomNavProject = () => {
  const scrollDirection = useScrollDirection();
  const store = useAppStore();
  const { userInfo } = useAppSelector((state) => state.auth);
  const listings = useAppSelector((state) => state.compare?.listings);
  const projects = useAppSelector((state) => state.compare?.projects);
  const [addingToCompare, setAddingToCompare] = React.useState(false);
  const compareCount = listings?.length + projects?.length;
  const searchParams = useSearchParams();
  const { push } = useRouter();
  const dispatch = useAppDispatch();
  const pathname = usePathname();
  // Split the URL by "/"
  const parts = pathname.split("/");

  // Extract the project ID (last part of the URL)
  const projectID = parts[2];
  const { data: getproject, isLoading } = useGetProjectQuery(projectID);
  const project = getproject !== undefined ? getproject : "";

  const addToCompareHandler = () => {
    try {
      setAddingToCompare(true);
      if (userInfo?.data) {
        const compare =
          projects &&
          projects?.find(
            (project: Record<string, any>) => project._id === projectID
          );
        if (!compare) {
          if (projects && projects?.length >= 3) {
            toast.error("You can only compare 3 projects at a time");
            return;
          }
        }
        dispatch(addToCompare({ project: project?.project }));
        const checkCompare = projects?.some(
          (list: any) => list._id === projectID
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
      return item?.listing_id === projectID;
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
        args.set("listing_id", projectID);
        args.set("action", isShortlisted ? "remove" : "add");
        args.set("type", "project");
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

  return (
    <div
      className={cn(
        "fixed bottom-0 grid w-full translate-y-full grid-cols-2 gap-2 bg-secondary px-1 py-2.5 shadow-sm transition-all duration-200 ease-in-out lg:hidden",
        scrollDirection === "up" && "translate-y-0"
      )}
    >
      <Button
        type="button"
        variant={"outline"}
        className="flex items-center"
        onClick={addToCompareHandler}
      >
        <Icon
          name="LuScale"
          className={cn(
            "mr-1 h-4 w-4",
            userInfo &&
              projects &&
              projects?.find(
                (listing: Record<string, any>) => listing._id === projectID
              ) &&
              "fill-green-500 text-green-500"
          )}
        />
        Compare
        {projects &&
          projects?.find(
            (listing: Record<string, any>) => listing._id === projectID
          ) &&
          "d"}
      </Button>
      <Button
        type="button"
        className="flex items-center"
        onClick={() => {
          startTransition(() => handleShortlist(!shortlist));
        }}
      >
        <Icon
          name="LuHeart"
          className={cn(
            "mr-1 h-4 w-4",
            shortlist && "fill-red-500/50",
            shortlist && isShortlisted && "fill-red-500",
            !shortlist && isShortlisted && "fill-gray-600/10"
          )}
        />
        Shortlist{(shortlist || isShortlisted) && "ed"}
      </Button>
      {/* <Button variant={"outline"} asChild>
        <Link
          href="#"
          className="flex flex-col items-center justify-center gap-y-1 px-1"
        >
          Compare
        </Link>
      </Button>
      <DrawerMenu
        title="Request Visit"
        contentClassName="max-h-[90vh]"
        content={() => (
          <div className="mx-auto w-full max-w-md overflow-auto">
            <RequestVisit />
          </div>
        )}
      >
        <Button asChild>
          <Link
            href="#"
            className="flex flex-col items-center justify-center gap-y-1 px-1"
          >
            Shortlist
          </Link>
        </Button>
      </DrawerMenu> */}
    </div>
  );
};
