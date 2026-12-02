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
import { Icon } from "@/components/elements/Icon";
import { cn } from "@/lib/utils";
import { useMediaQuery } from "@/hooks/useMediaQuery";

export function BrokerSlider() {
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
                image={[
                  "/about/Broker App/One app endless possibilities/app 1.png",
                  "/about/Broker App/One app endless possibilities/app 2.png",
                  "/about/Broker App/One app endless possibilities/app 3.png",
                  "/about/Broker App/One app endless possibilities/app 4.png",
                  "/about/Broker App/One app endless possibilities/app 5.png",
                ]}
                title={
                  <>
                    <span className="text-[#fff]">One App. </span>
                    <span className="text-[#4561ec]">
                      Endless possibilities
                    </span>
                  </>
                }
                description={[
                  "A subscription-based APP with built-in tools to generate leads, automate client interactions and digitize paperwork and operations.",
                  "As a real estate realtor, you can see an immediate impact with increased revenue, reduction in costs and improved service efficiency.",
                  "Please note that subscription to the realtor App. is through invitation. We reserve the right to offer our subscription services.",
                ]}
                learnMore={{ text: "Learn more", href: "#" }}
                schedule={{
                  text: "Schedule Demo",
                  href: "https://calendly.com/d/cmxn-mq3-vf9/broker-mobile-app?preview_source=et_card&month=2024-12",
                }}
              />
            </CarouselItem>
            <CarouselItem>
              <TabCard
                image={[
                  "/about/Broker App/WhatsApp API/broadcast/broadcast 1.png",
                  "/about/Broker App/WhatsApp API/broadcast/broadcast 2.png",
                  "/about/Broker App/WhatsApp API/broadcast/broadcast 3.png",
                  "/about/Broker App/WhatsApp API/broadcast/broadcast 4.png",
                  "/about/Broker App/WhatsApp API/broadcast/broadcast 5.png",
                ]}
                title={
                  <>
                    <span className="text-[#fff]">Get WhatsApp </span>
                    <span className="text-[#4561ec]">Business API</span>
                  </>
                }
                description={[
                  "Imagine thousands of tele-callers working for you, connecting with prospect data, providing information and qualifying them to generate exclusive customer prospect pool for your business. ",
                  "This is the power of WhatsApp business API, that allows you to send photo and albums of properties, video tours with built-in conversation journey’s that are AI-powered. without the limitations of group size or fear of being banned.",
                  "We can help get a WhatsApp business API account in few days.",
                ]}
                learnMore={{ text: "Learn more", href: "#" }}
                schedule={{
                  text: "Schedule Demo",
                  href: "https://calendly.com/d/cmxx-fgq-d96/whatsapp-business-api?preview_source=et_card&month=2024-12",
                }}
              />
            </CarouselItem>
            <CarouselItem>
              <TabCard
                image={[
                  "/about/Broker App/Dynamic website/microsite 1.png",
                  "/about/Broker App/Dynamic website/microsite 2.png",
                  "/about/Broker App/Dynamic website/microsite 3.png",
                  "/about/Broker App/Dynamic website/microsite 4.png",
                ]}
                title={
                  <>
                    <span className="text-[#fff]">Get a </span>
                    <span className="text-[#4561ec]">Dynamic Website </span>
                  </>
                }
                description={[
                  "Get a website that will differentiate you from competition.",
                  "List unlimited properties with your firm branding through watermark on all listings Photos, Videos, Brochure.",
                  "Showcase projects you are actively marketing on your website, without having to enter or upload any details, with your logo watermark on all project collateral.",
                  "Your website builds itself just like magic.",
                ]}
                learnMore={{ text: "Learn more", href: "#" }}
                schedule={{ text: "Schedule Demo", href: "#" }}
              />
            </CarouselItem>
            <CarouselItem>
              <TabCard
                image={["/about/Broker App/digital visiting card/visiting card.png"]}
                title={
                  <>
                    <span className="text-[#fff]">Digital </span>
                    <span className="text-[#4561ec]">Visiting Cards</span>
                  </>
                }
                description={[
                  "Transfer your contact information and take your customer to website profile page or listings, quicker than a handshake.",
                  "Did you move your office, or opened another one, added a new member to your team? ",
                  "Don’t print visiting cards, just update the changes through your Rezide account and your personalized digital card shows the updated information.",
                  "You can receive a digital card for every team member at ZERO cost",
                ]}
                learnMore={{ text: "Get in Touch", href: "#" }}
                schedule={{ text: "", href: "" }}
              />
            </CarouselItem>
            <CarouselItem>
              <TabCard
                image={["/about/Broker App/Advertise your service/digital billboard.png"]}
                title={
                  <>
                    <span className="text-[#fff]">
                      Advertise your Services.
                    </span>
                    <span className="text-[#4561ec]">Book a Billboard </span>
                  </>
                }
                description={[
                  "Do you see digital signages of big real estate developers, or property portals? What if you could have your own digital billboard, at a fraction of that cost.",
                  "Our Digital Billboard slots are available in specific residential complexes.",
                  "If you want to know the cost to advertise through these digital billboards, please connect.",
                ]}
                learnMore={{ text: "Get in Touch", href: "#" }}
                schedule={{ text: "", href: "" }}
              />
            </CarouselItem>
          </CarouselContent>
          <CarouselPrevious className="hidden lg:flex" />
          <CarouselNext className="hidden lg:flex" />
        </Carousel>
        {/* <div className="group/thumbnail flex w-full items-center justify-center"> */}
          {/* <Carousel setApi={setThumbApi}>
            <CarouselContent className="ml-0 justify-center">
              {[1, 2, 3, 4, 5].map((item: number) => (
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
          </Carousel> */}
        {/* </div> */}
      </div>
    </>
  );
}
