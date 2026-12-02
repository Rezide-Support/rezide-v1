"use client";
import React from "react";
import { Separator } from "@/components/ui/separator";
import { ListingCard } from "@/components/elements/ListingCard";
import { useAppSelector } from "@/lib/hooks";
import {
  useGetListingsByListingIDMutation,
  useGetSharedQuery,
} from "@/lib/slice/api/listingApiSlice";
import Image from "next/image";
import { useMediaQuery } from "@/hooks/useMediaQuery";
interface RentalShortlistItem {
  timestamp: string;
  // Add other properties as needed
}

interface RentalShortlistGroup {
  timestamp: string;
  children: RentalShortlistItem[];
}

const Sale = ({ status }: { status?: string }) => {
  const [listings, setListings] = React.useState<any>([]);
  const { userInfo } = useAppSelector((state: any) => state.auth);

  let args: { mobile_no: string; status?: string } = {
    mobile_no: userInfo?.data?.phone?.replace("+", ""),
  };

  if (status) {
    args.status = status;
  }

  const { data: shared, isLoading: isSharedLoading } = useGetSharedQuery(args, {
    skip: !userInfo?.data,
  });

  const [getlistings] = useGetListingsByListingIDMutation();

  React.useEffect(() => {
    const fetchData = async () => {
      if (shared && shared?.data?.length > 0) {
        try {
          const listingData = shared?.data?.map(async (item: any) => {
            const response = await getlistings(item?.listing_id?._id);
            if ("data" in response) {
              return {
                listing_id: item?.listing_id?._id,
                type: response?.data?.commercial_details?.property_purpose,
                timestamp: item.createdAt,
              };
            }
            throw new Error("Invalid response");
          });

          const lists = await Promise.all(listingData);
          setListings(lists);
        } catch (error) {
          console.error("Error fetching data:", error);
        }
      }
    };

    fetchData();
  }, [shared, getlistings]);

  const rentals = listings?.filter((listing: any) => listing?.type === "sale");

  const resalesViewed: RentalShortlistGroup[] = (rentals || [])
    .reduce((acc: RentalShortlistGroup[], curr: RentalShortlistItem) => {
      const idx = acc.findIndex(
        (item: RentalShortlistGroup) =>
          new Date(item.timestamp).toDateString() ===
          new Date(curr.timestamp).toDateString()
      );
      const obj: RentalShortlistGroup = {
        timestamp: curr.timestamp,
        children: [],
      };
      if (idx < 0) {
        obj.children = [];
        obj.children.push(curr);
        obj.children = obj.children.toSorted(
          (a: any, b: any) =>
            new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
        );
        acc.push(obj);
      } else {
        acc[idx].children.push(curr);
        acc[idx].children = acc[idx].children.toSorted(
          (a: any, b: any) =>
            new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
        );
      }
      return acc;
    }, [])
    .toSorted(
      (a: any, b: any) =>
        new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
    );

  const sortResalesViewed = resalesViewed.find((item: any) =>
    item.children.toSorted(
      (a: any, b: any) =>
        new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
    )
  );
  const isDesktop = useMediaQuery("(min-width: 992px)");
  return (
    <>
      {resalesViewed && resalesViewed.length > 0 ? (
        resalesViewed.map((item: any, index: number) => {
          return (
            <div key={index}>
              <div className="my-10 flex items-center justify-between">
                <Separator className="w-[30%] md:w-[40%]" />
                <div className="rounded-[16px] bg-[#EAEAEA] p-2 text-xs font-semibold text-[#6D6D6D]">
                  {item["timestamp"]
                    ? new Date(item["timestamp"]).toLocaleDateString("en-US", {
                        month: "short",
                        day: "2-digit",
                        year: "numeric",
                      })
                    : "NA"}
                </div>
                <Separator className="w-[30%] md:w-[40%]" />
              </div>
              {item?.children.map((listing: any, index: number) => {
                return (
                  <div className="mb-10" key={index}>
                    {isDesktop ? (
                      <ListingCard
                        listingId={listing?.listing_id}
                        isLoading={isSharedLoading}
                        variant={"horizontal"}
                        size={"xl"}
                        show={true}
                      />
                    ) : (
                      <ListingCard
                        listingId={listing?.listing_id}
                        isLoading={isSharedLoading}
                        show={true}
                      />
                    )}
                  </div>
                );
              })}
            </div>
          );
        })
      ) : (
        <>
          <div className="m-auto flex w-1/2 justify-center">
            <Image
              src="/assets/image/empty.gif"
              alt=""
              width={500}
              height={500}
              priority
            />
          </div>
        </>
      )}
    </>
  );
};

export default Sale;
