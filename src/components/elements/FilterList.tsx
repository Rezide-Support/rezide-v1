"use client";
import React from "react";
import { TabElement } from "./TabElement";
import Sale from "@/features/filter/components/Sale";
import Rent from "@/features/filter/components/Rent";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { updateFilterTab } from "@/lib/slice/filterTabSlice";
import { useAppDispatch } from "@/lib/hooks";

interface FilterListProps {
  active?: string;
}

export const FiltertList = ({ active }: FilterListProps) => {
  const activeOption = active ? active : "sale";
  const [selectedTab, setSelectedTab] = React.useState<string>(activeOption);

  const dispatch = useAppDispatch();

  React.useEffect(() => {
    const filterTabStore = {
      activeTab: selectedTab,
    };
    dispatch(updateFilterTab(filterTabStore));
  }, [dispatch, selectedTab]);

  const onTabClick = (tabName: string) => {
    setSelectedTab(tabName);
  };

  return (
    <>
      <Tabs defaultValue={selectedTab} className="mt-14 shadow-none">
        <TabsList className="grid h-10 grid-cols-2 gap-1 rounded-full border bg-transparent px-1">
          <TabsTrigger
            value="sale"
            className="text-sm hover:rounded-full hover:bg-[#eee] hover:text-[#000] hover:shadow-md data-[state=active]:rounded-full data-[state=active]:bg-black data-[state=active]:text-white data-[state=active]:shadow-md"
            onClick={() => onTabClick("sale")}
          >
            Sale
          </TabsTrigger>
          <TabsTrigger
            value="rent"
            className="text-sm hover:rounded-full hover:bg-[#eee] hover:text-[#000] hover:shadow-md data-[state=active]:rounded-full data-[state=active]:bg-black data-[state=active]:text-white data-[state=active]:shadow-md"
            onClick={() => onTabClick("rent")}
          >
            Rental
          </TabsTrigger>
        </TabsList>
        <TabsContent value="sale">
          <Sale className="mb-20 px-0" />
        </TabsContent>
        <TabsContent value="rent">
          <Rent className="mb-20 px-0" />
        </TabsContent>
      </Tabs>
    </>
  );
};
