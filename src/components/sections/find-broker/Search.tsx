"use client";
import React from "react";
import Banner from "@/components/elements/Banner";
import Breadcrumb from "@/components/elements/Breadcrumb";
import BrokerCard from "@/components/elements/BrokerCard";
import { Icon } from "@/components/elements/Icon";
import Pagination from "@/components/elements/Pagination";
import SearchResult from "@/components/elements/SearchResult";
import Section from "@/components/elements/Section";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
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
import { BrokerFormSearch } from "@/components/elements/BrokerFormElements";
import { useRouter, useSearchParams } from "next/navigation";
import { useGetLocalitySearchQuery } from "@/lib/slice/api/projectApiSlice";
import { ScrollArea } from "@/components/ui/scroll-area";
import { FilterBadge } from "@/components/elements/SearchBar";
import { useGetBrokesByNameQuery } from "@/lib/slice/api/BrokerApiSlice";
import { useGetListingsQuery } from "@/lib/slice/api/listingApiSlice";
import { ResultFormSearch } from "@/components/elements/SearchFormElements";

const formSchema = z.object({
  search: z.string().min(2, {
    message: "Please enter at least 2 characters.",
  }),
});

interface ParamsData {
  page?: number;
  pageSize?: number;
  subRegions?: string;
  projects?: string;
  locality?: string;
}

