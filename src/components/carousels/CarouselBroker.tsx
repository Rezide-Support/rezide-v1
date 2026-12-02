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
import BrokerCard from "../elements/BrokerCard";

interface CarouselBrokerProps {
  brokers?: any;
  filteredArray?: any;
}

export function CarouselBroker({
  brokers,
  filteredArray,
}: CarouselBrokerProps) {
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
            {brokers &&
              brokers?.map((item: any, index: number) => {
                return (
                  <CarouselItem
                    className="md:basis-1/2 lg:basis-1/4"
                    key={item._id}
                  >
                    <BrokerCard data={item} />
                  </CarouselItem>
                );
              })}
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
            {brokers &&
              brokers?.map((item: any, index: number) => {
                return (
                  <CarouselItem key={index}>
                    <BrokerCard data={item} filteredArray={filteredArray} />
                  </CarouselItem>
                );
              })}
          </CarouselContent>
          {/* <CarouselPrevious />
      <CarouselNext /> */}
        </Carousel>
      </div>
    </>
  );
}
