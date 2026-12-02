import React from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Dashboard from "./Dashboard";
import SectionTitle from "@/components/elements/SectionTitle";
import { Separator } from "@/components/ui/separator";
import { ProjectCard } from "@/components/elements/ProjectCard";
import { projectData, rentData, saledata } from "@/data/Data";
import { Icon } from "@/components/elements/Icon";
import { ListingCard } from "@/components/elements/ListingCard";
import Sale from "./shared/Sale";
import Rent from "./shared/Rent";
import NoData from "@/components/elements/NoData";

const Recommended = () => {
  return (
    <Dashboard>
      <div className="mb-10">
        <div className="my-5 flex items-center gap-2 lg:hidden">
          <SectionTitle title="Shared by Broker" className="text-base" />
          <Icon name="LuChevronRight" />
        </div>
        <Tabs defaultValue="sale" className="w-full">
          <div className="my-4 items-center justify-between lg:flex">
            <SectionTitle
              title="Shared by Broker"
              className="hidden text-base lg:block"
            />
            <TabsList className="grid h-10 grid-cols-2 gap-1 rounded-full border bg-transparent px-1">
              <TabsTrigger
                value="sale"
                className="text-sm hover:rounded-full hover:bg-[#eee] hover:text-[#000] hover:shadow-md data-[state=active]:rounded-full data-[state=active]:bg-black data-[state=active]:text-white data-[state=active]:shadow-md"
              >
                Sale
              </TabsTrigger>
              <TabsTrigger
                value="rental"
                className="text-sm hover:rounded-full hover:bg-[#eee] hover:text-[#000] hover:shadow-md data-[state=active]:rounded-full data-[state=active]:bg-black data-[state=active]:text-white data-[state=active]:shadow-md"
              >
                Rental
              </TabsTrigger>
            </TabsList>
          </div>
          <TabsContent value="sale" className=" bg-transparent">
            <Sale />
            {/* <NoData /> */}
          </TabsContent>
          <TabsContent value="rental" className=" bg-transparent">
            <Rent />
            {/* <NoData /> */}
          </TabsContent>
        </Tabs>
      </div>
    </Dashboard>
  );
};

export default Recommended;
