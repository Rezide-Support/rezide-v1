"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { useFormData } from "@/components/providers/FormProvider";
import { useGetProjectQuery } from "@/lib/slice/api/projectApiSlice";
import { Skeleton } from "@/components/ui/skeleton";
import { Checkbox } from "@/components/ui/checkbox";
import { Icon } from "@/components/elements/Icon";

const ListApartmentFormSchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters." }),
  mobile_no: z.string().min(10, { message: "Phone is required" }),
  property_purpose: z.enum(["rent", "sale"], {
    required_error: "Please select at least one option",
  }),
});
export type ListApartmentFormValues = z.infer<typeof ListApartmentFormSchema>;

const defaultValues: ListApartmentFormValues = {
  name: "",
  mobile_no: "",
  property_purpose: "rent",
};

interface InterestedFormProps {
  params: { listingId: string; listingName: string };
}

type UserDetails = {
  name?: string;
  phone?: string;
};

export default function ListApartmentForm({
  formStep,
  nextFormStep,
}: {
  formStep: number;
  nextFormStep: () => void;
}) {
  const searchParams = useSearchParams();
  const projectId = localStorage.getItem("kioskProjectId") || "";
  const tower_name = searchParams.get("tower_name") || "";
  const unit_not = searchParams.get("unit_no") || "";

  const { setFormValues } = useFormData() as {
    setFormValues: (data: ListApartmentFormValues) => void;
  };

  const form = useForm<ListApartmentFormValues>({
    resolver: zodResolver(ListApartmentFormSchema),
    defaultValues,
    mode: "onChange",
  });

  const onSubmit = async (data: ListApartmentFormValues) => {
    setFormValues(data);
    nextFormStep();
  };

  return (
    <>
      {/* Content Wrapper */}
      <div className="relative mt-12 p-6">
        {/* Heading */}
        <div className="flex flex-col p-2">
          <h1 className="mb-6 text-6xl font-bold text-white">
            You have selected {tower_name}-{unit_not}
          </h1>
          <h2 className="text-3xl font-semibold leading-normal text-white opacity-75">
            Submit you apartment listing and we will have someone connect with
            you for listing details and property shoot.
          </h2>
        </div>
        {/* Form */}
        <div className="mt-12 flex-1 rounded-3xl bg-black px-2">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              <FormField
                control={form.control}
                name="property_purpose"
                render={({ field }) => (
                  <FormItem className="rounded-3xl bg-white px-12 py-16">
                    {/* <FormLabel className="mb-12 block border-b border-black pb-6 text-4xl uppercase">
                Looking to
              </FormLabel> */}
                    <FormControl>
                      <RadioGroup
                        defaultValue={field.value}
                        onValueChange={field.onChange}
                        className="space-y-8"
                      >
                        <div className="flex items-center space-x-6">
                          <RadioGroupItem
                            value="rent"
                            id="input-rent"
                            className="peer hidden"
                            // iconClassName="h-10 w-10"
                          />
                          <FormLabel
                            htmlFor="input-rent"
                            className="group flex cursor-pointer items-center justify-center gap-x-4 text-4xl uppercase"
                          >
                            <span className="relative aspect-square h-12 w-12 rounded-full border border-primary p-2 text-primary shadow focus:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50">
                              <span className="flex h-full w-full items-center justify-center rounded-full bg-transparent peer-aria-checked:group-[]:bg-primary" />
                            </span>
                            I want to rent out
                          </FormLabel>
                        </div>
                        <div className="flex items-center space-x-6">
                          <RadioGroupItem
                            value="sale"
                            id="input-sale"
                            className="peer hidden"
                            // iconClassName="h-10 w-10"
                          />
                          <FormLabel
                            htmlFor="input-sale"
                            className="group flex cursor-pointer items-center justify-center gap-x-4 text-4xl uppercase"
                          >
                            <span className="relative aspect-square h-12 w-12 rounded-full border border-primary p-2 text-primary shadow focus:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50">
                              <span className="flex h-full w-full items-center justify-center rounded-full bg-transparent peer-aria-checked:group-[]:bg-primary" />
                            </span>
                            I want to sell
                          </FormLabel>
                        </div>
                      </RadioGroup>
                    </FormControl>
                    <FormMessage className="text-4xl" />
                  </FormItem>
                )}
              />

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
                name="mobile_no"
                render={({ field }) => (
                  <FormItem>
                    <FormControl>
                      <Input
                        autoComplete="off"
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
                  "w-[1020px] rounded-3xl bg-gray-600 py-14 text-4xl uppercase hover:bg-gray-600 disabled:bg-gray-800 disabled:text-gray-500"
                )}
              >
                Continue
              </Button>
            </form>
          </Form>
        </div>
      </div>
    </>
  );
}
