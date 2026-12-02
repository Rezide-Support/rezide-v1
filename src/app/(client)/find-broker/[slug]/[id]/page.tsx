import { Layout } from "@/components/layout";
import BrokerProfile from "@/components/sections/find-broker/BrokerProfile";
import React from "react";

import type { Metadata, ResolvingMetadata } from "next";

export async function generateMetadata() {
  return {
    title: `Realtor`,
  };
}

const page = async ({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) => {
  return (
    <Layout>
      <BrokerProfile params={await params} searchParams={await searchParams} />
    </Layout>
  );
};

export default page;
