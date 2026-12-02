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
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import KioskLookingForApartmentForm from "./_components";

const RequirementsFormSchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters." }),
  phone: z.string().min(10, { message: "Phone is required" }),
  rentBuy: z.enum(["buy", "rent"], {
    required_error: "Please select at least one option",
  }),
  bhk: z.enum(["1 BHK", "2 BHK", "3 BHK", "3.5 BHK"], {
    required_error: "Please select at least one option",
  }),
  furnishing: z.enum(["Unfurnished", "Semi-Furnished", "Furnished"], {
    required_error: "Please select at least one option",
  }),
  floor: z.enum(["lower", "middle", "upper"], {
    required_error: "Please select at least one option",
  }),
  exitDirection: z.enum(["East", "West", "North", "South"], {
    required_error: "Please select at least one option",
  }),
  maximumBudget: z
    .number()
    .positive()
    .gt(45000, "Maximum budget must be greater than 45,000"),
});
type RequirementsFormValues = z.infer<typeof RequirementsFormSchema>;

const defaultValues: RequirementsFormValues = {
  name: "",
  phone: "",
  rentBuy: "buy",
  bhk: "1 BHK",
  furnishing: "Unfurnished",
  floor: "lower",
  exitDirection: "East",
  maximumBudget: 45000,
};

interface InterestedFormProps {
  params: { listingId: string; listingName: string };
}

type UserDetails = {
  name?: string;
  phone?: string;
};

export default function KioskRequirementsForm() {
  const searchParams = useSearchParams();
  const listingName = searchParams.get("listingName");
  const listingId = searchParams.get("listingId");
  const projectId = localStorage.getItem("kioskProjectId") || "";
  console.log("projectId", projectId);
  const { replace } = useRouter();

  const form = useForm<RequirementsFormValues>({
    resolver: zodResolver(RequirementsFormSchema),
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

  return projectId ? (
    <main className="relative flex h-full flex-col bg-black">
      {/* Top Section */}
      <KioskNavbar projectName={projectName} />

      {/* Content Wrapper */}
      <div className="relative mt-0 flex-1 bg-black p-6">
        <KioskLookingForApartmentForm />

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
    </main>
  ) : (
    <main className="flex h-full w-full items-center justify-center bg-black">
      <p className="text-3xl text-white">Loading Listing...</p>
    </main>
  );
}
