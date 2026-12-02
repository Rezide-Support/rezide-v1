import React from "react";
import { Layout } from "@/components/layout";
import Localities from "@/components/sections/locality/Localities";

const page = async ({ params }: { params: Promise<{ id: string }> }) => {
  return (
    <Layout>
      <Localities params={await params} />
    </Layout>
  );
};

export default page;
