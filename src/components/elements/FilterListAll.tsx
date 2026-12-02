"use client";
import React from "react";
import { TabElement } from "./TabElement";
import Sale from "@/features/filter/components/Sale";
import Rent from "@/features/filter/components/Rent";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import Building from "@/features/filter/components/Building";
import Locality from "@/features/filter/components/Locality";
import { useRouter, useSearchParams } from "next/navigation";
import { updateFilterTab } from "@/lib/slice/filterTabSlice";
import { useAppDispatch, useAppSelector } from "@/lib/hooks";
// import { useSearchParams } from "next/navigation";
interface FiltertListAllProps {
  active?: string;
}

export const FiltertListAll = ({ active }: FiltertListAllProps) => {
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

  const params = useSearchParams();
  const router = useRouter();
  const { push } = useRouter();
  const filterData = useAppSelector((state) => state.filterData);
  const [filters, setFilters] = React.useState({});

  params.forEach((value, key) => {
    Object.assign(filters, {
      [key]: value.includes(",") ? value.split(",") : value,
    });
  });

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
          {/* <TabsTrigger
            value="buildings"
            className="text-sm hover:rounded-full hover:bg-[#eee] hover:text-[#000] hover:shadow-md data-[state=active]:rounded-full data-[state=active]:bg-black data-[state=active]:text-white data-[state=active]:shadow-md"
            onClick={() => onTabClick("buildings")}
          >
            Projects
          </TabsTrigger>
          <TabsTrigger
            value="locality"
            className="text-sm hover:rounded-full hover:bg-[#eee] hover:text-[#000] hover:shadow-md data-[state=active]:rounded-full data-[state=active]:bg-black data-[state=active]:text-white data-[state=active]:shadow-md"
            onClick={() => onTabClick("locality")}
          >
            Localities
          </TabsTrigger> */}
        </TabsList>
        <TabsContent value="sale">
          <Sale className="mb-20 px-0" searchParams={params}/>
        </TabsContent>
        <TabsContent value="rent">
          <Rent className="mb-20 px-0" searchParams={params}/>
        </TabsContent>
        {/* <TabsContent value="buildings">
          <Building className="mb-20 px-0" />
        </TabsContent>
        <TabsContent value="locality">
          <Locality className="mb-20 px-0" />
        </TabsContent> */}
      </Tabs>
    </>
  );
};
