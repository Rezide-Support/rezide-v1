"use client";
import * as React from "react";

import {
  Carousel,
  CarouselApi,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import TabCard from "./TabCard";
import { Icon } from "@/components/elements/Icon";
import { cn } from "@/lib/utils";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import Image from "next/image";

interface BrokerCommonSliderProps {
  slides: string[] | undefined;
}

export function BrokerCommonSlider({slides}: BrokerCommonSliderProps) {
  const isDesktop = useMediaQuery("(min-width: 992px)");
  const [api2, setApi2] = React.useState<CarouselApi>();
  const [thumbApi2, setThumbApi2] = React.useState<CarouselApi>();
  const [current2, setCurrent2] = React.useState(0);

  const handleClick2 = (index: number) => {
    api2?.scrollTo(index);
  };

  const onSelect2 = React.useCallback(() => {
    if (!thumbApi2) return;
    thumbApi2.scrollTo(api2?.selectedScrollSnap() as number);
  }, [api2, thumbApi2]);

  React.useEffect(() => {
    if (!api2) {
      return;
    }
    setCurrent2(api2.selectedScrollSnap() + 1);

    api2.on("select", () => {
      setCurrent2(api2.selectedScrollSnap() + 1);
    });

    onSelect2();
    api2?.on("select", onSelect2);
    api2?.on("reInit", onSelect2);
  }, [api2, onSelect2]);
  return (
    <>
      <div className="">
        <Carousel
          opts={{
            align: "center",
          }}
          setApi={setApi2}
          className="relative w-full"
        >
          <CarouselContent className="items-center">
            {slides?.map((image, index) => {
              return (
                <CarouselItem key={index}>
                  <figure>
                    <Image
                      src={`${image}`}
                      alt="phone"
                      width={700}
                      height={500}
                      className="m-auto h-[300px] object-scale-down md:h-[400px] lg:h-[500px]"
                      priority
                    />
                  </figure>
                </CarouselItem>
              );
            })}
          </CarouselContent>
          <CarouselPrevious className="absolute top-[52%] left-[58px] bottom-0 z-50 bg-transparent border-none text-white" />
          <CarouselNext className="absolute top-[50%] right-[58px] bottom-0 z-50 bg-transparent border-none text-white" />
        </Carousel>
        <div className="group/thumbnail flex w-full items-center justify-center">
          <Carousel setApi={setThumbApi2}>
            <CarouselContent className="ml-0 justify-center">
              {slides?.map((item, index) => {
                return (
                  <CarouselItem
                    key={item}
                    className={cn(
                      "basis-1/12 pl-0 opacity-50 transition-opacity hover:opacity-100",
                      current2 === index &&
                        "embla-thumbs__slide--selected opacity-100"
                    )}
                    onClick={() => handleClick2(index)}
                  >
                    <Icon
                      name="LuDot"
                      className={cn(
                        "h-12 w-12",
                        current2 === index
                          ? "fill-white stroke-white"
                          : "fill-white stroke-white"
                      )}
                    />
                  </CarouselItem>
                );
              })}
            </CarouselContent>
          </Carousel>
        </div>
      </div>
    </>
  );
}
