"use client";
import * as React from "react";

import {
  Carousel,
  CarouselApi,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import TabCard from "./TabCard";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { Icon } from "@/components/elements/Icon";
import { cn } from "@/lib/utils";

export function SeekerSlider() {
  const isDesktop = useMediaQuery("(min-width: 992px)");
  const [api, setApi] = React.useState<CarouselApi>();
  const [thumbApi, setThumbApi] = React.useState<CarouselApi>();
  const [current, setCurrent] = React.useState(0);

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
      <div className="">
        <Carousel
          opts={{
            align: "center",
          }}
          className="w-full"
        >
          <CarouselContent className="items-center">
            <CarouselItem>
              <TabCard
                image={["/about/HomeSeekers/homeseeker 1.png","/about/HomeSeekers/homeseeker 2.png","/about/HomeSeekers/homeseeker 3.png"]}
                title={
                  <>
                    <span className="text-[#fff]">Real </span>
                    <span className="text-[#4561ec]">Information.</span>
                    <span className="text-[#fff]">Real </span>
                    <span className="text-[#4561ec]">Listings.</span>
                    <span className="text-[#fff]">Real </span>
                    <span className="text-[#4561ec]">Availability.</span>
                  </>
                }
                description={[
                  "Buyers and Renters are provided access to accurate comparable property information such as recent transactions, project and listing comparison reports for properties that are unique and have 100% availability.",
                  "We provide an efficient search and discovery digital experience, enabling home seekers to eliminate and shortlist properties online and only physically visit shortlisted properties to finalize.",
                ]}
                learnMore={{
                  text: "Register your account, its free",
                  href: "#",
                }}
                schedule={{ text: "", href: "" }}
              />
            </CarouselItem>
            <CarouselItem>
              <TabCard
                image={["/about/HomeSeekers/multiple touch points.png"]}
                title={
                  <>
                    <span className="text-[#fff]">Multiple </span>
                    <span className="text-[#4561ec]">Touch Points</span>
                  </>
                }
                description={[
                  "Buyers and Renters can access and interact with real estate information covering localities, developers, projects and property listings through the channel of their convenience.",
                  "Home seekers can use their mobile, desktop, WhatsApp chatbot or even interact with lobby kiosks in certain residential complexes.",
                  "We have ensured that all their interactions are connected and made available under their account dashboard.",
                ]}
                learnMore={{
                  text: "Register your account, its free",
                  href: "#",
                }}
                schedule={{ text: "", href: "" }}
              />
            </CarouselItem>
            <CarouselItem>
              <TabCard
                image={["/about/HomeOwners/visits.png","/about/HomeOwners/offers.png"]}
                title={
                  <>
                    <span className="text-[#fff]">Seamless </span>
                    <span className="text-[#4561ec]">Digital Journey</span>
                  </>
                }
                description={[
                  "Buyers and Renters can do more than just search for properties of interest. Our platform allows scheduling property visits, providing visit feedback and making an offer with specifics to the listing broker all on the platform with a few clicks.",
                  "This way a home seeker can avoid any miscommunication, and receive status updates by the listing broker through notifications and dashboard updates",
                ]}
                learnMore={{
                  text: "Register your account, its free",
                  href: "#",
                }}
                schedule={{ text: "", href: "" }}
              />
            </CarouselItem>
          </CarouselContent>
          <CarouselPrevious className="hidden lg:flex" />
          <CarouselNext className="hidden lg:flex" />
        </Carousel>
        {/* <div className="group/thumbnail flex w-full items-center justify-center">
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
        </div> */}
      </div>
    </>
  );
}
