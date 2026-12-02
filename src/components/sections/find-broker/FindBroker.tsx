"use client";
import React from "react";
import Banner from "@/components/elements/Banner";
import { Icon } from "@/components/elements/Icon";
import Section from "@/components/elements/Section";
import SectionTitle from "@/components/elements/SectionTitle";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Image from "next/image";
import Link from "next/link";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import SectionButton from "@/components/elements/SectionButton";
import { CarouselResource } from "@/components/carousels/CarouselResource";
import { CarouselBroker } from "@/components/carousels/CarouselBroker";
import { FormSearch } from "@/components/elements/FormElements";
import { useRouter, useSearchParams } from "next/navigation";
import {
  useGetBrokesByNameQuery,
  useGetBrokesSearchFilterQuery,
} from "@/lib/slice/api/BrokerApiSlice";
import { useGetLocalitySearchQuery } from "@/lib/slice/api/projectApiSlice";
import { BrokerFormSearch } from "@/components/elements/BrokerFormElements";
import { Separator } from "@/components/ui/separator";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { FilterBadge } from "@/components/elements/SearchBar";
import { useGetListingsQuery } from "@/lib/slice/api/listingApiSlice";
import { useSubmitDeveloperContactLeadMutation } from "@/lib/slice/api/developerApiSlice";
interface FindBrokerProps {
  params?: any;
  searchParams?: any;
}
interface ParamsData {
  page?: number;
  pageSize?: number;
  locality?: string;
  project?: string;
  subRegions?: string;
  regions?: string;
  specialization?: string;
  searchQuery?: string;
}

const formSchema = z.object({
  first_name: z.string().min(2, {
    message: "First name must be at least 2 characters.",
  }),
  last_name: z.string().min(2, {
    message: "Last name must be at least 2 characters.",
  }),
  mobile: z
    .string()
    .regex(/^[0-9]{10}$/, { message: "Enter a valid 10-digit mobile number." }),
  email: z.string().email({
    message: "Enter a valid email address.",
  }),
  realtor_name: z.string().min(2, {
    message: "Realtor name must be at least 2 characters.",
  }),
});

const formSchemaSearch = z.object({
  search: z.string().min(2, {
    message: "Please enter at least 2 characters.",
  }),
});

