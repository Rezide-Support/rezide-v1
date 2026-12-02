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
import { Badge } from "../ui/badge";

interface CarouselCommonProps {
  data?: any;
  height?: number;
  linkurl?: any;
  targetBlank?: string;
  label?: string;
  imageClassName?: string;
  imageContainerClassName?: string;
}

const CarouselCommon = ({
  data,
  height,
  linkurl,
  targetBlank,
  label,
  imageClassName,
  imageContainerClassName,
}: CarouselCommonProps) => {
  const [imageLoaded, setImageLoaded] = React.useState(false);
  const images = data?.length > 0 ? data : "";
  const [api, setApi] = React.useState<CarouselApi>();
  const [thumbApi, setThumbApi] = React.useState<CarouselApi>();
  const [current, setCurrent] = React.useState(0);
  const [count, setCount] = React.useState(0);

  const Blank = targetBlank ? targetBlank : ``;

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
      <div className="group">
        <Carousel setApi={setApi} className={cn("group/image relative w-full", height && `h-[${height}px]`)}>
          <CarouselContent>
            {images &&
              images.length > 0 &&
              images.slice(0, 5).map((item: any, index: number) => {
                const image = item.url
                  ? `https://cdn.rezide.in/images/${item.url}.jpeg`
                  : "/assets/image/empty.gif";
                return (
                  <React.Fragment key={index}>
                    <CarouselItem>
                      {imageLoaded ? (
                        <>
                          <Link href={linkurl} target="_blank">
                            <div className={cn("relative h-[300px] w-full", imageContainerClassName)}>
                              <Image
                                src={image}
                                width={1600}
                                height={600}
                                className={cn("h-full w-full bg-secondary object-cover", imageClassName)}
                                alt=""
                                priority
                                onLoad={handleImageLoad}
                              />
                              {label && (
                                <div className="absolute  right-4 bottom-13.25 flex w-full justify-end">
                                  <Badge className="">{label}</Badge>
                                </div>
                              )}
                            </div>
                          </Link>
                          {/* <div className="absolute left-0 right-0 top-10 flex w-full justify-center">
                                <Badge className="">
                                  {item?.label ? `` : "Sample Flat"}
                                </Badge>
                              </div> */}
                        </>
                      ) : (
                        <Image
                          src={"/assets/image/gray-bg.png"}
                          width={1600}
                          height={600}
                          className="h-full w-full bg-secondary object-cover"
                          alt=""
                          priority
                          onLoad={handleImageLoad}
                        />
                      )}
                    </CarouselItem>
                  </React.Fragment>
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

export default CarouselCommon;
