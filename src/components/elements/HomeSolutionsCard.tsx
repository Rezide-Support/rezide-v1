import React, { useState } from "react";
import { Card, CardFooter } from "../ui/card";
import { Button } from "../ui/button";
import { ChevronRight } from "lucide-react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useIsMobile } from "@/hooks/use-mobile";
import Image from "next/image";
import { useMediaQuery } from "@/hooks/useMediaQuery";

const HomeSolutionsCard = ({
  card,
  index,
  className,
  type,
}: {
  card: any;
  index: number;
  className?: string;
  type?: string;
}) => {
  const router = useRouter();
  const isMobile = useIsMobile();
  const isDesktop = useMediaQuery("(min-width: 1440px)");
  const isMacDesktop = useMediaQuery(
    "(min-width: 1280px) and (max-width: 1440px)"
  );
  return (
    <Link href={"https://brokers.rezide.in/"} target="_blank">
      {type !== "broker" && (
        <>
          <Card
            key={index}
            className={`relative flex h-[21rem] flex-col items-center justify-center overflow-hidden rounded-lg border border-none border-gray-300 shadow-md ${card?.background} ${className}`}
          >
            <div className="flex h-full flex-col items-center px-2 py-2 md:p-4">
              <h1 className="text-md break-inside-avoid text-center font-semibold md:text-xs lg:text-lg">
                {card.title}
              </h1>
              {/* <p className='text-xs sm:text-sm text-gray-600'>{card.description}</p> */}
            </div>
            <div className="absolute bottom-0 flex h-64 w-full justify-center md:h-44 lg:h-full">
              <img
                src={card.image}
                alt={`solution card ${index + 1}`}
                className={
                  card?.imageStyle ||
                  "relative bottom-12 h-full w-full rounded-t-lg object-cover object-top sm:-bottom-20"
                }
              />
            </div>
            {/* <Button className="absolute w-80 bottom-2 left-1/2 transition-all transform translate-y-12 duration-500 -translate-x-1/2 bg-black sm:w-60 opacity-0 text-white rounded group-hover:translate-y-0 group-hover:opacity-100">
        Explore More <ChevronRight className="w-10 h-10" />
      </Button> */}
            {/* <CardFooter className={` w-full absolute bottom-0 h-fit p-0 rounded-b-lg text-white ${card?.footerBackground}`}>
        <Button variant={'ghost'} className="w-full hover:bg-transparent">
          Explore More <ChevronRight className="w-10 h-10" />
        </Button>
      </CardFooter> */}
          </Card>
        </>
      )}

      {type === "broker" && (
        <>
          {isMobile ? (
            <>
              <Card
                key={index}
                className={`relative flex h-[21rem] flex-col items-center justify-center overflow-hidden rounded-lg border border-none border-gray-300 shadow-md ${card?.background} ${className}`}
              >
                <div className="flex h-full flex-col items-center px-2 py-2 md:p-4">
                  <h1 className="text-md break-inside-avoid text-center font-semibold md:text-xs lg:text-lg">
                    {card.title}
                  </h1>
                  {/* <p className='text-xs sm:text-sm text-gray-600'>{card.description}</p> */}
                </div>
                <div className="absolute bottom-0 flex h-72 w-full justify-center md:h-44 lg:h-full">
                  <img
                    src={card.image}
                    alt={`solution card ${index + 1}`}
                    className={
                      card?.imageStyle ||
                      "relative bottom-12 h-full w-full rounded-t-lg object-cover object-top sm:-bottom-20"
                    }
                  />
                </div>
                {/* <Button className="absolute w-80 bottom-2 left-1/2 transition-all transform translate-y-12 duration-500 -translate-x-1/2 bg-black sm:w-60 opacity-0 text-white rounded group-hover:translate-y-0 group-hover:opacity-100">
        Explore More <ChevronRight className="w-10 h-10" />
      </Button> */}
                {/* <CardFooter className={` w-full absolute bottom-0 h-fit p-0 rounded-b-lg text-white ${card?.footerBackground}`}>
        <Button variant={'ghost'} className="w-full hover:bg-transparent">
          Explore More <ChevronRight className="w-10 h-10" />
        </Button>
      </CardFooter> */}
              </Card>
            </>
          ) : (
            <>
              <Card
                key={index}
                className={`relative ${isDesktop && "sm:min-w-[650px]"} ${isMacDesktop && "min-w-[560px]"} flex h-[21rem] items-center justify-between overflow-hidden rounded-lg border border-none border-gray-300 shadow-md sm:max-w-[651px] ${card?.background} ${className}`}
              >
                <div className="flex h-full flex-col items-center justify-center gap-5 px-2 py-2 md:p-4">
                  <h1 className="text-md w-full text-nowrap text-center font-semibold md:text-xs lg:text-[1.55rem]">
                    {card.title}
                  </h1>
                  {/* <p className="text-wrap text-xs text-gray-600 sm:text-sm">
                    {card.description}
                  </p> */}
                </div>
                <div className="min-h-full min-w-full">
                  <Image
                    width={1000}
                    height={1000}
                    src={card.image}
                    alt={`solution card ${index + 1}`}
                    className={
                     card.desktopImageStyle|| "relative right-10 top-5 h-[30rem] w-full rounded-t-lg object-contain object-top"
                    }
                  />
                </div>
                {/* <div className='w-full h-64 md:h-44 lg:h-full flex  justify-center'>

      </div> */}
                {/* <Button className="absolute w-80 bottom-2 left-1/2 transition-all transform translate-y-12 duration-500 -translate-x-1/2 bg-black sm:w-60 opacity-0 text-white rounded group-hover:translate-y-0 group-hover:opacity-100">
        Explore More <ChevronRight className="w-10 h-10" />
      </Button> */}
                {/* <CardFooter className={` w-full absolute bottom-0 h-fit p-0 rounded-b-lg text-white ${card?.footerBackground}`}>
        <Button variant={'ghost'} className="w-full hover:bg-transparent">
          Explore More <ChevronRight className="w-10 h-10" />
        </Button>
      </CardFooter> */}
              </Card>
            </>
          )}
        </>
      )}
    </Link>
  );
};

export default HomeSolutionsCard;
