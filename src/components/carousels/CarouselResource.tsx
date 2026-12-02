import * as React from "react";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Card, CardHeader } from "../ui/card";
import { Button } from "../ui/button";
import { Icon } from "../elements/Icon";
import Autoplay from "embla-carousel-autoplay";
import ResourceCard from "../elements/ResourceCard";

export function CarouselResource() {
  const plugin = React.useRef(
    Autoplay({ delay: 2000, stopOnInteraction: true })
  );
  return (
    <>
      <div className="hidden pt-5 lg:block">
        <Carousel
          opts={{
            align: "center",
          }}
          className="w-full"
        >
          <CarouselContent>
            <CarouselItem className="md:basis-1/2 lg:basis-1/4">
              <ResourceCard />
            </CarouselItem>
            <CarouselItem className="md:basis-1/2 lg:basis-1/4">
              <ResourceCard />
            </CarouselItem>
            <CarouselItem className="md:basis-1/2 lg:basis-1/4">
              <ResourceCard />
            </CarouselItem>
            <CarouselItem className="md:basis-1/2 lg:basis-1/4">
              <ResourceCard />
            </CarouselItem>
            <CarouselItem className="md:basis-1/2 lg:basis-1/4">
              <ResourceCard />
            </CarouselItem>
          </CarouselContent>
          <CarouselPrevious className="hidden md:flex" />
          <CarouselNext className="hidden md:flex" />
        </Carousel>
      </div>
      <div className="flex pt-5 lg:hidden">
        <Carousel
          opts={{
            align: "center",
          }}
          className="w-full max-w-[23rem]"
          onMouseEnter={plugin.current.stop}
          onMouseLeave={plugin.current.reset}
        >
          <CarouselContent>
            <CarouselItem>
              <ResourceCard />
            </CarouselItem>
            <CarouselItem>
              <ResourceCard />
            </CarouselItem>
            <CarouselItem>
              <ResourceCard />
            </CarouselItem>
            <CarouselItem>
              <ResourceCard />
            </CarouselItem>
          </CarouselContent>
          {/* <CarouselPrevious />
      <CarouselNext /> */}
        </Carousel>
      </div>
    </>
  );
}
