import React from "react";
import Home2 from "@/components/sections/home/Home2";
import { Layout } from "@/components/layout";
import type { Metadata, ResolvingMetadata } from "next";

export async function generateMetadata() {
  return {
    title: `Home`,
  };
}

export default function HomePage() {
  return (
    <Layout>
      <Home2 />
    </Layout>
  );
}
