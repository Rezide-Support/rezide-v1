import React, { Suspense } from "react";
import { Layout } from "@/components/layout";
import Projects from "@/components/sections/projects/Projects";
import { ProjectsSearchTabs } from "@/constants/ProjectsSearchBar";

export async function generateMetadata() {
  return {
    title: `Projects | All Projects`,
  };
}
export default async function AllProjects({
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
          activeTab={ProjectsSearchTabs.all.param}
          params={await params}
          searchParams={await searchParams}
        />
      </Suspense>
    </Layout>
  );
}
