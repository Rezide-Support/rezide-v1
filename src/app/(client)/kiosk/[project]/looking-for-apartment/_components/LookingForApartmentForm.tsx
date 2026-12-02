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
import { useFormData } from "@/components/providers/FormProvider";
import { useGetProjectQuery } from "@/lib/slice/api/projectApiSlice";
import { Skeleton } from "@/components/ui/skeleton";
import { Checkbox } from "@/components/ui/checkbox";
import { Icon } from "@/components/elements/Icon";

const RequirementsSchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters." }),
  mobile_no: z.string().min(10, { message: "Phone is required" }),
  property_purpose: z.enum(["buy", "rent"], {
    required_error: "Please select at least one option",
  }),
  bhk: z.array(z.string()).refine((value) => value.some((item) => item), {
    message: "Please select at least one option",
  }),
  floor: z.array(
    z.enum(["lower", "middle", "upper", "any"], {
      required_error: "Please select at least one option",
    })
  ),
});

const isRentSchema = z.object({
  property_purpose: z.literal("rent"),
  furnishing: z.array(
    z.enum(["unfurnished", "semi-furnished", "fully-furnished", "any"], {
      required_error: "Please select at least one option",
    })
  ),
});

const isBuySchema = z.object({
  property_purpose: z.literal("buy"),
  exit_direction: z.array(
    z.enum(["east", "west", "north", "south", "any"], {
      required_error: "Please select at least one option",
    })
  ),
});

const isBuyOrRentSchema = z.discriminatedUnion("property_purpose", [
  isBuySchema,
  isRentSchema,
]);

const RequirementsFormSchema = z.intersection(
  isBuyOrRentSchema,
  RequirementsSchema
);

export type RequirementsFormValues = z.infer<typeof RequirementsFormSchema> & {
  furnishing: string[];
  exit_direction: string[];
};

const defaultValues: RequirementsFormValues = {
  name: "",
  mobile_no: "",
  property_purpose: "buy",
  bhk: [],
  furnishing: [],
  floor: [],
  exit_direction: [],
};

interface InterestedFormProps {
  params: { listingId: string; listingName: string };
}

type UserDetails = {
  name?: string;
  phone?: string;
};

