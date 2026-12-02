"use client";
import React, { useEffect, useState } from "react";
import Banner from "@/components/elements/Banner";
import Section from "@/components/elements/Section";
import SectionTitle from "@/components/elements/SectionTitle";
import Image from "next/image";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { Icon } from "@/components/elements/Icon";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { AccordionElement } from "@/components/elements/AccordionElement";
import { CarouselTestimonial } from "@/components/carousels/CarouselTestimonial";
import { useSubmitDeveloperContactLeadMutation } from "@/lib/slice/api/developerApiSlice";

const formSchema = z.object({
  first_name: z
    .string()
    .min(2, {
      message: "First name must be at least 2 characters long.",
    })
    .max(50, { message: "First name must be under 50 characters." }),
  last_name: z
    .string()
    .min(2, {
      message: "Last name must be at least 2 characters long.",
    })
    .max(50, { message: "Last name must be under 50 characters." }),
  mobile: z
    .string()
    .regex(/^[0-9]{10}$/, {
      message: "Enter a valid 10-digit mobile number.",
    }),
  email: z.string().email({
    message: "Enter a valid email address.",
  }),
  locality: z.string().min(2, {
    message: "Locality must be at least 2 characters long.",
  }),
  project_name: z.string().min(2, {
    message: "Project name must be at least 2 characters long.",
  }),
  flat_no: z.string().min(1, {
    message: "Flat number cannot be empty.",
  }),
  looking: z.enum(["sell", "rent"], {
    errorMap: () => ({ message: "Please select Sell or Rent." }),
  }),
});

