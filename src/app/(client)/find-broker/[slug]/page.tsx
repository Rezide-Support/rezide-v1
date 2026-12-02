import { Layout } from "@/components/layout";
import Search from "@/components/sections/find-broker/Search";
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
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) => {
  return (
    <Layout>
      <Search />
    </Layout>
  );
};

export default page;
