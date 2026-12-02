import React from "react";
import { Layout } from "@/components/layout";
import ListProperty from "@/components/sections/list-property/ListProperty";
import type { Metadata, ResolvingMetadata } from "next";

export async function generateMetadata() {
  return {
    title: `List Property`,
  };
}

const page = () => {
  return (
    <Layout>
      <ListProperty />
    </Layout>
  );
};

export default page;
