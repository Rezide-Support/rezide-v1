import React, { Suspense } from "react";
import { Layout } from "@/components/layout";
import Projects from "@/components/sections/projects/Projects";
import { ProjectsSearchTabs } from "@/constants/ProjectsSearchBar";

export async function generateMetadata() {
  return {
    title: `Projects | Under Construction`,
  };
}
export default async function UnderConstruction({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  return (
    <Layout>
      <Suspense>
        <Projects
          activeTab={ProjectsSearchTabs.underConstruction.param}
          params={await params}
          searchParams={await searchParams}
        />
      </Suspense>
    </Layout>
  );
}
