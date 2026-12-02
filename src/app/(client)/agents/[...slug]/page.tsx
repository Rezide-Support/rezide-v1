import React from "react";
import { Layout } from "@/components/layout";
import Agent from "@/components/sections/find-broker/Agent";
import type { Metadata, ResolvingMetadata } from "next";
import Broker from "@/components/sections/find-broker/Broker";

export async function generateMetadata() {
  return {
    title: `Agents`,
  };
}

const page = async ({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) => {
  console.log("params",await params);
  return (
    <Layout>
      <Agent params={await params} searchParams={await searchParams} />
    </Layout>
  );
};

export default page;