export default function LookingForApartmentForm({
  formStep,
  nextFormStep,
}: {
  formStep: number;
  nextFormStep: () => void;
}) {
  const searchParams = useSearchParams();
  const listingId = searchParams.get("listingId");
  const projectId = localStorage.getItem("kioskProjectId") || "";

  const { data: project, isLoading: isProjectLoading } =
    useGetProjectQuery(projectId);

  const configLength =
    project?.project?.configuration?.filter(
      (value: any) => value?.layout === "Habitable"
    ).length || 2;

  // Unique BHK list
  const uniqueBhkList = project?.project?.configuration
    ?.filter((value: any) => value?.layout === "Habitable")
    .map((value: any) => value?.bhk)
    .filter(
      (value: any, index: number, self: any) => self.indexOf(value) === index
    );

  const { setFormValues } = useFormData() as {
    setFormValues: (data: RequirementsFormValues) => void;
  };

  const form = useForm<RequirementsFormValues>({
    resolver: zodResolver(RequirementsFormSchema),
    defaultValues,
    mode: "onChange",
  });

  const watchPropertyPurpose = form.watch("property_purpose");

  const onSubmit = async (data: RequirementsFormValues) => {
    setFormValues(data);
    nextFormStep();
  };

  const furnishingOptions = [
    {
      id: "1",
      value: "any",
      label: "Any",
    },
    {
      id: "2",
      value: "unfurnished",
      label: "Unfurnished",
    },
    {
      id: "3",
      value: "semi-furnished",
      label: "Semi-furnished",
    },
    {
      id: "4",
      value: "fully-furnished",
      label: "Fully-furnished",
    },
  ] as const;

  const floorOptions = [
    {
      id: "1",
      value: "any",
      label: "Any",
    },
    {
      id: "2",
      value: "lower",
      label: "Lower Floor",
    },
    {
      id: "3",
      value: "middle",
      label: "Middle Floor",
    },
    {
      id: "4",
      value: "upper",
      label: "Upper Floor",
    },
  ] as const;

  const exitDirectionOptions = [
    {
      id: "1",
      value: "any",
      label: "any",
    },
    {
      id: "2",
      value: "east",
      label: "East",
    },
    {
      id: "3",
      value: "west",
      label: "West",
    },
    {
      id: "4",
      value: "north",
      label: "North",
    },
    {
      id: "5",
      value: "south",
      label: "South",
    },
  ] as const;

  return (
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

        <FormField
          control={form.control}
          name="property_purpose"
          render={({ field }) => (
            <FormItem className="flex items-center rounded-3xl bg-white px-12 py-16">
              <FormLabel className="mr-8 block text-4xl uppercase">
                Looking to
              </FormLabel>
              <FormControl>
                <RadioGroup
                  defaultValue={field.value}
                  onValueChange={field.onChange}
                  className="grid grid-cols-2"
                >
                  <div className="flex items-center space-x-6">
                    <RadioGroupItem
                      value="buy"
                      id="input-buy"
                      className="peer hidden"
                      // iconClassName="h-10 w-10"
                    />
                    <FormLabel
                      htmlFor="input-buy"
                      className="group flex cursor-pointer items-center justify-center gap-x-4 text-4xl uppercase"
                    >
                      <span className="relative aspect-square h-12 w-12 rounded-full border border-primary p-2 text-primary shadow focus:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50">
                        <span className="flex h-full w-full items-center justify-center rounded-full bg-transparent peer-aria-checked:group-[]:bg-primary" />
                      </span>
                      Buy
                    </FormLabel>
                  </div>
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
                      Rent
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
          name="bhk"
          render={({ field }) => (
            <FormItem className="rounded-3xl bg-white px-12 py-16">
              {/* <FormLabel className="mb-12 block border-b border-black pb-6 text-4xl uppercase">
                BHK
              </FormLabel> */}
              <FormControl>
                <div className="grid grid-cols-2 gap-y-4">
                  {isProjectLoading ? (
                    Array.from({ length: configLength }).map((_, index) => (
                      <Skeleton key={index} className="h-12" />
                    ))
                  ) : uniqueBhkList?.length > 0 ? (
                    uniqueBhkList?.map((value: any, index: number) => {
                      const isChecked = field.value?.includes(value);
                      return (
                        <div
                          className="flex items-center space-x-6"
                          key={index}
                        >
                          <Checkbox
                            className="peer hidden"
                            // checked={field.value?.includes(value)}
                            defaultChecked={field.value?.includes(value)}
                            onCheckedChange={(checked) => {
                              return checked
                                ? field.onChange?.(
                                    field.value && field.value.length > 0
                                      ? [...(field.value as string[]), value]
                                      : [value]
                                  )
                                : field.onChange?.(
                                    (field.value as string[]).filter(
                                      (item) => item !== value
                                    )
                                  );
                            }}
                            id={`input-bhk-${value.replace(/[.\s]/g, "-")}`}
                          />
                          <FormLabel
                            htmlFor={`input-bhk-${value.replace(/[.\s]/g, "-")}`}
                            className="group flex cursor-pointer items-center justify-center gap-x-4 text-4xl uppercase"
                          >
                            <span className="relative aspect-square h-12 w-12 rounded-full border border-primary p-2 text-primary shadow focus:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 peer-aria-checked:group-[]:bg-primary">
                              {isChecked && (
                                <Icon
                                  name="FaCheck"
                                  className="h-full w-full text-white"
                                />
                              )}
                            </span>
                            {value}
                          </FormLabel>
                        </div>
                      );
                    })
                  ) : (
                    <p className="text-4xl uppercase">
                      No configurations available
                    </p>
                  )}
                </div>
              </FormControl>

              <FormMessage className="text-4xl" />
            </FormItem>
          )}
        />

        {watchPropertyPurpose === "rent" && (
          <FormField
            control={form.control}
            name="furnishing"
            render={({ field }) => (
              <FormItem className="rounded-3xl bg-white px-12 py-16">
                {/* <FormLabel className="mb-12 block border-b border-black pb-6 text-4xl uppercase">
                  Furnishing
                </FormLabel> */}
                <FormControl>
                  <div className="grid grid-cols-2 gap-y-4">
                    {furnishingOptions?.length > 0 ? (
                      furnishingOptions?.map((option: any, index: number) => {
                        const isChecked =
                          field.value?.includes(option.value) ||
                          option.value === "any";

                        return (
                          <div
                            className="flex items-center space-x-6"
                            key={option.id}
                          >
                            <Checkbox
                              className="peer hidden"
                              // checked={field.value?.includes(value)}
                              defaultChecked={isChecked}
                              onCheckedChange={(checked) => {
                                return checked
                                  ? field.onChange?.(
                                      field.value && field.value.length > 0
                                        ? [
                                            ...(field.value as string[]),
                                            option.value,
                                          ]
                                        : [option.value]
                                    )
                                  : field.onChange?.(
                                      (field.value as string[]).filter(
                                        (item) => item !== option.value
                                      )
                                    );
                              }}
                              id={`input-furnishing-${option.value.replace(/[_\s]/g, "-")}`}
                            />
                            <FormLabel
                              htmlFor={`input-furnishing-${option.value.replace(/[_\s]/g, "-")}`}
                              className="group flex cursor-pointer items-center justify-center gap-x-4 text-4xl uppercase"
                            >
                              <span className="relative aspect-square h-12 w-12 rounded-full border border-primary p-2 text-primary shadow focus:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 peer-aria-checked:group-[]:bg-primary">
                                {isChecked && (
                                  <Icon
                                    name="FaCheck"
                                    className="h-full w-full text-white"
                                  />
                                )}
                              </span>
                              {option.label}
                            </FormLabel>
                          </div>
                        );
                      })
                    ) : (
                      <p className="text-4xl uppercase">
                        No configurations available
                      </p>
                    )}
                  </div>
                </FormControl>
                <FormMessage className="text-4xl" />
              </FormItem>
            )}
          />
        )}

        <FormField
          control={form.control}
          name="floor"
          render={({ field }) => (
            <FormItem className="rounded-3xl bg-white px-12 py-16">
              {/* <FormLabel className="mb-12 block border-b border-black pb-6 text-4xl uppercase">
                Floor
              </FormLabel> */}
              <FormControl>
                <div className="grid grid-cols-2 gap-y-4">
                  {floorOptions?.length > 0 ? (
                    floorOptions?.map((option: any, index: number) => {
                      const isChecked =
                        field.value?.includes(option.value) ||
                        option.value === "any";

                      return (
                        <div
                          className="flex items-center space-x-6"
                          key={option.id}
                        >
                          <Checkbox
                            className="peer hidden"
                            // checked={field.value?.includes(value)}
                            defaultChecked={isChecked}
                            onCheckedChange={(checked) => {
                              return checked
                                ? field.onChange?.(
                                    field.value && field.value.length > 0
                                      ? [
                                          ...(field.value as string[]),
                                          option.value,
                                        ]
                                      : [option.value]
                                  )
                                : field.onChange?.(
                                    (field.value as string[]).filter(
                                      (item) => item !== option.value
                                    )
                                  );
                            }}
                            id={`input-floor-${option.value.replace(/[_\s]/g, "-")}`}
                          />
                          <FormLabel
                            htmlFor={`input-floor-${option.value.replace(/[_\s]/g, "-")}`}
                            className="group flex cursor-pointer items-center justify-center gap-x-4 text-4xl uppercase"
                          >
                            <span className="relative aspect-square h-12 w-12 rounded-full border border-primary p-2 text-primary shadow focus:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 peer-aria-checked:group-[]:bg-primary">
                              {isChecked && (
                                <Icon
                                  name="FaCheck"
                                  className="h-full w-full text-white"
                                />
                              )}
                            </span>
                            {option.label}
                          </FormLabel>
                        </div>
                      );
                    })
                  ) : (
                    <p className="text-4xl uppercase">
                      No configurations available
                    </p>
                  )}
                </div>
              </FormControl>
              <FormMessage className="text-4xl" />
            </FormItem>
          )}
        />

        {watchPropertyPurpose === "buy" && (
          <FormField
            control={form.control}
            name="exit_direction"
            render={({ field }) => (
              <FormItem className="rounded-3xl bg-white px-12 py-16">
                <FormLabel className="mb-12 block border-b border-black pb-6 text-4xl uppercase">
                  Exit Direction
                </FormLabel>
                <FormControl>
                  <div className="grid grid-cols-3 gap-y-4">
                    {exitDirectionOptions?.length > 0 ? (
                      exitDirectionOptions?.map(
                        (option: any, index: number) => {
                          const isChecked =
                            field.value?.includes(option.value) ||
                            option.value === "any";

                          return (
                            <div
                              className="flex items-center space-x-6"
                              key={option.id}
                            >
                              <Checkbox
                                className="peer hidden"
                                // checked={field.value?.includes(value)}
                                defaultChecked={isChecked}
                                onCheckedChange={(checked) => {
                                  return checked
                                    ? field.onChange?.(
                                        field.value && field.value.length > 0
                                          ? [
                                              ...(field.value as string[]),
                                              option.value,
                                            ]
                                          : [option.value]
                                      )
                                    : field.onChange?.(
                                        (field.value as string[]).filter(
                                          (item) => item !== option.value
                                        )
                                      );
                                }}
                                id={`input-exit-dir-${option.value.replace(/[_\s]/g, "-")}`}
                              />
                              <FormLabel
                                htmlFor={`input-exit-dir-${option.value.replace(/[_\s]/g, "-")}`}
                                className="group flex cursor-pointer items-center justify-center gap-x-4 text-4xl uppercase"
                              >
                                <span className="relative aspect-square h-12 w-12 rounded-full border border-primary p-2 text-primary shadow focus:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 peer-aria-checked:group-[]:bg-primary">
                                  {isChecked && (
                                    <Icon
                                      name="FaCheck"
                                      className="h-full w-full text-white"
                                    />
                                  )}
                                </span>
                                {option.label}
                              </FormLabel>
                            </div>
                          );
                        }
                      )
                    ) : (
                      <p className="text-4xl uppercase">
                        No configurations available
                      </p>
                    )}
                  </div>
                </FormControl>
                <FormMessage className="text-4xl" />
              </FormItem>
            )}
          />
        )}

        {/* <FormField
          control={form.control}
          name="maximum_budget"
          render={({ field }) => (
            <FormItem>
              <FormControl>
                <Input
                  autoComplete="off"
                  type="number"
                  placeholder="Enter your maximum budget"
                  className="rounded-3xl border-none bg-white px-12 py-16 text-4xl text-black outline-none ring-0 placeholder:uppercase placeholder:text-muted-foreground focus-visible:ring-0"
                  {...field}
                />
              </FormControl>
              <FormMessage className="text-4xl" />
            </FormItem>
          )}
        /> */}

        <Button className="w-[1020px] rounded-3xl bg-gray-600 py-14 text-4xl uppercase hover:bg-gray-600 disabled:bg-gray-800 disabled:text-gray-500">
          Continue
        </Button>
      </form>
    </Form>
  );
}
