import React, { useEffect, useState } from "react";
import {
  Carousel,
  CarouselApi,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";
import { ProjectFullWidthCard } from "../elements/ProjectFullWidthCard";
import { useMediaQuery } from "@/hooks/useMediaQuery";

interface CarouselNearProjectProps {
  data?: any;
  projectID?: any;
}

export function CarouselNearProject({
  data,
  projectID,
}: CarouselNearProjectProps) {
  const [slideIndex, setSlideIndex] = useState<number>(1);
  const [api, setApi] = useState<CarouselApi>();
  const plugin = React.useRef(
    Autoplay({ delay: 2000, stopOnInteraction: true })
  );
  const isMobile = useMediaQuery("(max-width: 430px)");

  useEffect(() => {
    if (!api) return;

    api.on("scroll", () => {
      if (api.selectedScrollSnap() + 1 !== slideIndex) {
        setSlideIndex(api.selectedScrollSnap() + 1);
      }
    })
  }, [api]);

  return (
    <>
      <div className="block">
        <Carousel
          opts={{
            align: "center",
          }}
          className="w-full"
          setApi={setApi}
        >
          <CarouselContent>
            {data &&
              data.length > 0 &&
              data.map((item: any, index: number) => {
                const shouldShowListingCard = projectID !== item?._id;
                if (shouldShowListingCard) {
                  return (
                    <CarouselItem
                      key={index}
                    // className="md:basis-1/2 lg:basis-1/3"
                    >
                      {/* <ProjectCard projectID={item?._id} show={true} /> */}
                      <ProjectFullWidthCard projectData={item} />
                    </CarouselItem>
                  )
                }
              })
            }
          </CarouselContent>
          {data && data.length > 1 && (
            <>
              <CarouselPrevious className="hidden md:flex" />
              <CarouselNext className="hidden md:flex" />
            </>
          )}
          {
            isMobile && data && data.length > 0 && (
              <div className="w-full flex justify-center items-center my-2">
                <div className="bg-black py-1 px-4 rounded-full inline-block">
                  <p className="text-white text-xs">{slideIndex} / {data.length}</p>
                </div>
              </div>
            )
          }
        </Carousel>
      </div>
    </>
  );
}
