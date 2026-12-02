import React from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Dashboard from "./Dashboard";
import SectionTitle from "@/components/elements/SectionTitle";
import { Separator } from "@/components/ui/separator";
import { Icon } from "@/components/elements/Icon";
import Sale from "./shared/Sale";
import Rent from "./shared/Rent";
import ComingSoon from "../coming-soon/ComingSoon";
import NoData from "@/components/elements/NoData";

const Rejected = () => {
  return (
    <Dashboard>
      <div className="mb-10">
        <div className="my-5 flex items-center gap-2 lg:hidden">
          <SectionTitle title="Rejected by me" className="text-base" />
          <Icon name="LuChevronRight" />
        </div>
        <Tabs defaultValue="sale" className="w-full">
          <div className="my-4 items-center justify-between lg:flex">
            <SectionTitle
              title="Rejected by me"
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
            <Sale status="reject" />
            {/* <NoData /> */}
          </TabsContent>
          <TabsContent value="rental" className=" bg-transparent">
            <Rent status="reject" />
            {/* <NoData /> */}
          </TabsContent>
        </Tabs>
      </div>
    </Dashboard>
  );
};

export default Rejected;
