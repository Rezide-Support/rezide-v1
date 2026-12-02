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
import ProjectFilters from "@/features/filter/components/ProjectFilters";
// import { useSearchParams } from "next/navigation";
interface FiltertListProjectsProps {
  active?: string;
}

export const FiltertListProjects = ({ active }: FiltertListProjectsProps) => {
  const activeOption = active ? active : "all";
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
        {/* <TabsList className="grid h-10 grid-cols-4 gap-1 rounded-full border bg-transparent px-1">
          <TabsTrigger
            value="all"
            className="text-xs py-2 hover:rounded-full hover:bg-[#eee] hover:text-[#000] hover:shadow-md data-[state=active]:rounded-full data-[state=active]:bg-black data-[state=active]:text-white data-[state=active]:shadow-md"
            onClick={() => onTabClick("all")}
          >
            All
          </TabsTrigger>
          <TabsTrigger
            value="Ready to Move"
            className="text-xs py-2 hover:rounded-full hover:bg-[#eee] hover:text-[#000] hover:shadow-md data-[state=active]:rounded-full data-[state=active]:bg-black data-[state=active]:text-white data-[state=active]:shadow-md"
            onClick={() => onTabClick("Ready to Move")}
          >
            Ready
          </TabsTrigger>
          <TabsTrigger
            value="Under construction"
            className="text-xs py-2 hover:rounded-full hover:bg-[#eee] hover:text-[#000] hover:shadow-md data-[state=active]:rounded-full data-[state=active]:bg-black data-[state=active]:text-white data-[state=active]:shadow-md"
            onClick={() => onTabClick("Under construction")}
          >
            Construction
          </TabsTrigger>
          <TabsTrigger
            value="New Launch"
            className="text-xs py-2 hover:rounded-full hover:bg-[#eee] hover:text-[#000] hover:shadow-md data-[state=active]:rounded-full data-[state=active]:bg-black data-[state=active]:text-white data-[state=active]:shadow-md"
            onClick={() => onTabClick("New Launch")}
          >
            New
          </TabsTrigger>
        </TabsList> */}
        <TabsContent value="all">
          {/* <Sale className="mb-20 px-0" /> */}
          <ProjectFilters
            className="mb-20 px-0"
            searchParams={params}
            buttonActive={selectedTab}
          />
        </TabsContent>
        <TabsContent value="Ready to Move">
          <ProjectFilters
            className="mb-20 px-0"
            searchParams={params}
            buttonActive={selectedTab}
          />
          {/* <Rent className="mb-20 px-0" /> */}
        </TabsContent>
        <TabsContent value="Under construction">
          <ProjectFilters
            className="mb-20 px-0"
            searchParams={params}
            buttonActive={selectedTab}
          />
          {/* <Building className="mb-20 px-0" /> */}
        </TabsContent>
        <TabsContent value="New Launch">
          <ProjectFilters
            className="mb-20 px-0"
            searchParams={params}
            buttonActive={selectedTab}
          />
          {/* <Locality className="mb-20 px-0" />  */}
        </TabsContent>
      </Tabs>
    </>
  );
};
