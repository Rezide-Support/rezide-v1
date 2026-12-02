import * as React from "react";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

interface CarouselComponentsProps {
  slides?: any;
}

export function CarouselComponents({ slides }: CarouselComponentsProps) {
  return (
    <Carousel
      opts={{
        align: "center",
      }}
      className="w-full"
    >
      <CarouselContent>
        {slides.map((item: string[], index: number) => (
          <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
            {item}
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious className="hidden md:flex" />
      <CarouselNext className="hidden md:flex" />
    </Carousel>
  );
}
