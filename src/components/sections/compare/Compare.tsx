"use client";
import React from "react";
import Image from "next/image";
import Section from "@/components/elements/Section";
import SectionTitle from "@/components/elements/SectionTitle";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Icon } from "@/components/elements/Icon";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";
import { useAppSelector } from "@/lib/hooks";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import Home from "../home/Home";
import {
  useGetListingQuery,
  useGetListingsByListingIDMutation,
  useGetListingsQuery,
} from "@/lib/slice/api/listingApiSlice";
import Sale from "./Sale";
import Rent from "./Rent";
import Project from "./Project";
import Loader from "@/components/elements/Loader";
import { useQueryState } from "nuqs";
import Link from "next/link";

const Compare = () => {
  const listings = useAppSelector((state) => state.compare?.listings);
  const projects = useAppSelector((state) => state.compare?.projects);
  const [modalOpen, setModalOpen] = useQueryState("modal");

  const rentals = listings?.filter(
    (listing: any) =>
      listing?.propertyPurpose === "rent" ||
      listing?.property_purpose === "rent"
  );

  const resales = listings?.filter(
    (listing: any) =>
      listing?.propertyPurpose === "sale" ||
      listing?.property_purpose === "sale"
  );

  const params = useSearchParams();

  const type = params.get("type");

  const { userInfo } = useAppSelector((state) => state.auth);
  // Check if user info exists to determine if the user is logged in
  const isLoggedIn = userInfo !== null;
  const path = usePathname();
  const { replace } = useRouter();
  const router = useRouter();

  React.useEffect(() => {
    if (isLoggedIn) {
      // Redirect to dashboard if logged in
      const url = type ? `?type=${type}` : "";
      replace(`${path}${url}`);
    } else {
      // Redirect to home page if not logged in
      setModalOpen("signIn");
    }

    // if (modalOpen !== "signIn") {
    //   replace("/");
    // }
  }, [isLoggedIn, replace, path, router, type, setModalOpen]);

  return (
    <>
      {isLoggedIn ? (
        <Section className="mb-5">
          <Tabs defaultValue={`${type ? type : "Sale"}`}>
            <div className="my-4 flex items-center justify-center lg:justify-between">
              <SectionTitle title="Compare" className="hidden flex-1 lg:flex" />
              <TabsList className="grid grid-cols-3 gap-2 rounded-full border bg-white px-1 py-0 shadow-sm">
                <TabsTrigger
                  value="Sale"
                  className="text-sm hover:rounded-full hover:bg-[#eee] hover:text-[#000] hover:shadow-md data-[state=active]:rounded-full data-[state=active]:bg-black data-[state=active]:text-white data-[state=active]:shadow-md"
                >
                  <Link href="/compare?type=Sale">
                    Sale ({resales?.length})
                  </Link>
                </TabsTrigger>
                <TabsTrigger
                  value="Rental"
                  className="text-sm hover:rounded-full hover:bg-[#eee] hover:text-[#000] hover:shadow-md data-[state=active]:rounded-full data-[state=active]:bg-black data-[state=active]:text-white data-[state=active]:shadow-md"
                >
                  <Link href="/compare?type=Rental">
                    Rental ({rentals?.length})
                  </Link>
                </TabsTrigger>
                <TabsTrigger
                  value="Projects"
                  className="text-sm hover:rounded-full hover:bg-[#eee] hover:text-[#000] hover:shadow-md data-[state=active]:rounded-full data-[state=active]:bg-black data-[state=active]:text-white data-[state=active]:shadow-md"
                >
                  <Link href="/compare?type=Projects">
                    Projects ({projects?.length})
                  </Link>
                </TabsTrigger>
              </TabsList>
            </div>
            <TabsContent value="Sale">
              <React.Suspense>
                <Sale />
              </React.Suspense>
            </TabsContent>
            <TabsContent value="Rental">
              <React.Suspense>
                <Rent />
              </React.Suspense>
            </TabsContent>
            <TabsContent value="Projects">
              <React.Suspense>
                <Project />
              </React.Suspense>
            </TabsContent>
          </Tabs>
        </Section>
      ) : (
        <Loader />
      )}
    </>
  );
};

export default Compare;
