import React from "react";
import Image from "next/image";

import {
  Carousel,
  CarouselApi,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { cn } from "@/lib/utils";

type PropType = {
  slides: any;
  options?: any;
};

const CarouselProjectDetails: React.FC<PropType> = (props) => {
  const { slides, options } = props;
  const [api, setApi] = React.useState<CarouselApi>();
  const [thumbApi, setThumbApi] = React.useState<CarouselApi>();
  const [current, setCurrent] = React.useState(0);
  const [count, setCount] = React.useState(0);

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

    setCount(api.scrollSnapList().length);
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
      <div className="group">
        <Carousel setApi={setApi} className="group/image relative w-full">
          <CarouselContent>
            {slides &&
              slides.length > 0 &&
              slides.map((item: any, index: number) => (
                <CarouselItem key={index}>
                  <div className="relative h-[230px] w-full overflow-hidden lg:h-[470px]">
                    <Image
                      src={`https://cdn.rezide.in/images/${item.url}.jpeg`}
                      // width={1600}
                      // height={470}
                      fill
                      className="h-full w-full object-cover"
                      priority
                      alt=""
                    />
                  </div>
                  {item?.label && item.label.trim().length > 0 && (
                    <div className="absolute bottom-0 z-10 flex  w-full bg-[rgba(84,_84,_84,_0.7)] p-2 text-sm text-[#fff] lg:text-base">
                      {item?.label}
                    </div>
                  )}
                </CarouselItem>
              ))}
          </CarouselContent>
          {slides && slides.length > 1 && (
            <div className="opacity-0 transition-opacity group-hover/image:opacity-100">
              <CarouselPrevious className="pointer-events-auto absolute left-6 disabled:opacity-0" />
              <CarouselNext className="absolute right-6 disabled:opacity-0" />
            </div>
          )}
          {count > 0 && (
            <div className="absolute right-2 top-2 rounded-xl bg-[rgba(84,_84,_84,_0.7)] px-3 py-1 text-sm font-normal text-[#fff]">
              {current}/{count}
            </div>
          )}
        </Carousel>

        <div className="group/thumbnail mt-2">
          <Carousel setApi={setThumbApi} className="relative">
            <CarouselContent>
              {slides &&
                slides.length > 0 &&
                slides.map((item: any, index: number) => (
                  <CarouselItem
                    key={index}
                    className={cn(
                      "basis-1/3 opacity-50 hover:opacity-100 md:basis-1/2 lg:basis-1/4",
                      current === index + 1 &&
                        "embla-thumbs__slide--selected opacity-100"
                    )}
                    onClick={() => handleClick(index)}
                  >
                    <Image
                      src={`https://cdn.rezide.in/images/${item.url}.jpeg`}
                      width={100}
                      height={100}
                      className="h-[50px] w-full cursor-pointer object-cover lg:h-[117px]"
                      priority
                      alt=""
                    />
                  </CarouselItem>
                ))}
            </CarouselContent>
            {slides && slides.length > 1 && (
              <div className="opacity-0 transition-opacity group-hover/thumbnail:opacity-100">
                <CarouselPrevious className="absolute left-6 disabled:opacity-0" />
                <CarouselNext className="absolute right-6 disabled:opacity-0" />
              </div>
            )}
          </Carousel>
        </div>
      </div>
    </>
  );
};

export default CarouselProjectDetails;
