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
import { cn } from "@/lib/utils";
import { Icon } from "@/components/elements/Icon";

export function OwnerSlider() {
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
                image={["/about/HomeOwners/documents.png"]}
                title={
                  <>
                    <span className="text-[#fff]">Property </span>
                    <span className="text-[#4561ec]">Valuation</span>
                  </>
                }
                description={[
                  "An owner can get an accurate estimate of the property without providing property details.",
                  "Select your apartment no. in the building and ask for an estimated rent or sale price. Our platform will do the rest.",
                  "We use our comprehensive building data, connect it with real-time market data and use our algorithm to fine tune and provide a calculated value with accuracy.",
                  "To know more about our solutions for Sellers / Landlords.",
                ]}
                learnMore={{
                  text: "Register your account, its free",
                  href: "#",
                }}
                schedule={{ text: "", href: "#" }}
              />
            </CarouselItem>
            <CarouselItem>
              <TabCard
                image={["/about/HomeOwners/documents.png"]}
                title={
                  <>
                    <span className="text-[#fff]">Research your </span>
                    <span className="text-[#4561ec]">Realtor </span>
                  </>
                }
                description={[
                  "As a homeowner, choosing a real estate realtor whom you can trust your property is an important decision.",
                  "Whether you're just starting or already have someone in mind, our platform showcases the best of the best, active in your locality / building. ",
                  "We provide a panel of professional realtors, who use technology to offer automated updates on property showings, instant feedback of property visits along with digitized transaction paperwork.",
                ]}
                learnMore={{
                  text: "Register your account, its free",
                  href: "#",
                }}
                schedule={{ text: "", href: "#" }}
              />
            </CarouselItem>
            <CarouselItem>
              <TabCard
                image={["/about/HomeOwners/documents.png"]}
                title={
                  <>
                    <span className="text-[#fff]">Digitized </span>
                    <span className="text-[#4561ec]">Paperwork</span>
                  </>
                }
                description={[
                  "Organize property documents like a Pro, our document vault enables maintaining documents (Ownership and Transactional property papers) safe and sorted, for easy access, retrieval and sharing all in one place.",
                  "The built-in document generator takes care of LOIs, MOUs, LLAs, AFS, and more, saving hours of tedious typing and formatting. Our pre-built templates ensure accuracy and consistency.",
                ]}
                learnMore={{
                  text: "Register your account, its free",
                  href: "#",
                }}
                schedule={{ text: "", href: "#" }}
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
