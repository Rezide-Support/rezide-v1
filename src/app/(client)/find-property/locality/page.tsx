import Locality from "@/components/sections/locality/Locality";
import { Layout } from "@/components/layout";
import type { Metadata, ResolvingMetadata } from "next";
import { useDispatch } from "react-redux";
import { setisFocused } from "@/lib/slice/filterSlice";

export async function generateMetadata() {
  return {
    title: `Locality | Find Property`,
  };
}

export default async function page({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  
  return (
    <Layout>
      <Locality params={await params} searchParams={await searchParams} />
    </Layout>
  );
}
