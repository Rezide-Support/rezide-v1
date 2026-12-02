import { Layout } from "@/components/layout";
import React from "react";
import DeveloperProfile from "@/components/sections/developer/DeveloperProfile";

export async function generateMetadata() {
  return {
    title: `Developer`,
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
      <DeveloperProfile
        params={await params}
        searchParams={await searchParams}
      />
    </Layout>
  );
};

export default page;
