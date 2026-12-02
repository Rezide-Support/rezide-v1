import React from "react";
import { Card } from "../ui/card";
import { ScrollArea } from "../ui/scroll-area";
import Image from "next/image";
import { cn } from "@/lib/utils";
import SectionTitle from "./SectionTitle";
import AmenityCard from "./AmenityCard";

interface AmenitiesCardProps {
  data?: any;
  className?: string;
}

const AmenitiesCard = ({ className, data }: AmenitiesCardProps) => {
  return (
    <>
      <Card
        className={cn(
          "mt-3 h-auto rounded-xl bg-[#FAFAF9] shadow-md before:blur-3xl lg:h-[666px] lg:rounded-md lg:border lg:border-[#BDBDBD] lg:shadow-none",
          className
        )}
      >
        <ScrollArea className="lg:h-full">
          <div className="p-5">
            <SectionTitle title="Property amenities" />
            <div className="mb-10 mt-5 grid grid-cols-2 gap-4 lg:grid-cols-4">
              {data?.apartmentAmenities &&
                data?.apartmentAmenities.length > 0 &&
                data?.apartmentAmenities.map((item: any, index: number) => {
                  const icon = `https://api.rezide.in/v1/admin/repository/amenities/icon/${item}.svg`;
                    return (
                      <AmenityCard
                        key={index}
                        image={icon ? icon : "/assets/icons/1.svg"}
                        title={item}
                      />
                    );
                  // <div
                  //   className="grid justify-center gap-4 rounded border border-[#C6C6C6] bg-[#fff] px-[15px] py-[16px]"
                  //   key={index}
                  // >
                  //   <Image
                  //     src={`https://api.rezide.in/v1/admin/repository/amenities/icon/${item}.svg`}
                  //     width={24}
                  //     height={24}
                  //     alt=""
                  //     priority
                  //     className="m-auto"
                  //   />
                  //   <p className="text-center text-sm font-normal text-[#6D6D6D]">
                  //     {item}
                  //   </p>
                  // </div>
})}
              {/* <div className="grid justify-center gap-4 rounded border border-[#C6C6C6] bg-[#fff] px-[15px] py-[16px]">
                <Image
                  src={"/assets/icons/Bar unit.svg"}
                  width={24}
                  height={24}
                  alt=""
                  priority
                  className="m-auto"
                />
                <p className="text-sm font-normal text-[#6D6D6D]">Bar unit</p>
              </div> */}
            </div>
            <SectionTitle title="Furnishing amenities" />
            <div className="mb-10 mt-5 grid grid-cols-2 gap-4 lg:grid-cols-4">
              {data?.furnishingAmenities &&
                data?.furnishingAmenities.length > 0 &&
                data?.furnishingAmenities.map((item: any, index: number) => {
                  const icon = `https://api.rezide.in/v1/admin/repository/amenities/icon/${item}.svg`;
                    return (
                      <AmenityCard
                        key={index}
                        image={icon ? icon : "/assets/icons/1.svg"}
                        title={item}
                      />
                    );
                  // <div
                  //   className="grid justify-center gap-4 rounded border border-[#C6C6C6] bg-[#fff] px-[15px] py-[16px]"
                  //   key={index}
                  // >
                  //   <Image
                  //     src={`https://api.rezide.in/v1/admin/repository/amenities/icon/${item}.svg`}
                  //     width={24}
                  //     height={24}
                  //     alt=""
                  //     priority
                  //     className="m-auto"
                  //   />
                  //   <p className="text-center text-sm font-normal text-[#6D6D6D]">
                  //     {item}
                  //   </p>
                  // </div>
})}
              {/* <div className="grid justify-center gap-4 rounded border border-[#C6C6C6] bg-[#fff] px-[15px] py-[16px]">
                <Image
                  src={"/assets/icons/Bar unit.svg"}
                  width={24}
                  height={24}
                  alt=""
                  priority
                  className="m-auto"
                />
                <p className="text-sm font-normal text-[#6D6D6D]">Bar unit</p>
              </div> */}
            </div>
          </div>
        </ScrollArea>
      </Card>
    </>
  );
};

export default AmenitiesCard;
