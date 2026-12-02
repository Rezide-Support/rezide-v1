"use client";
import React from "react";
import { Separator } from "@/components/ui/separator";
import { ProjectCard } from "@/components/elements/ProjectCard";
import { useAppSelector } from "@/lib/hooks";
import { useGetViewedQuery } from "@/lib/slice/api/listingApiSlice";
import Image from "next/image";
import { ProjectCard2 } from "@/components/elements/ProjectCard2";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { ProjectFullWidthCard } from "@/components/elements/ProjectFullWidthCard";
interface ProjectShortlistItem {
  timestamp: string;
  // Add other properties as needed
}

interface ProjectShortlistGroup {
  timestamp: string;
  children: ProjectShortlistItem[];
}

const Project = () => {
  const { userInfo } = useAppSelector((state) => state.auth);

  const { data: projectViewed, isLoading: isSaleShortlistLoading } =
    useGetViewedQuery(`${userInfo?.data?.id}?type=project`, {
      skip: !userInfo?.data,
    });

  const rentals = projectViewed?.result?.visits?.filter(
    (listing: any) => listing?.type === "project"
  );

  const projectsShortlist: ProjectShortlistGroup[] = (rentals || [])
    .reduce((acc: ProjectShortlistGroup[], curr: ProjectShortlistItem) => {
      const idx = acc.findIndex(
        (item: ProjectShortlistGroup) =>
          new Date(item.timestamp).toDateString() ===
          new Date(curr.timestamp).toDateString()
      );
      const obj: ProjectShortlistGroup = {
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

    const isMobile = useMediaQuery("(max-width: 768px)");

  return (
    <>
      {projectsShortlist && projectsShortlist.length > 0 ? (
        projectsShortlist.map((item: any, index: number) => {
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
              <div className="mb-10 flex flex-col gap-4">
                {item?.children.map((listing: any, index: number) => {
                  return (
                    <div className="" key={index}>
                      <ProjectFullWidthCard
                        projectID={listing?.listing_id}
                        show={true}
                        isCard={true}
                       
                      />
                    </div>
                  );
                })}
              </div>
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

export default Project;
