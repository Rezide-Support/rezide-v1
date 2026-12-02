import React from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";
interface BannerProps {
  image?: any;
  className?: string;
  children?: React.ReactNode;
}
// 50% 30%
const Banner = ({ image, children, className }: BannerProps) => {
  return (
    <>
      <div className="grid">
        <div
          className={cn(
            "col-start-1 row-start-1 flex h-[470px] w-auto items-center  lg:h-[660px]",
            className
          )}
        >
          {image && (
            <Image
              src={`${image ? image : ""}`}
              height={1440}
              width={702}
              alt=""
              priority
              className="h-full w-full object-cover"
              style={{ objectPosition: "50% 25%" }}
            />
          )}
        </div>
        {children}
      </div>
    </>
  );
};

export default Banner;