const ListProperty = () => {
  // 1. Define your form.
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      first_name: "",
      last_name: "",
      mobile: "",
      email: "",
      locality: "",
      project_name: "",
      flat_no: "",
    },
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionState, setSubmissionState] = useState<
    "idle" | "success" | "error"
  >("idle");
  const [submissionMessage, setSubmissionMessage] = useState("");
  const [showForm, setShowForm] = useState(true);
  const [submitDeveloperLead] = useSubmitDeveloperContactLeadMutation();

  // 2. Define a submit handler.
  async function onSubmit(values: z.infer<typeof formSchema>) {
    try {
      setIsSubmitting(true);
      setSubmissionState("idle");
      setSubmissionMessage("");

      const pageUrl =
        typeof window !== "undefined" ? window.location.href : "";
      const fullName = `${values.first_name} ${values.last_name}`.trim();
      const lookingLabel =
        values.looking === "sell"
          ? "List property for sale"
          : "List property for rent";

      await submitDeveloperLead({
        type: "listProperty",
        fullName,
        mobile: values.mobile,
        email: values.email,
        locality: values.locality,
        projectName: values.project_name,
        flatNo: values.flat_no,
        lookingFor: lookingLabel,
        source: "Rezide.in property listing form",
      }).unwrap();

      setSubmissionState("success");
      setSubmissionMessage("Our team will connect with you shortly.");
      setShowForm(false);
      form.reset();
    } catch (error: unknown) {
      setSubmissionState("error");
      setSubmissionMessage(
        error instanceof Error
          ? error.message
          : "Unexpected error. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  useEffect(() => {
    if (submissionState === "success") {
      const timeoutId = window.setTimeout(() => {
        setShowForm(true);
        setSubmissionState("idle");
        setSubmissionMessage("");
      }, 30000);
      return () => window.clearTimeout(timeoutId);
    }
  }, [submissionState]);
  return (
    <>
      <Banner className="h-[550px] bg-[#000000] xl:h-[642px]">
        <div className="col-start-1 row-start-1 flex h-[550px] w-auto items-center justify-center lg:h-[642px]">
          <div className="container mx-auto px-2 md:px-8 lg:px-0">
            <div className="grid items-center justify-between px-3 md:justify-center lg:flex">
              <div className="basis-2/4">
                <h1 className="mb-10 text-2xl font-bold text-[#fff] lg:text-6xl">
                  Sell or Rent <br /> your house using our platform
                </h1>
              </div>
              <div className="basis-1/3">
                <Image
                  src={"/assets/image/list-banner.png"}
                  width={450}
                  height={450}
                  alt=""
                  priority
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </Banner>
      <Section className="py-20">
        <div className="m-auto max-w-fit lg:max-w-4xl">
          <div className="mb-5 text-center text-base font-semibold text-[#000] lg:text-xl xl:text-2xl">
            Want to have a hassle-free experience?
            <br /> Connect with our panel of expert realtors.
          </div>
          <div className="mb-5 text-center text-base font-normal text-[#6A6A6A]">
            We&apos;ll match you with a local realtor or agent who knows your
            market best.
            <br /> Fill out the form below to get started right away.
          </div>
          {showForm ? (
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="px-2">
                <div className="my-10 grid grid-cols-1 items-center gap-4 md:grid-cols-2">
                <FormField
                  control={form.control}
                  name="first_name"
                  render={({ field }) => (
                    <FormItem>
                      <FormControl>
                        <Input
                          placeholder="First Name"
                          {...field}
                          className="bg-transaprent flex h-10 w-full flex-1 rounded-md border border-input px-3 py-2 text-sm shadow-none outline-none placeholder:text-muted-foreground focus-within:outline-none focus-within:ring-1 focus-within:ring-ring"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="last_name"
                  render={({ field }) => (
                    <FormItem>
                      <FormControl>
                        <Input
                          placeholder="Last Name"
                          {...field}
                          className="bg-transaprent flex h-10 w-full flex-1 rounded-md border border-input px-3 py-2 text-sm shadow-none outline-none placeholder:text-muted-foreground focus-within:outline-none focus-within:ring-1 focus-within:ring-ring"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="mobile"
                  render={({ field }) => (
                    <FormItem>
                      <FormControl>
                        <Input
                          placeholder="Mobile Number"
                          {...field}
                          className="bg-transaprent flex h-10 w-full flex-1 rounded-md border border-input px-3 py-2 text-sm shadow-none outline-none placeholder:text-muted-foreground focus-within:outline-none focus-within:ring-1 focus-within:ring-ring"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormControl>
                        <Input
                          placeholder="Email Address"
                          {...field}
                          className="bg-transaprent flex h-10 w-full flex-1 rounded-md border border-input px-3 py-2 text-sm shadow-none outline-none placeholder:text-muted-foreground focus-within:outline-none focus-within:ring-1 focus-within:ring-ring"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="locality"
                  render={({ field }) => (
                    <FormItem>
                      <FormControl>
                        <Input
                          placeholder="Locality"
                          {...field}
                          className="bg-transaprent flex h-10 w-full flex-1 rounded-md border border-input px-3 py-2 text-sm shadow-none outline-none placeholder:text-muted-foreground focus-within:outline-none focus-within:ring-1 focus-within:ring-ring"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="project_name"
                  render={({ field }) => (
                    <FormItem>
                      <FormControl>
                        <Input
                          placeholder="Project Name"
                          {...field}
                          className="bg-transaprent flex h-10 w-full flex-1 rounded-md border border-input px-3 py-2 text-sm shadow-none outline-none placeholder:text-muted-foreground focus-within:outline-none focus-within:ring-1 focus-within:ring-ring"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="flat_no"
                  render={({ field }) => (
                    <FormItem>
                      <FormControl>
                        <Input
                          placeholder="Flat no."
                          {...field}
                          className="bg-transaprent flex h-10 w-full flex-1 rounded-md border border-input px-3 py-2 text-sm shadow-none outline-none placeholder:text-muted-foreground focus-within:outline-none focus-within:ring-1 focus-within:ring-ring"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="looking"
                  render={({ field }) => (
                    <FormItem>
                      <Select
                        onValueChange={field.onChange}
                        value={field.value || undefined}
                      >
                        <FormControl>
                          <SelectTrigger className="bg-transaprent flex h-10 w-full flex-1 rounded-md border border-input px-3 py-2 text-sm shadow-none outline-none placeholder:text-muted-foreground focus-within:outline-none focus-within:ring-1 focus-within:ring-ring">
                            <SelectValue placeholder="Looking to sell or rent-out?" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectGroup>
                            <SelectItem value="sell">Sell</SelectItem>
                            <SelectItem value="rent">Rent</SelectItem>
                          </SelectGroup>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                </div>
                <Button type="submit" className="w-full" disabled={isSubmitting}>
                  {isSubmitting ? "Submitting..." : "Submit"}
                </Button>
              </form>
            </Form>
          ) : null}
          {submissionState !== "idle" && (
            <div
              className={`mt-6 rounded-2xl border p-6 text-center ${
                submissionState === "success"
                  ? "border-green-200 bg-green-50 text-green-700"
                  : "border-red-200 bg-red-50 text-red-700"
              }`}
            >
              {submissionState === "success" ? (
                <div className="flex flex-col items-center gap-3 text-center">
                  <Icon name="FaCheckCircle" className="h-10 w-10 text-green-500" />
                  <p className="text-base font-semibold">
                    Your request has been successfully submitted
                  </p>
                  <p className="text-sm text-green-700">{submissionMessage}</p>
                </div>
              ) : (
                <p className="text-sm font-medium">{submissionMessage}</p>
              )}
            </div>
          )}
          <p className="mt-3 px-0 text-center text-xs lg:px-10">
            By submitting this form you agree that Rezide and subscribed realtor
            on this platform may contact you, including with calls or texts by
            automated means. You also agree to our Terms of Service and Privacy
            Policy.
          </p>
        </div>
      </Section>
      <Banner className="h-[550px] bg-[#000000] md:h-[600px] xl:h-[400px]">
        <div className="col-start-1 row-start-1 flex h-[550px] w-auto items-center justify-center lg:h-[400px]">
          <div className="container mx-auto px-2 md:px-8">
            <div className="grid items-center justify-between gap-10 px-5 lg:flex lg:px-0">
              <div className="m-auto basis-3/4">
                <h1 className="mb-10 text-2xl font-bold text-[#fff] md:mt-5 lg:text-6xl">
                  Stay updated on market trends in your building
                </h1>
                <p className="mb-10 text-base font-medium text-[#fff]">
                  Find our what other people have paid and what other owners are
                  asking in your building.
                </p>
              </div>
              <div className="m-auto basis-1/4">
                <Image
                  src={"/assets/image/market-trend.png"}
                  width={436}
                  height={436}
                  alt=""
                  priority
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </Banner>
      <Section className="py-10">
        <SectionTitle
          title="Making the process easy"
          className="mb-5 text-2xl"
        />
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          <div className="grid items-center justify-center gap-8 border border-[#EAEAEA] bg-[#F2F2F2] px-10 py-10 md:px-20 md:py-10">
            <span className=" m-auto flex h-16 w-16 items-center justify-center rounded-[50%] bg-[#242424] text-4xl font-bold text-[#fff]">
              1
            </span>
            <p className=" text-center font-semibold md:text-xl">
              Select your local realtor on our platform
            </p>
          </div>
          <div className="grid items-center justify-center gap-8 border border-[#EAEAEA] bg-[#F2F2F2] px-10 py-10 md:px-20 md:py-10">
            <span className=" m-auto flex h-16 w-16 items-center justify-center rounded-[50%] bg-[#242424] text-4xl font-bold text-[#fff]">
              2
            </span>
            <p className=" text-center font-semibold md:text-xl">
              Connect with him through our platform
            </p>
          </div>
          <div className="grid items-center justify-center gap-8 border border-[#EAEAEA] bg-[#F2F2F2] px-10 py-10 md:px-20 md:py-10">
            <span className=" m-auto flex h-16 w-16 items-center justify-center rounded-[50%] bg-[#242424] text-4xl font-bold text-[#fff]">
              3
            </span>
            <p className=" text-center font-semibold md:text-xl">
              Approve your property listings
            </p>
          </div>
          <div className="grid items-center justify-center gap-8 border border-[#EAEAEA] bg-[#F2F2F2] px-10 py-10 md:px-20 md:py-10">
            <span className=" m-auto flex h-16 w-16 items-center justify-center rounded-[50%] bg-[#242424] text-4xl font-bold text-[#fff]">
              4
            </span>
            <p className=" text-center font-semibold md:text-xl">
              Get updates and notifications
            </p>
          </div>
          <div className="grid items-center justify-center gap-8 border border-[#EAEAEA] bg-[#F2F2F2] px-10 py-10 md:px-20 md:py-10">
            <span className=" m-auto flex h-16 w-16 items-center justify-center rounded-[50%] bg-[#242424] text-4xl font-bold text-[#fff]">
              5
            </span>
            <p className=" text-center font-semibold md:text-xl">
              Get offers from clients through platform
            </p>
          </div>
          <div className="grid items-center justify-center gap-8 border border-[#EAEAEA] bg-[#F2F2F2] px-10 py-10 md:px-20 md:py-10">
            <span className=" m-auto flex h-16 w-16 items-center justify-center rounded-[50%] bg-[#242424] text-4xl font-bold text-[#fff]">
              6
            </span>
            <p className=" text-center font-semibold md:text-xl">
              Negotiate and finalize terms{" "}
            </p>
          </div>
        </div>
      </Section>
      <Banner className="h-[650px] bg-[#000000] xl:h-[500px]">
        <div className="col-start-1 row-start-1 flex h-[650px] w-auto items-center justify-center lg:h-[500px]">
          <div className="container mx-auto px-2 md:px-8">
            <div className="grid items-center justify-between px-5 lg:flex lg:gap-10 lg:px-0">
              <div className="m-auto basis-1/4">
                <h1 className="mb-10 text-2xl font-bold text-[#fff] lg:text-5xl">
                  Benefits of listing your property on our platform
                </h1>
              </div>
              <div className="basis-3/4">
                <AccordionElement
                  style={"#fff"}
                  type="single"
                  items={[
                    {
                      label: "Society resale registry",
                      AccordionTrigger: {
                        className:
                          "gap-8 text-left text-sm text-[#fff] md:text-base",
                      },
                      accordionContent: {
                        className: "text-xs text-[#fff] md:text-sm",
                      },
                      content: () => (
                        <>
                          <p>
                            Do you wonder, what is the fair resale value for
                            your apartment? Don’t take our or anybody’s word for
                            it. Access our Society Resale Registry, where you
                            can view all resale records for your Residential
                            complex, sourced from government database &
                            registration record, updated on a fortnightly basis.
                          </p>
                        </>
                      ),
                    },
                    {
                      label: "Apartment inspection",
                      AccordionTrigger: {
                        className:
                          "gap-8 text-left text-sm text-[#fff] md:text-base",
                      },
                      accordionContent: {
                        className: "text-xs text-[#fff] md:text-sm",
                      },
                      content: () => (
                        <>
                          <p>
                            Do you wonder, what is the fair resale value for
                            your apartment? Don’t take our or anybody’s word for
                            it. Access our Society Resale Registry, where you
                            can view all resale records for your Residential
                            complex, sourced from government database &
                            registration record, updated on a fortnightly basis.
                          </p>
                        </>
                      ),
                    },
                    {
                      label: "Photography, floor plans, etc.",
                      AccordionTrigger: {
                        className:
                          "gap-8 text-left text-sm text-[#fff] md:text-base",
                      },
                      accordionContent: {
                        className: "text-xs text-[#fff] md:text-sm",
                      },
                      content: () => (
                        <>
                          <p>
                            Do you wonder, what is the fair resale value for
                            your apartment? Don’t take our or anybody’s word for
                            it. Access our Society Resale Registry, where you
                            can view all resale records for your Residential
                            complex, sourced from government database &
                            registration record, updated on a fortnightly basis.
                          </p>
                        </>
                      ),
                    },
                    {
                      label: "Apartment listings",
                      AccordionTrigger: {
                        className:
                          "gap-8 text-left text-sm text-[#fff] md:text-base",
                      },
                      accordionContent: {
                        className: "text-xs text-[#fff] md:text-sm",
                      },
                      content: () => (
                        <>
                          <p>
                            Do you wonder, what is the fair resale value for
                            your apartment? Don’t take our or anybody’s word for
                            it. Access our Society Resale Registry, where you
                            can view all resale records for your Residential
                            complex, sourced from government database &
                            registration record, updated on a fortnightly basis.
                          </p>
                        </>
                      ),
                    },
                    {
                      label: "Showings management",
                      AccordionTrigger: {
                        className:
                          "gap-8 text-left text-sm text-[#fff] md:text-base",
                      },
                      accordionContent: {
                        className: "text-xs text-[#fff] md:text-sm",
                      },
                      content: () => (
                        <>
                          <p>
                            Do you wonder, what is the fair resale value for
                            your apartment? Don’t take our or anybody’s word for
                            it. Access our Society Resale Registry, where you
                            can view all resale records for your Residential
                            complex, sourced from government database &
                            registration record, updated on a fortnightly basis.
                          </p>
                        </>
                      ),
                    },
                    {
                      label: "TDS management",
                      AccordionTrigger: {
                        className:
                          "gap-8 text-left text-sm text-[#fff] md:text-base",
                      },
                      accordionContent: {
                        className: "text-xs text-[#fff] md:text-sm",
                      },
                      content: () => (
                        <>
                          <p>
                            Do you wonder, what is the fair resale value for
                            your apartment? Don’t take our or anybody’s word for
                            it. Access our Society Resale Registry, where you
                            can view all resale records for your Residential
                            complex, sourced from government database &
                            registration record, updated on a fortnightly basis.
                          </p>
                        </>
                      ),
                    },
                    {
                      label: "Documentation and registration",
                      AccordionTrigger: {
                        className:
                          "gap-8 text-left text-sm text-[#fff] md:text-base",
                      },
                      accordionContent: {
                        className: "text-xs text-[#fff] md:text-sm",
                      },
                      content: () => (
                        <>
                          <p>
                            Do you wonder, what is the fair resale value for
                            your apartment? Don’t take our or anybody’s word for
                            it. Access our Society Resale Registry, where you
                            can view all resale records for your Residential
                            complex, sourced from government database &
                            registration record, updated on a fortnightly basis.
                          </p>
                        </>
                      ),
                    },
                  ]}
                  collapsible
                />
              </div>
            </div>
          </div>
        </div>
      </Banner>
      <Section className="py-10">
        <CarouselTestimonial />
      </Section>
      <Banner className="mb-20 h-[600px] bg-[#000000] xl:h-[500px]">
        <div className="col-start-1 row-start-1 flex h-[600px] w-auto items-center justify-center lg:h-[500px]">
          <div className="container mx-auto px-2 md:px-8">
            <div className="grid items-center px-5 lg:px-0">
              <h1 className="mb-10 text-center text-2xl font-bold text-[#fff] lg:text-6xl">
                Frequently Asked Questions
              </h1>
              {/* <SectionTitle
                title="Frequently Asked Questions"
                className="mb-10 text-center text-6xl text-[#fff]"
              /> */}
              <div className="">
                <AccordionElement
                  type="single"
                  style={"#fff"}
                  items={[
                    {
                      label: "How do I come on Rezide?",
                      AccordionTrigger: {
                        className:
                          "flex flex-1 items-center justify-between py-4 text-xs text-[#fff] lg:text-sm font-medium transition-all hover:underline [&[data-state=open]>svg]:rotate-180",
                      },
                      accordionContent: {
                        className: "pb-4 pt-0 text-xs text-[#fff] lg:text-sm",
                      },
                      content: () => (
                        <>
                          <p>
                            List property units, with a click on the tower stack
                            of the residential building. Pre-populated unit
                            level information, with in-built listing tools,
                            create photos, videos and VR tours for each listing.
                          </p>
                        </>
                      ),
                    },
                    {
                      label: "What is property listing mandate?",
                      AccordionTrigger: {
                        className:
                          "gap-8 text-left text-sm text-[#fff] md:text-base",
                      },
                      accordionContent: {
                        className: "text-xs text-[#fff] md:text-sm",
                      },
                      content: () => (
                        <>
                          <p>
                            List property units, with a click on the tower stack
                            of the residential building. Pre-populated unit
                            level information, with in-built listing tools,
                            create photos, videos and VR tours for each listing.
                          </p>
                        </>
                      ),
                    },
                    {
                      label: "What is a immersive listing mandate?",
                      AccordionTrigger: {
                        className:
                          "gap-8 text-left text-sm text-[#fff] md:text-base",
                      },
                      accordionContent: {
                        className: "text-xs text-[#fff] md:text-sm",
                      },
                      content: () => (
                        <>
                          <p>
                            List property units, with a click on the tower stack
                            of the residential building. Pre-populated unit
                            level information, with in-built listing tools,
                            create photos, videos and VR tours for each listing.
                          </p>
                        </>
                      ),
                    },
                    {
                      label:
                        "How do I share property listings with my prospects?",
                      AccordionTrigger: {
                        className:
                          "gap-8 text-left text-sm text-[#fff] md:text-base",
                      },
                      accordionContent: {
                        className: "text-xs text-[#fff] md:text-sm",
                      },
                      content: () => (
                        <>
                          <p>
                            List property units, with a click on the tower stack
                            of the residential building. Pre-populated unit
                            level information, with in-built listing tools,
                            create photos, videos and VR tours for each listing.
                          </p>
                        </>
                      ),
                    },
                    {
                      label: "What is property Tagging?",
                      AccordionTrigger: {
                        className:
                          "gap-8 text-left text-sm text-[#fff] md:text-base",
                      },
                      accordionContent: {
                        className: "text-xs text-[#fff] md:text-sm",
                      },
                      content: () => (
                        <>
                          <p>
                            List property units, with a click on the tower stack
                            of the residential building. Pre-populated unit
                            level information, with in-built listing tools,
                            create photos, videos and VR tours for each listing.
                          </p>
                        </>
                      ),
                    },
                  ]}
                  collapsible
                />
              </div>
            </div>
          </div>
        </div>
      </Banner>
    </>
  );
};

export default ListProperty;
