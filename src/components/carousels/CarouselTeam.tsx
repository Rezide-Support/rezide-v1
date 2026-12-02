"use client";
import * as React from "react";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";
import TeamCard from "../elements/TeamCard";

interface CarouselTeamProps {
  managers?: any[];
  agents?: any[];
  isAgent?: boolean;
}

export function CarouselTeam({
  managers,
  agents,
  isAgent = false,
}: CarouselTeamProps) {
  const plugin = React.useRef(
    Autoplay({ delay: 2000, stopOnInteraction: true })
  );
  return (
    <>
      <div className="hidden md:block">
        <Carousel
          opts={{
            align: "center",
          }}
          className="w-full"
        >
          <CarouselContent>
            {managers?.map((manager, index) => (
              <CarouselItem
                key={manager?._id}
                className="md:basis-1/2 lg:basis-1/3 xl:basis-1/4"
              >
                <TeamCard
                  data={manager}
                  type={manager?.isOwner ? "Owner" : "Manager"}
                  isAgent={isAgent}
                />
              </CarouselItem>
            ))}
            {agents?.map((agent, index) => (
              <CarouselItem
                key={agent?._id}
                className="md:basis-1/2 lg:basis-1/3 xl:basis-1/4"
              >
                <TeamCard data={agent} type="Agent" isAgent={isAgent} />
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="hidden md:flex" />
          <CarouselNext className="hidden md:flex" />
        </Carousel>
      </div>
      <div className="flex md:hidden">
        <Carousel
          opts={{
            align: "center",
          }}
          className="w-full"
          onMouseEnter={plugin.current.stop}
          onMouseLeave={plugin.current.reset}
        >
          <CarouselContent>
            {managers?.map((manager, index) => (
              <CarouselItem key={manager?._id}>
                <TeamCard
                  data={manager}
                  type={manager?.isOwner ? "Owner" : "Manager"}
                  isAgent={isAgent}
                />
              </CarouselItem>
            ))}
            {agents?.map((agent, index) => (
              <CarouselItem key={agent?._id}>
                <TeamCard data={agent} type="Agent" isAgent={isAgent} />
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
      </div>
    </>
  );
}
