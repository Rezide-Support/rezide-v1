"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import KioskNavbar from "@/components/kiosk/KioskNavbar";
import { Input } from "@/components/ui/input";
import { useGetListingQuery } from "@/lib/slice/api/listingApiSlice";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { useShowInterestMutation } from "@/lib/slice/api/kioskApiSlice";
import { toast } from "sonner";
import { popAndReturnArray } from "@/utils/helpers";

const InterestedFormSchema = z.object({
  name: z.string().nonempty("Name is required"),
  phone: z.string().nonempty("Phone is required"),
});
type InterestedFormValues = z.infer<typeof InterestedFormSchema>;

const defaultValues: InterestedFormValues = {
  name: "",
  phone: "",
};

interface InterestedFormProps {
  params: { listingId: string; listingName: string };
}

type UserDetails = {
  name?: string;
  phone?: string;
};

export default function KioskInterestedForm() {
  const searchParams = useSearchParams();
  const listingName = searchParams.get("listingName");
  const listingId = searchParams.get("listingId");
  const { replace } = useRouter();

  const form = useForm<InterestedFormValues>({
    resolver: zodResolver(InterestedFormSchema),
    defaultValues,
    mode: "onChange",
  });

  const { data: getListing, isLoading: isLoadingListing } =
    useGetListingQuery(listingId);

  const listing = getListing !== undefined ? getListing : null;

  const brokerName =
    listing &&
    `${listing.broker_and_agent?.data?.fname} ${listing.broker_and_agent?.data?.lname}`;

  const [userDetails, setUserDetails] = useState<UserDetails>({
    name: "",
    phone: "",
  });
  const projectName = localStorage.getItem("kioskProject") || "";

  const [showInterest] = useShowInterestMutation();

  const onSubmit = async (data: InterestedFormValues) => {
    const payload = {
      listing_id: listingId,
      name: data?.name,
      mobile_no: data?.phone,
    };

    try {
      const res = await showInterest(payload).unwrap();

      if (res) {
        toast.success("Form submitted successfully!");
        form.reset();
        replace(`/kiosk/${projectName}/form-success?brokerName=${brokerName}`);
      }
    } catch (e) {
      toast.error("Something went wrong. Please try again after sometime!");
      console.log(e);
    }
  };

  return listingId && listingName ? (
    <main className="relative flex h-full flex-col bg-black">
      {/* Top Section */}
      <KioskNavbar projectName={projectName} />

      {/* Content Wrapper */}
      <div className="relative mt-12 flex-1 p-6">
        {/* Heading */}
        <div className="flex flex-col items-center justify-center">
          <h1 className="mb-4 text-5xl font-bold leading-normal text-white">
            Showing interest in{" "}
            {popAndReturnArray(listingName.split(",")).join(",")}
          </h1>
          <h2 className="mt-4 flex items-center text-center text-4xl font-semibold leading-normal text-white opacity-75">
            Fill details below and {brokerName} will get in touch with you.
          </h2>
        </div>

        {/* Form */}
        <div className="mt-12 flex-1 rounded-3xl px-2">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormControl>
                      <Input
                        placeholder="Enter your name"
                        className="rounded-3xl border-none bg-white px-12 py-16 text-4xl text-black outline-none ring-0 placeholder:uppercase placeholder:text-muted-foreground focus-visible:ring-0"
                        autoComplete="off"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage className="text-4xl" />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="phone"
                render={({ field }) => (
                  <FormItem>
                    <FormControl>
                      <Input
                        type="tel"
                        placeholder="Enter your mobile no."
                        className="rounded-3xl border-none bg-white px-12 py-16 text-4xl text-black outline-none ring-0 placeholder:uppercase placeholder:text-muted-foreground focus-visible:ring-0"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage className="text-4xl" />
                  </FormItem>
                )}
              />
              <Button
                className={cn(
                  "absolute bottom-20 right-1/2 w-[1020px] translate-x-1/2 rounded-3xl bg-gray-600 py-14 text-4xl uppercase hover:bg-gray-600 disabled:bg-gray-800 disabled:text-gray-500",
                  form.formState.isSubmitting &&
                    "cursor-not-allowed, pointer-events-none disabled:bg-gray-800 disabled:text-gray-500"
                )}
                disabled={form.formState.isSubmitting}
              >
                {form.formState.isSubmitting ? "Sending..." : "Submit"}
              </Button>
            </form>
          </Form>

          {/* <Button
            className="absolute bottom-20 right-1/2 w-[1020px] translate-x-1/2 rounded-3xl bg-gray-600 py-14 text-4xl uppercase hover:bg-gray-600 disabled:bg-gray-800 disabled:text-gray-500"
            asChild
          >
            <Link
              href={{
                pathname: `/kiosk/${projectName}/form-success`,
                query: {
                  brokerName,
                },
              }}
            >
              Submit
            </Link>
          </Button> */}
        </div>
      </div>
    </main>
  ) : (
    <main className="flex h-full w-full items-center justify-center bg-black">
      <p className="text-3xl text-white">Loading Listing...</p>
    </main>
  );
}
