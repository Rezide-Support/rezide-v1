"use client";
import React from "react";
import { Separator } from "@/components/ui/separator";
import { ListingCard } from "@/components/elements/ListingCard";
import { useAppSelector } from "@/lib/hooks";
import { useGetViewedQuery } from "@/lib/slice/api/listingApiSlice";
import Image from "next/image";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { ListingCard2 } from "@/components/elements/ListingCard2";
interface RentalShortlistItem {
  timestamp: string;
  // Add other properties as needed
}

interface RentalShortlistGroup {
  timestamp: string;
  children: RentalShortlistItem[];
}

const Sale = () => {
  const { userInfo } = useAppSelector((state) => state.auth);

  const { data: saleViewed, isLoading: isSaleShortlistLoading } =
    useGetViewedQuery(`${userInfo?.data?.id}`, {
      skip: !userInfo?.data,
    });

    console.log(saleViewed)

  const rentals = saleViewed?.result?.visits?.filter(
    (listing: any) => listing?.type === "sale"
  );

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
              <div className="my-10 flex items-center justify-between ">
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
                  <div className="mb-10 " key={index}>
                    {isDesktop ? (
                      <ListingCard
                        listingId={listing?.listing_id}
                        isLoading={isSaleShortlistLoading}
                        variant={"horizontal"}
                        size={"xl"}
                        show={true}
                      />
                    ) : (
                      <ListingCard
                        listingId={listing?.listing_id}
                        isLoading={isSaleShortlistLoading}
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
