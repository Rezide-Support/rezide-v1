import React, { Suspense } from "react";
import { Layout } from "@/components/layout";
import Projects from "@/components/sections/projects/Projects";
import { ProjectsSearchTabs } from "@/constants/ProjectsSearchBar";

export async function generateMetadata() {
  return {
    title: `Projects | Ready To Move`,
  };
}
export default async function ReadyToMove({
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
          activeTab={ProjectsSearchTabs.readyToMove.param}
          params={await params}
          searchParams={await searchParams}
        />
      </Suspense>
    </Layout>
  );
}
