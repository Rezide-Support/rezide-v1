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
import ClientBox from "./ClientBox";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { Icon } from "@/components/elements/Icon";
import { cn } from "@/lib/utils";

export function ClientSlider() {
  const isDesktop = useMediaQuery("(min-width: 992px)");
  const [api, setApi] = React.useState<CarouselApi>();
  const [thumbApi, setThumbApi] = React.useState<CarouselApi>();
  const [current, setCurrent] = React.useState(0);

  const handleClick = (index: number) => {
    api?.scrollTo(index);
  };

  const onSelect = React.useCallback(() => {
    if (!thumbApi) return;
    thumbApi.scrollTo(api?.selectedScrollSnap() as number);
  }, [api, thumbApi]);

  React.useEffect(() => {
    if (!api) {
      return;
    }
    setCurrent(api.selectedScrollSnap() + 1);

    api.on("select", () => {
      setCurrent(api.selectedScrollSnap() + 1);
    });

    onSelect();
    api?.on("select", onSelect);
    api?.on("reInit", onSelect);
  }, [api, onSelect]);

  return (
    <>
      <div className="">
        {isDesktop ? (
          <>
            {" "}
            <Carousel
              opts={{
                align: "center",
              }}
              className="w-full"
            >
              <CarouselContent>
                <CarouselItem className="basis-1 md:basis-1 lg:basis-1/2 xl:basis-1/2">
                  <ClientBox />
                </CarouselItem>
                <CarouselItem className="basis-1 md:basis-1 lg:basis-1/2 xl:basis-1/2">
                  <ClientBox />
                </CarouselItem>
                <CarouselItem className="basis-1 md:basis-1 lg:basis-1/2 xl:basis-1/2">
                  <ClientBox />
                </CarouselItem>
                <CarouselItem className="basis-1 md:basis-1 lg:basis-1/2 xl:basis-1/2">
                  <ClientBox />
                </CarouselItem>
                <CarouselItem className="basis-1 md:basis-1 lg:basis-1/2 xl:basis-1/2">
                  <ClientBox />
                </CarouselItem>
              </CarouselContent>
            </Carousel>
          </>
        ) : (
          <>
            {" "}
            <Carousel
              opts={{
                align: "center",
              }}
              className="w-96 md:w-[707px]"
            >
              <CarouselContent className="items-center">
                <CarouselItem>
                  <ClientBox />
                </CarouselItem>
                <CarouselItem>
                  <ClientBox />
                </CarouselItem>
                <CarouselItem>
                  <ClientBox />
                </CarouselItem>
                <CarouselItem>
                  <ClientBox />
                </CarouselItem>
                <CarouselItem>
                  <ClientBox />
                </CarouselItem>
              </CarouselContent>
              <div className="group/thumbnail flex w-full items-center justify-center">
                <Carousel setApi={setThumbApi}>
                  <CarouselContent className="ml-0 justify-center">
                    {[1, 2, 3, 4, 5].map((item: number) => (
                      <CarouselItem
                        key={item}
                        className={cn(
                          "basis-1/12 pl-0 opacity-50 transition-opacity hover:opacity-100",
                          current === item &&
                            "embla-thumbs__slide--selected opacity-100"
                        )}
                        onClick={() => handleClick(item)}
                      >
                        <Icon
                          name="LuDot"
                          className={cn(
                            "h-12 w-12",
                            current === item
                              ? "fill-white stroke-black"
                              : "fill-black stroke-black"
                          )}
                        />
                      </CarouselItem>
                    ))}
                  </CarouselContent>
                </Carousel>
              </div>
            </Carousel>
          </>
        )}
      </div>
    </>
  );
}
