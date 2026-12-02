import React from "react";
import { cn } from "@/lib/utils";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export type TabElementProps = {
  tabList: string;
  tabs: {
    label: string;
    content: () => React.ReactNode;
    id: string;
    tabTrigger?: Omit<
      React.ComponentPropsWithoutRef<typeof TabsTrigger>,
      "value"
    >;
    tabContent?: Omit<
      React.ComponentPropsWithoutRef<typeof TabsContent>,
      "value"
    >;
    onClick?: () => void;
    [key: string]: any;
  }[];
  separatorContent?: () => React.ReactNode;
} & React.ComponentProps<typeof Tabs>;

export const TabElement = ({
  tabs,
  tabList,
  separatorContent,
  ...TabsProps
}: TabElementProps) => {
  return (
    <Tabs {...TabsProps} className=" w-full">
      <TabsList
        className={cn(`flex w-full justify-center h-full lg:justify-start bg-transparent p-0`, tabList)}
      >
        {tabs.map((tab, index) => (
          <TabsTrigger
            key={index}
            className="w-full  lg:w-fit"
            value={`tab-${tab.id.replace(/\s/g, "-").toLowerCase()}`}
            onClick={() => tab.onClick && tab.onClick()}
            {...tab.tabTrigger}
          >
            {/* <Button></Button> */}

            {tab.label}
          </TabsTrigger>
        ))}
      </TabsList>
      {/* Content in between tabs triggers and tabs content */}
      {separatorContent && separatorContent()}
      {tabs.map((tab, index) => (
        <TabsContent
          key={index}
          value={`tab-${tab.id.replace(/\s/g, "-").toLowerCase()}`}
          {...tab.tabContent}
        >
          {tab.content()}
        </TabsContent>
      ))}
    </Tabs>
  );
};