const Search = () => {
  const { push } = useRouter();
  const searchParams = useSearchParams();

  // Search Query
  const [inputValue, setInputValue] = React.useState("");
  const {
    data: getProjects,
    isFetching: fetchingData,
    isLoading: loadingData,
  } = useGetLocalitySearchQuery(`${inputValue}broker`);
  const searchQueries = getProjects !== undefined ? getProjects.result : "";

  const params = new URLSearchParams(searchParams?.toString());
  let filters: Record<string, any[]> = {};

  Array.from(params.entries()).forEach(([key, value]) => {
    filters[key] = value.split(",");
  });

  const { locality, subRegions, projects, broker, agent } = filters;

  const page = Number(filters.page ? filters.page : 1); //default 1
  const pageSize = Number(filters.pageSize ? filters.pageSize : 12); //default 12

  const handleFilter = (key: string, value: any | number[]) => {
    // const newParams = new URLSearchParams();
    if (Array.isArray(value) && !value.length) {
      params.delete(key);
    } else {
      if (Array.isArray(value) && value.length > 0) {
        params.set(key, value.join(","));
      } else {
        if(value?.source==='Agent'){
          console.log('redirecting',value)
          push(`/brokers/${value?.source === "Agent" ? `${encodeURIComponent(value?.firm_name)}/${value._id}` : value.name}`);
        }
        params.set(key, value.toString());
      }
    }
    push(`?${params.toString()}`);
  };

  const handleRemoveFilter = (id: string, key: string) => {
    // const params = new URLSearchParams();
    const newFilters = filters[key]?.filter((item: any) => item !== id);

    if (newFilters) {
      if (newFilters.length === 0) {
        params.delete(key);
      } else {
        params.set(key, newFilters.join(","));
      }
      push(`?${params.toString()}`);
    }
  };

  const filterBrokerData = {
    projects: projects,
    subRegions: subRegions,
    locality: locality,
    searchParams: broker||agent,
    status: "complete",
    active_status:'active',
    sortBy: [1],
  };

  const args = new URLSearchParams();
  args.set("page", `${page}`);
  args.set("pageSize", `${pageSize}`);
  const url = `${args.toString()}`;
  console.log(filterBrokerData);
  const { data: getBrokers, isLoading } = useGetBrokesByNameQuery({
    url,
    filterBrokerData,
  });
  console.log(getBrokers);
  const brokers = getBrokers !== undefined ? getBrokers.data : "";
  const total = getBrokers !== undefined ? getBrokers.broker_count : "";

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

  const filterData = {
    total: total,
    pageNo: page,
    pageSize: pageSize,
    searchParams: searchParams,
  };

  // 1. Define your form.
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      search: "",
    },
  });

  const items = [{ text: "Find-realtor", href: "/find-broker" }];

  function onSubmit(values: z.infer<typeof formSchema>) {}

  return (
    <>
      <Banner className="h-[205px] bg-[#FAF6F1] xl:h-[205px]">
        <div className="col-start-1 row-start-1 flex h-[205px] w-auto items-center lg:h-[205px]">
          <div className="container mx-auto px-2 md:px-8">
            <div className="grid gap-2">
              <Breadcrumb items={items} />
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)}>
                  <div className="flex gap-2 items-center">
                    <div className="flex-1">
                      <BrokerFormSearch
                        searchParams={searchParams}
                        keywords={searchQueries}
                        inputValue={inputValue}
                        setInputValue={setInputValue}
                        isLoading={loadingData}
                        onValueChange={(value: any) => {
                          const key =
                            value?.source === "locality"
                              ? "locality"
                              : value?.source === "Sub Region"
                                ? "subRegions"
                                : value?.source === "project"
                                  ? "projects"
                                  : value?.source === "Broker"
                                    ? "broker"
                                    : "";
                          const val = value?.source === "Broker" ? [value?.name] : [value?.name];
                          if(value?.source==='Agent'){
                            push(`/brokers/${value?.source === "Agent" ? `${encodeURIComponent(value?.firm_name)}/${value._id}` : value.name}`);
                          }else{
                            handleFilter(key, val);
                          }

                          // handleFilter(value?.name, value?.source);
                        }}
                        className="border-r border-none rounded-lg border-[#EAEAEA] shadow-none outline-none focus-within:outline-none focus-visible:ring-0"
                      />
                      {/* <ResultFormSearch
                        searchParams={searchParams}
                        keywords={searchQueries}
                        inputValue={inputValue}
                        setInputValue={setInputValue}
                        isLoading={loadingData}
                        onValueChange={(value: any) => {
                          const key =
                            value?.source === "locality"
                              ? "locality"
                              : value?.source === "Sub Region"
                                ? "subRegions"
                                : value?.source === "project"
                                  ? "projects"
                                  : "";
                          const val = [value?.name];
                          handleFilter(key, val);
                        }}
                        className="border-r border-none border-[#EAEAEA] shadow-none outline-none focus-within:outline-none focus-visible:ring-0"
                      /> */}
                      {/* <FormField
                        control={form.control}
                        name="search"
                        render={({ field }) => (
                          <FormItem>
                            <FormControl>
                              <Input
                                placeholder="Search brokers by region, sub-region or locality"
                                {...field}
                                className="bg-transaprent flex h-10 w-full flex-1 rounded-md border border-input px-3 py-2 text-sm shadow-none outline-none placeholder:text-muted-foreground focus-within:outline-none focus-within:ring-1 focus-within:ring-ring"
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      /> */}
                    </div>
                    <Button size={"icon"} type="submit" className="h-12">
                      <Icon name="LuSearch" className="stroke-white" />
                    </Button>
                  </div>
                </form>
              </Form>
              <ScrollArea className="w-full whitespace-nowrap">
                {locality &&
                  locality?.length > 0 &&
                  locality?.map((item: string, index: number) => (
                    <FilterBadge
                      key={index}
                      name={item}
                      _id={item}
                      handleRemoveFilter={() =>
                        handleRemoveFilter(item, "locality")
                      }
                      filterKey={"locality"}
                    />
                  ))}
                {subRegions &&
                  subRegions?.length > 0 &&
                  subRegions?.map((item: string, index: number) => (
                    <FilterBadge
                      key={index}
                      name={item}
                      _id={item}
                      handleRemoveFilter={() =>
                        handleRemoveFilter(item, "subRegions")
                      }
                      filterKey={"subRegions"}
                    />
                  ))}
                {projects &&
                  projects?.length > 0 &&
                  projects?.map((item: string, index: number) => (
                    <FilterBadge
                      key={index}
                      name={item}
                      _id={item}
                      handleRemoveFilter={() =>
                        handleRemoveFilter(item, "projects")
                      }
                      filterKey={"projects"}
                    />
                  ))}
                {broker &&
                  broker?.length > 0 &&
                  broker?.map((item: string, index: number) => (
                    <FilterBadge
                      key={index}
                      name={item}
                      _id={item}
                      handleRemoveFilter={() =>
                        handleRemoveFilter(item, "broker")
                      }
                      filterKey={"broker"}
                    />
                  ))}
              </ScrollArea>
            </div>
          </div>
        </div>
      </Banner>
      <Section className="pt-4">
        <SearchResult data={filterData} />
      </Section>
      <Section className="py-4">
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-4">
          {brokers &&
            brokers?.map((item: any, index: number) => {
              return (
                <BrokerCard
                  key={index}
                  data={item}
                  filteredArray={filteredArray}
                />
              );
            })}
        </div>
      </Section>
      <Section className="py-4">
        <Pagination data={filterData} />
      </Section>
    </>
  );
};

export default Search;
