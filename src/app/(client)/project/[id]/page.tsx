import React from "react";
import { Layout } from "@/components/layout";
import Project from "@/components/sections/project/Project";
import type { Metadata, ResolvingMetadata } from "next";

type Props = {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};

export async function generateMetadata(
  { params, searchParams }: Props,
  parent: ResolvingMetadata
): Promise<Metadata> {

  // console.log('params',await params)
  const ProjectId = (await params).id ? (await params).id : "";

  const project = await fetch(
    `https://api.rezide.in/v1/admin/Inventory/project/${ProjectId}`
  ).then((res) => res.json());

  const projectImages = project ? project?.project?.media?.images : "";

  const previousImages = (await parent)?.openGraph?.images || [];

  return {
    title: `${project?.project?.general_information?.project_name} | ${project?.project?.locality_and_address?.address?.locality} | ${project?.project?.locality_and_address?.address?.sub_region}`,
    openGraph: {
      images: [
        `https://api.rezide.in/v1/admin/file/upload/${projectImages[0]?.url}`,
        ...previousImages,
      ],
    },
  };
}

const page = async ({ params }: { params: Promise<{ id: string }> }) => {
  return (
    <Layout>
      <Project params={await params} />
    </Layout>
  );
};

export default page;
