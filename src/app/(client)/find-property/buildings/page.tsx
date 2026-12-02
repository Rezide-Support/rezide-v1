import React from "react";
import Buildings from "@/components/sections/buildings/Buildings";
import { Layout } from "@/components/layout";
import type { Metadata, ResolvingMetadata } from "next";

export async function generateMetadata() {
  return {
    title: `Project | Find Property`,
  };
}

export default async function HomePage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  return (
    <Layout>
      <Buildings params={await params} searchParams={await searchParams} />
    </Layout>
  );
}
