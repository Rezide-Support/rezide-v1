import { Icon } from "@/components/elements/Icon";
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import { BrokerCommonSlider } from "./BrokerCommonSlider";

interface TabCard {
  image?: string[];
  title?: React.ReactElement;
  description?: string[];
  learnMore?: { text: string; href: string };
  schedule?: { text: string; href: string };
}

const TabCard = ({
  image,
  title,
  description,
  learnMore,
  schedule,
}: TabCard) => {
  return (
    <div className="grid grid-cols-1 items-center gap-5 py-10 lg:grid-cols-2">
      <div className="h-full">
        <Card className="grid h-full items-center rounded-3xl bg-[#0f0f0f] p-0">
          <BrokerCommonSlider slides={image} />
        </Card>
      </div>
      <div className="h-full hidden lg:block">
        <Card className="h-full rounded-3xl bg-black p-10">
          <CardHeader className="px-0 text-lg md:text-2xl">
            {/* All-in-one Mobile App */}
            <p className="inline md:flex gap-1 font-bold">{title}</p>
          </CardHeader>
          <CardDescription className="text-base text-[#999999]">
            <ScrollArea className="h-56">
              <div className="h-48">
                {description?.map((item, index) => {
                  return (
                    <p key={index} className="mb-4">
                      {item}
                    </p>
                  );
                })}
              </div>
            </ScrollArea>
          </CardDescription>
          <CardFooter className="mt-16 flex items-center justify-between px-0 pb-0">
            {learnMore?.text ? (
              <Link
                href={`${learnMore.href}`}
                className=" text-base text-[#4561ec] lg:text-xl"
              >
                {`${learnMore.text}`}
              </Link>
            ) : null}
            {schedule?.text ? (
              <Link
                href={`${schedule.href}`}
                className="flex items-center gap-2 text-base text-[#4561ec] lg:text-xl"
              >
                <span> {`${schedule.text}`}</span>{" "}
                <Icon
                  name="LuArrowRight"
                  className="h-5 w-5 stroke-[#6f8eff]"
                />
              </Link>
            ) : null}
          </CardFooter>
        </Card>
      </div>
    </div>
  );
};

export default TabCard;
