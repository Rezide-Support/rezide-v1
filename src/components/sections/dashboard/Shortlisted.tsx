"use client";
import React from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Dashboard from "./Dashboard";
import SectionTitle from "@/components/elements/SectionTitle";
import { Icon } from "@/components/elements/Icon";
import Sale from "./components/Sale";
import Rent from "./components/Rent";
import Project from "./components/Project";

const Shortlisted = () => {
  return (
    <Dashboard>
      <div className="mb-10">
        <div className="my-5 flex items-center gap-2 lg:hidden">
          <SectionTitle title="Shortlisted by me" className="text-base" />
          <Icon name="LuChevronRight" />
        </div>
        <Tabs defaultValue="sale" className="w-full">
          <div className="my-4 items-center justify-between lg:flex">
            <SectionTitle
              title="Shortlisted by me"
              className="hidden text-base lg:block"
            />
            <TabsList className="grid h-10 grid-cols-3 gap-1 rounded-full border bg-transparent px-1">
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

              <TabsTrigger
                value="projects"
                className="text-sm hover:rounded-full hover:bg-[#eee] hover:text-[#000] hover:shadow-md data-[state=active]:rounded-full data-[state=active]:bg-black data-[state=active]:text-white data-[state=active]:shadow-md"
              >
                Projects
              </TabsTrigger>
            </TabsList>
          </div>
          <TabsContent value="sale" className=" bg-transparent">
            <Sale />
          </TabsContent>
          <TabsContent value="rental" className=" bg-transparent">
            <Rent />
          </TabsContent>
          <TabsContent value="projects" className=" bg-transparent">
            <Project />
          </TabsContent>
        </Tabs>
      </div>
    </Dashboard>
  );
};

export default Shortlisted;
