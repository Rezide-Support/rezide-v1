import React from "react";
import Rent from "@/components/sections/rent/Rent";
import { Layout } from "@/components/layout";
import type { Metadata, ResolvingMetadata } from "next";

export async function generateMetadata() {
  return {
    title: `Rent | Find Property`,
  };
}

export default async function Page({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  return (
    <Layout>
      <Rent params={await params} searchParams={await searchParams} />
    </Layout>
  );
}
