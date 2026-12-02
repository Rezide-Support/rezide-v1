import React from "react";
import { Layout } from "@/components/layout";
import Home2 from "@/components/sections/home/Home2";

export async function generateMetadata() {
  return {
    title: `Home V2`,
  };
}

export default function HomeV2Page() {
  return (
    <Layout>
      <Home2 />
    </Layout>
  );
}
