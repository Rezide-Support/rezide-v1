import React from "react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface StatusOfferProps {
  color: string;
  className: string;
  title: string;
  time: React.ReactNode;
}

export default function StatusOffer({
  color,
  className,
  title,
  time,
}: StatusOfferProps) {
  return (
    <>
      <div className="item-start relative ml-2 flex h-[80px] gap-8">
        <div className="left relative grid h-[80px] items-start gap-0">
          <span
            className={`border-${color} absolute left-[-7px] rounded-full border-2 bg-[#fff] p-[0.2rem]`}
          >
            <div className={`bg-${color} rounded-full p-[0.3rem]`}></div>
          </span>
          <span
            className={cn("ml-[1px] h-[100px] w-[1.5px] border-2", className)}
          ></span>
        </div>
        <div className="right relative grid h-[80px] items-start">
          <div className="">
            <Badge className={`bg-${color} rounded-full`}>{title}</Badge>
            <div className="mt-2 text-xs">{time}</div>
          </div>
        </div>
      </div>
    </>
  );
}
