import React from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Section from "./Section";
import { BrokerSlider } from "./BrokerSlider";
import { SeekerSlider } from "./SeekerSlider";
import { OwnerSlider } from "./OwnerSlider";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
const BrokerSection = () => {
  return (
    <Section className="bg-[#000000] px-10" id="three">
      <div className="flex flex-col px-10 py-20 md:p-20 items-center justify-center">
        <Tabs defaultValue="broker">
          <ScrollArea className="w-96 whitespace-nowrap md:w-full">
            <TabsList className="flex:grid justify-between flex w-full gap-5 bg-transparent lg:grid-cols-3 lg:gap-0">
              <TabsTrigger
                value="broker"
                className="[state=active]:bg-white rounded-xl bg-black text-base font-semibold lg:text-xl w-full"
              >
                Realtor Solutions
              </TabsTrigger>
              <TabsTrigger
                value="seeker"
                className="[state=active]:bg-white rounded-xl bg-black text-base font-semibold lg:text-xl w-full"
              >
                Home Seeker Solutions
              </TabsTrigger>
              <TabsTrigger
                value="owner"
                className="[state=active]:bg-white rounded-xl bg-black text-base font-semibold lg:text-xl w-full"
              >
                Home Owner Solutions
              </TabsTrigger>
            </TabsList>
            <ScrollBar orientation="horizontal" className="hidden"/>
          </ScrollArea>
          <TabsContent value="broker" >
            <BrokerSlider />
          </TabsContent>
          <TabsContent value="seeker" className="flex justify-center">
            <SeekerSlider />
          </TabsContent>
          <TabsContent value="owner" className="flex justify-center">
            <OwnerSlider />
          </TabsContent>
        </Tabs>
      </div>
    </Section>
  );
};

export default BrokerSection;
