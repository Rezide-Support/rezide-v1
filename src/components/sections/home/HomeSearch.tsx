import { TabElement } from "@/components/elements/TabElement";
import React from "react";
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
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useGetLocalitySearchQuery } from "@/lib/slice/api/projectApiSlice";
import { useAppDispatch, useAppSelector } from "@/lib/hooks";
import { useRouter } from "next/navigation";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import SearchFilter from "./SearchFilter";

const FilterSchema = z.object({
  search: z.string(),
  city: z.string(),
});

type FilterValues = z.infer<typeof FilterSchema>;

const defaultValues = {
  search: "",
  city: "mumbai",
};

const HomeSearch = () => {
  const [isLoading, setIsLoading] = React.useState(false);
  const [isOpen, setIsOpen] = React.useState(false);
  const [keyword, setKeyword] = React.useState("");
  const dropdownRef = React.useRef<HTMLDivElement>(null);
  const filterData = useAppSelector((state) => state.filterData);
  const { replace } = useRouter();

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setKeyword(event.target.value);
    setIsOpen(true);
  };

  const { data: getProjects } = useGetLocalitySearchQuery(keyword);

  const projects = getProjects !== undefined ? getProjects.result : "";

  const handleItemClick = (value: string) => {
    setKeyword(value);
    setIsOpen(false);
  };

  const handleDropdownClick = () => {
    setIsOpen((prev) => !prev);
  };

  const handleDocumentClick = (event: MouseEvent) => {
    if (
      dropdownRef.current &&
      !dropdownRef.current.contains(event.target as Node)
    ) {
      setIsOpen(false);
    }
  };

  React.useEffect(() => {
    document.addEventListener("click", handleDocumentClick);
    return () => {
      document.removeEventListener("click", handleDocumentClick);
    };
  }, []);

  const form = useForm<FilterValues>({
    resolver: zodResolver(FilterSchema),
    defaultValues,
    mode: "onChange",
  });

  const onSubmit = (data: FilterValues) => {};
  return (
    <>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <div className="rounded-lg bg-transparent">
            <div className="flex">
              <Tabs
                defaultValue="tab-sale"
                className="mx-auto h-auto w-full rounded-none bg-transparent p-0 lg:w-auto"
              >
                <TabsList className="flex h-12 gap-2 bg-transparent p-0">
                  <TabsTrigger
                    value="tab-sale"
                    className="-mb-2 h-[42px] w-[100px] rounded-none rounded-t-lg border-b-2 border-white bg-black font-semibold text-primary text-white shadow-none data-[state=active]:border-white data-[state=active]:bg-white data-[state=active]:text-black data-[state=active]:shadow-none lg:w-[132px] lg:text-sm"
                  >
                    Sale
                  </TabsTrigger>
                  <TabsTrigger
                    value="tab-rental"
                    className="-mb-2 h-[42px] w-[100px] rounded-none rounded-t-lg border-b-2 border-white bg-black font-semibold text-primary text-white shadow-none data-[state=active]:border-white data-[state=active]:bg-white data-[state=active]:text-black data-[state=active]:shadow-none lg:w-[132px] lg:text-sm"
                  >
                    Rental
                    
                  </TabsTrigger>
                  <TabsTrigger
                    value="tab-project"
                    className="-mb-2 h-[42px] w-[100px] rounded-none rounded-t-lg border-b-2 border-white bg-black font-semibold text-primary text-white shadow-none data-[state=active]:border-white data-[state=active]:bg-white data-[state=active]:text-black data-[state=active]:shadow-none lg:w-[132px] lg:text-sm"
                  >
                    Project
                  </TabsTrigger>
                </TabsList>
                <TabsContent value="tab-rental" className="mt-0">
                  <div className="rounded-lg bg-white p-4 lg:p-4">
                    <React.Suspense>
                      <SearchFilter active="rent" />
                    </React.Suspense>
                  </div>
                </TabsContent>
                <TabsContent value="tab-sale" className="mt-0">
                  <div className="rounded-lg bg-white p-4 lg:p-4">
                    <React.Suspense>
                      <SearchFilter active="sale" />
                    </React.Suspense>
                  </div>
                </TabsContent>
                <TabsContent value="tab-project" className="mt-0">
                  <div className="rounded-lg bg-white p-4 lg:p-4">
                    <React.Suspense>
                      <SearchFilter active="project" />
                    </React.Suspense>
                  </div>
                </TabsContent>
              </Tabs>
            </div>
          </div>
        </form>
      </Form>
    </>
  );
};

export default HomeSearch;