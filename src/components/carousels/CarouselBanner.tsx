import React, { useCallback } from "react";
import { EmblaOptionsType, EmblaCarouselType } from "embla-carousel";
import useEmblaCarousel from "embla-carousel-react";
import { DotButton, useDotButton } from "./EmblaCarouselDotButton";
import {
  PrevButton,
  NextButton,
  usePrevNextButtons,
} from "./EmblaCarouselArrowButtons";
import Autoplay from "embla-carousel-autoplay";
import Image from "next/image";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

type PropType = {
  slides?: any;
  options?: any;
};

const CarouselBanner: React.FC<PropType> = (props) => {
  const { slides, options } = props;
  const plugin = React.useRef(
    Autoplay({ delay: 2000, stopOnInteraction: true })
  );
  const images =
    slides && slides?.length > 0
      ? slides
      : [
          {
            label: "",
            url: "",
            _id: "",
          },
        ];
  return (
    <>
      <Carousel
        className="w-full"
        onMouseEnter={plugin.current.stop}
        onMouseLeave={plugin.current.reset}
      >
        <CarouselContent>
          {images &&
            images.length > 0 &&
            images.map((item: any, index: number) => {
              const image = item.url
                ? `https://api.rezide.in/v1/admin/file/upload/${item.url}`
                : "/assets/image/empty.gif";
              return (
                <CarouselItem key={index}>
                  <Image
                    className="h-full w-full object-cover"
                    src={image}
                    width={1600}
                    height={460}
                    alt=""
                  />
                </CarouselItem>
              );
            })}
        </CarouselContent>
        <div className="">
          <CarouselPrevious className="absolute left-6 hidden disabled:opacity-0 md:flex" />
          <CarouselNext className="absolute right-6 hidden disabled:opacity-0 md:flex" />
        </div>
      </Carousel>
      {/* <div className="embla">
        <div className="embla__viewport">
          <div className="embla__container">
            {slides &&
              slides.length > 0 &&
              slides.map((item: any, index: number) => (
                <div className="embla__slide" key={index}>
                  <div className="embla__slide__number">
                    <span>{index + 1}</span>
                  </div>
                  <Image
                    className="embla__slide__img"
                    src={`https://api.rezide.in/v1/admin/file/upload/${item.url}`}
                    width={1000}
                    height={1000}
                    alt="Your alt text"
                  />
                </div>
              ))}
          </div>
        </div>
      </div> */}
    </>
  );
};

export default CarouselBanner;
