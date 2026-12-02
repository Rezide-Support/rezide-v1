import React from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Dashboard from "./Dashboard";
import SectionTitle from "@/components/elements/SectionTitle";
import { Separator } from "@/components/ui/separator";
import { Icon } from "@/components/elements/Icon";
import ComingSoon from "../coming-soon/ComingSoon";
import NoData from "@/components/elements/NoData";

const Setting = () => {
  return (
    <Dashboard>
      <NoData />
    </Dashboard>
  );
};

export default Setting;
