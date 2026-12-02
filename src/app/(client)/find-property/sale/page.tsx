import React from "react";
import Sale from "@/components/sections/sale/Sale";
import { Layout } from "@/components/layout";
import type { Metadata, ResolvingMetadata } from "next";

export async function generateMetadata() {
  return {
    title: `Sale | Find Property`,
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
      <Sale params={await params} searchParams={await searchParams} />
    </Layout>
  );
}