const FindBroker = ({ searchParams }: FindBrokerProps) => {
  const [searchQueries, setSearchQueries] = React.useState<
    Record<string, any[] | null>
  >({
    locality: null,
    projects: null,
    subRegions: null,
  });
  const [broker, setBroker] = React.useState(null);
  const [isOpen, setIsOpen] = React.useState<boolean>(false);
  //router
  const { push } = useRouter();

  // Search Query
  const [inputValue, setInputValue] = React.useState("");
  const {
    data: getProjects,
    isFetching: fetchingData,
    isLoading: loadingData,
  } = useGetLocalitySearchQuery(`${inputValue}/broker`);
  const projects = getProjects !== undefined ? getProjects.result : "";

  const handleFilter = (value: any) => {
    const params = new URLSearchParams();

    const locality =
      value?.source === "locality" ? params.set("locality", value?.name) : null;
    const subRegions =
      value?.source === "Sub Region"
        ? params.set("subRegions", value?.name)
        : null;
    const projects =
      value?.source === "project" ? params.set("projects", value?.name) : null;
      
    const brokers =
      value?.source === "Broker" ? params.set("broker", value?.name) : null;

    if (params.size > 0) {
      push(`/find-broker/search?${params.toString()}`);
    } else {
      push(`/brokers/${value?.source === "Agent" ? `${encodeURIComponent(value?.firm_name)}/${value._id}` : value.name}`);
    }
  };

  const handleButtonClick = () => {
    push(`/find-broker/search`);
  };

  const handleInputBlur = React.useCallback(() => {
    setTimeout(() => {
      setIsOpen(false);
    }, 200);
  }, [setIsOpen]);

  const { data: firm, isLoading: isFirmLoading } = useGetBrokesByNameQuery({
    url: "page=1&pageSize=10&status=complete",
    filterBrokerData: {
      pageSize: 10,
      status: "complete",
      active_status:'active'
    },
  });
  const brokerFirm = !isFirmLoading ? firm?.data : [];

  const listingParams = new URLSearchParams();
  listingParams.set("firm_id", brokerFirm?._id);

  const { data: listing, isLoading: isListingsLoading } = useGetListingsQuery(
    {}
  );

  const firmListings = isListingsLoading ? null : listing?.data;

  // Sort by listing count by broker or set default to 0
  const countListingsByBroker = firmListings
    ? firmListings.reduce((acc: any, item: any) => {
        acc[item.broker_and_agent.firm_id] =
          (acc[item.broker_and_agent.firm_id] || 0) + 1;
        return acc;
      }, {})
    : {};

  // Merge broker and listing data
  const brokerWithListings = brokerFirm
    ?.map((broker: any) => {
      const listingCount = countListingsByBroker[broker._id] || 0;
      return { ...broker, listingCount };
    })
    .sort((a: any, b: any) => b.listingCount - a.listingCount)
    .slice(0, 5);

  const { data: getBrokers, isLoading } = useGetBrokesByNameQuery({
    url: "page=1&pageSize=10&status=complete",
    filterBrokerData: {
      pageSize: 10,
      status: "complete",
      active_status:'active'
    },
  });
  const brokers = getBrokers !== undefined ? getBrokers.data : "";

  const { data: listings } = useGetListingsQuery({});

  const listingsData = listings !== undefined ? listings.data : "";

  // Function to filter arrays by ID
  const countBrokersWithMatchingIds = (
    brokers: any[],
    listingsData: any[]
  ): { [key: string]: number } => {
    const counts: { [key: string]: number } = {};
    brokers &&
      brokers?.forEach((broker: any) => {
        const found =
          listingsData &&
          listingsData?.some(
            (listing: any) => broker._id === listing?.broker_and_agent?.firm_id
          );
        if (found) {
          counts[broker._id] = (counts[broker._id] || 0) + 1;
        } else {
          counts[broker._id] = 0;
        }
      });
    return counts;
  };

  const filteredArray = countBrokersWithMatchingIds(brokers, listingsData);

  // 1. Define your form.
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      first_name: "",
      last_name: "",
      mobile: "",
      email: "",
      realtor_name: "",
    },
  });
  // 1. Define your form.
  const formSearch = useForm<z.infer<typeof formSchemaSearch>>({
    resolver: zodResolver(formSchemaSearch),
    defaultValues: {
      search: "",
    },
  });

  // 2. Define a submit handler.
  const [submitDeveloperLead, { isLoading: isSubmitting }] =
    useSubmitDeveloperContactLeadMutation();
  const [submissionState, setSubmissionState] = React.useState<
    "idle" | "success" | "error"
  >("idle");
  const [submissionMessage, setSubmissionMessage] = React.useState("");
  const [showRealtorForm, setShowRealtorForm] = React.useState(true);
  function onSubmit(values: z.infer<typeof formSchema>) {
    const payload = {
      type: "listRealtors",
      fullName: `${values.first_name} ${values.last_name}`.trim(),
      email: values.email,
      mobile: values.mobile,
      realtorName: values.realtor_name,
      source: "Rezide.in find realtor page",
    };
    setSubmissionState("idle");
    setSubmissionMessage("");
    submitDeveloperLead(payload)
      .unwrap()
      .then(() => {
        setSubmissionState("success");
        setSubmissionMessage(
          "Thank you. Our team will reach out to the realtor shortly."
        );
        form.reset();
        setShowRealtorForm(false);
      })
      .catch(() => {
        setSubmissionState("error");
        setSubmissionMessage("Unable to submit your request. Please try again.");
      });
  }

  React.useEffect(() => {
    if (submissionState === "success") {
      const timeout = window.setTimeout(() => {
        setShowRealtorForm(true);
        setSubmissionState("idle");
        setSubmissionMessage("");
      }, 30000);
      return () => window.clearTimeout(timeout);
    }
  }, [submissionState]);
  function onSubmitSearch(values: z.infer<typeof formSchemaSearch>) {}
  return (
    <>
      <Banner className="h-[642px] bg-[#FAF6F1]">
        <div className="col-start-1 row-start-1 flex h-[642px] w-auto items-center justify-center lg:h-[660px]">
          <div className="grid items-center justify-between p-5 lg:flex lg:p-0">
            <div className="m-auto lg:basis-1/2">
              <h1 className="mb-10 text-2xl font-bold lg:text-4xl">
                Find and select <br /> a Realtor
              </h1>
              <p className="mb-10 text-base font-medium">
                Whether you&apos;re just starting or already have someone in
                mind, view their profile before deciding.
              </p>
              <div className="mb-10 lg:mb-0">
                <div className="flex items-center">
                  <div className="flex-1">
                    <BrokerFormSearch
                      searchParams={searchParams}
                      keywords={projects}
                      inputValue={inputValue}
                      setInputValue={setInputValue}
                      isLoading={loadingData}
                      onValueChange={(value: any) => {
                        handleFilter(value);
                      }}
                      className="w-full flex-1 rounded-lg border-r border-none border-[#EAEAEA] shadow-none outline-none focus-within:outline-none focus-visible:ring-0"
                    />
                  </div>
                  <Button
                    size={"icon"}
                    type="button"
                    onClick={handleButtonClick}
                    className="ml-2 h-11"
                  >
                    <Icon name="LuSearch" className="stroke-white" />
                  </Button>
                </div>
              </div>
            </div>
            <div className="lg:basis-5/12">
              <Image
                src={"/assets/image/find-broker-banner.png"}
                width={530}
                height={530}
                alt=""
                priority
                className="h-full w-full"
              />
            </div>
          </div>
        </div>
      </Banner>
      <Section className="pt-5 md:pt-20">
        <SectionTitle
          className="pb-5 text-2xl"
          title="Making the process easy"
        />
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          <div className="grid items-center justify-center gap-8 border border-[#EAEAEA] bg-[#F2F2F2] px-10 py-10 md:px-20 md:py-10">
            <span className=" m-auto flex h-16 w-16 items-center justify-center rounded-[50%] bg-[#242424] text-4xl font-bold text-[#fff]">
              1
            </span>
            <p className=" text-center font-semibold md:text-xl">
              Search for a realtor
            </p>
          </div>
          <div className="grid items-center justify-center gap-8 border border-[#EAEAEA] bg-[#F2F2F2] px-10 py-10 md:px-20 md:py-10">
            <span className=" m-auto flex h-16 w-16 items-center justify-center rounded-[50%] bg-[#242424] text-4xl font-bold text-[#fff]">
              2
            </span>
            <p className=" text-center font-semibold md:text-xl">
              View his profile
            </p>
          </div>
          <div className="grid items-center justify-center gap-8 border border-[#EAEAEA] bg-[#F2F2F2] px-10 py-10 md:px-20 md:py-10">
            <span className=" m-auto flex h-16 w-16 items-center justify-center rounded-[50%] bg-[#242424] text-4xl font-bold text-[#fff]">
              3
            </span>
            <p className=" text-center font-semibold md:text-xl">
              Connect with the best
            </p>
          </div>
        </div>
      </Section>
      <Section className="pt-5 md:pt-20">
        <SectionTitle className="pb-5" title="Could not find your realtor?" />
        <p className="mb-5 text-base">
          Request him to register on our platform so you can enjoy all the
          benefits of experiencing seamless renting or selling of your house
          through him.
        </p>
        <p className="mb-5 text-base">
          Do share his name and contact details and we will contact them on your
          behalf.
        </p>
        <div className="m-auto mt-10 rounded-xl border border-[#EAEAEA] p-5 shadow-sm md:w-1/3">
          <SectionTitle
            className="mb-5 text-center text-[#000000]"
            title="Enter your realtor details."
          />
          {showRealtorForm ? (
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)}>
              <div className="mb-3 grid grid-cols-1 items-center gap-3 md:grid-cols-2">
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
              </div>
              <div className="mb-3">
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
              </div>
              <div className="mb-3">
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
              </div>
              <div className="mb-3">
                <FormField
                  control={form.control}
                  name="realtor_name"
                  render={({ field }) => (
                    <FormItem>
                      <FormControl>
                        <Input
                          placeholder="Realtor / Firm Name"
                          {...field}
                          className="bg-transaprent flex h-10 w-full flex-1 rounded-md border border-input px-3 py-2 text-sm shadow-none outline-none placeholder:text-muted-foreground focus-within:outline-none focus-within:ring-1 focus-within:ring-ring"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
                <div className="flex justify-between gap-4">
                  <Button type="reset" variant={"outline"} className="w-full">
                    Reset
                  </Button>
                  <Button
                    type="submit"
                    className="w-full"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? "Submitting..." : "Submit"}
                  </Button>
                </div>
              </form>
            </Form>
          ) : null}
          {submissionState !== "idle" && (
            <div
              className={`mt-5 rounded-2xl border p-4 text-center ${
                submissionState === "success"
                  ? "border-green-200 bg-green-50 text-green-700"
                  : "border-red-200 bg-red-50 text-red-700"
              }`}
            >
              {submissionState === "success" ? (
                <>
                  <p className="text-base font-semibold">
                    Request submitted successfully
                  </p>
                  <p className="text-sm">{submissionMessage}</p>
                </>
              ) : (
                <p className="text-sm font-medium">{submissionMessage}</p>
              )}
            </div>
          )}
          <p className="mt-4 text-center text-xs text-gray-500">
            By submitting this form you agree that Rezide and its partner
            realtors may contact you, including via calls or texts using
            automated technology. You also acknowledge our Terms of Service and
            Privacy Policy.
          </p>
        </div>
      </Section>
      {/* <Section
        className="pt-5 md:pt-10"
        content={() => (
          <div className="flex items-center justify-between">
            <div>
              <SectionTitle title="Resources" />
            </div>
          </div>
        )}
        footer={() => (
          <SectionButton
            title="View All Resources"
            link="#"
            className="mt-5 flex md:hidden"
          />
        )}
      >
        <CarouselResource />
      </Section> */}
      <Section
        className="py-5 md:py-10"
        content={() => (
          <div className="flex items-center justify-between">
            <div>
              <SectionTitle title="Top Realtors" className="" />
            </div>
          </div>
        )}
        footer={() => (
          <SectionButton
            title="View All Top Realtors"
            link="/find-broker/brokers"
            className="mt-5 flex md:hidden"
          />
        )}
      >
        <CarouselBroker brokers={brokerWithListings} />
      </Section>
    </>
  );
};

export default FindBroker;
