"use client";
import * as React from "react";
import { useRouter } from "next/navigation";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel";
import TeamBox from "./TeamBox";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { Icon } from "@/components/elements/Icon";
import { cn } from "@/lib/utils";

export function TeamSlider() {
  const router = useRouter();
  const isDesktop = useMediaQuery("(min-width: 992px)");
  const [api, setApi] = React.useState<CarouselApi>();
  const [thumbApi, setThumbApi] = React.useState<CarouselApi>();
  const [current, setCurrent] = React.useState(0);

  // Navigate to individual team member page
  const handleTeamMemberClick = (slug: string) => {
    router.push(`/team/${slug}`);
  };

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
      <div className="h-full rounded-3xl">
        {isDesktop ? (
          <>
            <Carousel
              opts={{
                align: "center",
              }}
              className="w-full bg-transparent rounded-3xl"
            >
              <CarouselContent className="shadow-none bg-transparent pb-16 px-10 rounded-3xl">
                <CarouselItem className="basis-1 shadow-none md:basis-1/2 lg:basis-1/3">
                  <div 
                    onClick={() => handleTeamMemberClick("viraj-bhatia")} 
                    className="cursor-pointer"
                  >
                    <TeamBox
                      name="Viraj Bhatia"
                      image="/about/Viraj Shirt.jpg"
                      linkdin="https://www.linkedin.com/in/viraj-bhatia/"
                      about={
                        <>
                          <span className="font-semibold text-black">
                            Co-founder
                          </span>
                          , driving{" "}
                          <span className="font-semibold text-black">
                            Innovation
                          </span>{" "}
                          and{" "}
                          <span className="font-semibold text-black">
                            Product Strategy
                          </span>
                          .
                        </>
                      }
                     
                    />
                  </div>
                </CarouselItem>
                <CarouselItem className="basis-1 md:basis-1/2 lg:basis-1/3">
                  <div 
                    onClick={() => handleTeamMemberClick("rukmani-chalsey")} 
                    className="cursor-pointer"
                  >
                    <TeamBox
                      name="Rukmani Chalsey"
                      image="/about/Rukmani.jpg"
                      linkdin="https://in.linkedin.com/in/rukmani-chalsey?trk=org-employees"
                      about={
                        <>
                          <span className="font-semibold text-black">
                            Co-founder
                          </span>
                          , driving{" "}
                          <span className="font-semibold text-black">Sales</span>{" "}
                          and{" "}
                          <span className="font-semibold text-black">
                            Marketing Strategy
                          </span>
                          .
                        </>
                      }
                      // Remove the modal-related props from TeamBox
                    />
                  </div>
                </CarouselItem>
                <CarouselItem className="basis-1 md:basis-1/2 lg:basis-1/3">
                  <div 
                    onClick={() => handleTeamMemberClick("krishnan-iyer")} 
                    className="cursor-pointer"
                  >
                    <TeamBox
                      name="Krishnan Iyer"
                      image="/about/Krishnan.jpg"
                      linkdin=""
                      about={
                        <>
                          <span className="font-semibold text-black">
                            Co-founder
                          </span>
                          , driving{" "}
                          <span className="font-semibold text-black">
                            Finance
                          </span>{" "}
                          and{" "}
                          <span className="font-semibold text-black">
                            Operations
                          </span>
                          .
                        </>
                      }
                      // Remove the modal-related props from TeamBox
                    />
                  </div>
                </CarouselItem>
              </CarouselContent>
              <CarouselPrevious className="" />
              <CarouselNext className="" />
            </Carousel>
          </>
        ) : (
          <>
            <Carousel
              opts={{
                align: "center",
              }}
              setApi={setApi}
              className="relative w-full"
            >
              <CarouselContent>
                <CarouselItem className="md:basis-1/2 lg:basis-1/3">
                  <div 
                    onClick={() => handleTeamMemberClick("viraj-bhatia")} 
                    className="cursor-pointer"
                  >
                    <TeamBox
                      name="Viraj Bhatia"
                      image="/about/Viraj Shirt.jpg"
                      linkdin="https://www.linkedin.com/in/viraj-bhatia/"
                      about={
                        <>
                          <span className="font-semibold text-black">
                            Co-founder
                          </span>
                          , driving{" "}
                          <span className="font-semibold text-black">
                            Innovation
                          </span>{" "}
                          and{" "}
                          <span className="font-semibold text-black">
                            Product Strategy
                          </span>
                          .
                        </>
                      }
                      // Remove the modal-related props from TeamBox
                    />
                  </div>
                </CarouselItem>
                <CarouselItem className="md:basis-1/2 lg:basis-1/3">
                  <div 
                    onClick={() => handleTeamMemberClick("rukmani-chalsey")} 
                    className="cursor-pointer"
                  >
                    <TeamBox
                      name="Rukmani Chalsay"
                      image="/about/Rukmani.jpg"
                      linkdin="https://in.linkedin.com/in/rukmani-chalsey?trk=org-employees"
                      about={
                        <>
                          <span className="font-semibold text-black">
                            Co-founder
                          </span>
                          , driving{" "}
                          <span className="font-semibold text-black">Sales</span>{" "}
                          and{" "}
                          <span className="font-semibold text-black">
                            Marketing Strategy
                          </span>
                          .
                        </>
                      }
                      // Remove the modal-related props from TeamBox
                    />
                  </div>
                </CarouselItem>
                <CarouselItem className="md:basis-1/2 lg:basis-1/3">
                  <div 
                    onClick={() => handleTeamMemberClick("krishnan-iyer")} 
                    className="cursor-pointer"
                  >
                    <TeamBox
                      name="Krishnan Iyer"
                      image="/about/Krishnan.jpg"
                      linkdin=""
                      about={
                        <>
                          <span className="font-semibold text-black">
                            Co-founder
                          </span>
                          , driving{" "}
                          <span className="font-semibold text-black">
                            Finance
                          </span>{" "}
                          and{" "}
                          <span className="font-semibold text-black">
                            Operations
                          </span>
                          .
                        </>
                      }
                      // Remove the modal-related props from TeamBox
                    />
                  </div>
                </CarouselItem>
              </CarouselContent>
              <CarouselPrevious className="hidden md:flex" />
              <CarouselNext className="hidden md:flex" />
            </Carousel>
            <div className="group/thumbnail flex w-full items-center justify-center">
              <Carousel setApi={setThumbApi}>
                <CarouselContent className="ml-0 justify-center">
                  {[1, 2, 3].map((item: number) => (
                    <CarouselItem
                      key={item}
                      className={cn(
                        "basis-1/12 pl-0 opacity-50 transition-opacity hover:opacity-100",
                        current === item &&
                          "embla-thumbs__slide--selected opacity-100"
                      )}
                      onClick={() => handleClick(item)}
                    >
                      <Icon
                        name="LuDot"
                        className={cn(
                          "h-12 w-12",
                          current === item
                            ? "fill-white stroke-white"
                            : "fill-white stroke-white"
                        )}
                      />
                    </CarouselItem>
                  ))}
                </CarouselContent>
              </Carousel>
            </div>
          </>
        )}
      </div>
    </>
  );
}