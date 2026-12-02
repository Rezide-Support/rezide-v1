import React from "react";
import Compare from "@/components/sections/compare/Compare";
import { Layout } from "@/components/layout";
import Company from "@/components/sections/company/Company";

const page = () => {
  return (
    <Layout>
      <React.Suspense>
        <Company />
      </React.Suspense>
    </Layout>
  );
};

export default page;
