import React from "react";
import { Layout } from "@/components/layout";
import FindBroker from "@/components/sections/find-broker/FindBroker";
import type { Metadata, ResolvingMetadata } from "next";

export async function generateMetadata() {
  return {
    title: `Find Realtor`,
  };
}
const page = async ({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) => {
  return (
    <Layout>
      <FindBroker params={await params} searchParams={await searchParams} />
    </Layout>
  );
};

export default page;
