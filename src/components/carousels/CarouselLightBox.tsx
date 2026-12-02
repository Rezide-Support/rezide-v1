"use client";
import React from "react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel";
import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { Icon } from "../elements/Icon";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { FaTimesCircle } from "react-icons/fa";

interface CarouselLightBoxProps {
  data?: any;
}

const CarouselLightBox = ({ data }: CarouselLightBoxProps) => {
  const [imageLoaded, setImageLoaded] = React.useState(false);
  const images = data?.length > 0 ? data : "";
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

  const isDesktop = useMediaQuery("(min-width: 992px)");
  const handleImageLoad = () => {
    setImageLoaded(true);
  };
  return (
    <>
      <div className="group z-0">
        <Carousel setApi={setApi} className="group/image relative w-full">
          <CarouselContent>
            {images &&
              images.length > 0 &&
              images.slice(0, 3).map((item: any, index: number) => {
                return (
                  <CarouselItem key={index}>
                    {imageLoaded ? (
                      <>
                        <Image
                          src={item}
                          width={900}
                          height={500}
                          className="h-[500px] w-full rounded-xl bg-secondary object-cover"
                          alt=""
                          priority
                          onLoad={handleImageLoad}
                        />
                      </>
                    ) : (
                      <>
                        <Image
                          src={"/assets/image/gray-bg.png"}
                          width={900}
                          height={500}
                          className="h-[500px] w-full rounded-xl bg-secondary object-cover"
                          alt=""
                          priority
                          onLoad={handleImageLoad}
                        />
                      </>
                    )}
                  </CarouselItem>
                );
              })}
          </CarouselContent>
          {images && images.length > 1 && (
            <div className="opacity-0 transition-opacity group-hover/image:opacity-100">
              <CarouselPrevious className="pointer-events-auto absolute left-6 disabled:opacity-0" />
              <CarouselNext className="absolute right-6 disabled:opacity-0" />
            </div>
          )}
        </Carousel>

        <div className="group/thumbnail absolute bottom-0 flex w-full items-center justify-center">
          <Carousel setApi={setThumbApi}>
            <CarouselContent className="ml-0 justify-center">
              {images &&
                images.length > 0 &&
                images.slice(0, 5).map((item: any, index: number) => (
                  <CarouselItem
                    key={index}
                    className={cn(
                      "basis-1/12 pl-0 opacity-50 transition-opacity hover:opacity-100",
                      current === index + 1 &&
                        "embla-thumbs__slide--selected opacity-100"
                    )}
                    onClick={() => handleClick(index)}
                  >
                    <Icon name="LuDot" className="h-10 w-10 stroke-white" />
                  </CarouselItem>
                ))}
            </CarouselContent>
          </Carousel>
        </div>
      </div>
    </>
  );
};

export default CarouselLightBox;
