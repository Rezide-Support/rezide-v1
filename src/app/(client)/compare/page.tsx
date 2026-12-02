import React from "react";
import Compare from "@/components/sections/compare/Compare";
import { Layout } from "@/components/layout";

const page = () => {
  return (
    <Layout>
      <React.Suspense>
        <Compare />
      </React.Suspense>
    </Layout>
  );
};

export default page;
