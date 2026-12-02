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
import TestimonialCard from "../elements/TestimonialCard";

export function CarouselTestimonial() {
  const plugin = React.useRef(
    Autoplay({ delay: 2000, stopOnInteraction: true })
  );
  return (
    <>
      <div className="flex justify-center">
        <Carousel
          opts={{
            align: "center",
          }}
          className="max-w-xs md:max-w-fit"
          onMouseEnter={plugin.current.stop}
          onMouseLeave={plugin.current.reset}
        >
          <CarouselContent>
            <CarouselItem>
              <TestimonialCard />
            </CarouselItem>
            <CarouselItem>
              <TestimonialCard />
            </CarouselItem>
            <CarouselItem>
              <TestimonialCard />
            </CarouselItem>
            <CarouselItem>
              <TestimonialCard />
            </CarouselItem>
          </CarouselContent>
          <CarouselPrevious className="hidden lg:flex" />
          <CarouselNext className="hidden lg:flex" />
        </Carousel>
      </div>
    </>
  );
}
