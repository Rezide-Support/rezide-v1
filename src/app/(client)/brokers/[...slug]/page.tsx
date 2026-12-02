import { Layout } from "@/components/layout";
import Broker from "@/components/sections/find-broker/Broker";
import React from "react";

const page = async ({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) => {
  return (
    <Layout >
      <Broker params={await params} searchParams={await searchParams} />
    </Layout>
  );
};

export default page;
