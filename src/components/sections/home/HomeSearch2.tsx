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
import SearchFilterv2 from "./SearchFilterv2";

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
  const [keyword, setKeyword] = React.useState("sale");
  const dropdownRef = React.useRef<HTMLDivElement>(null);
  const filterData = useAppSelector((state) => state.filterData);
  const { replace } = useRouter();

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setKeyword(event.target.value);
    setIsOpen(true);
  };

  // const { data: getProjects } = useGetLocalitySearchQuery(keyword);

  // const projects = getProjects !== undefined ? getProjects.result : "";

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
            <div className="flex mt-0 lg:mt-10">
              <Tabs
                defaultValue="tab-sale"
                className="mx-auto h-auto w-full flex flex-col items-center justify-center bg-transparent p-5  lg:w-auto"
              >
                <TabsList className="flex lg:w-[40rem] rounded-full justify-evenly lg:h-12 gap-2 bg-white p-1">
                  <TabsTrigger
                    value="tab-sale"
                    className="data-[state=active]:bg-black data-[state=active]:text-white py-1.5 lg:py-2.5 text-[11px] lg:text-[14px] flex gap-1 w-full rounded-full"
                  >
                    Buy <span className="hidden lg:block">{" "}Property</span>
                  </TabsTrigger>
                  <TabsTrigger
                    value="tab-rental"
                    className="data-[state=active]:bg-black data-[state=active]:text-white py-1.5 lg:py-2.5 text-[11px] lg:text-[14px] flex gap-1 w-full rounded-full"
                  >
                    Rent <span className="hidden lg:block">{" "}Property</span>
                    
                  </TabsTrigger>
                  <TabsTrigger
                    value="tab-project"
                    className="data-[state=active]:bg-black data-[state=active]:text-white py-1.5 lg:py-2.5 text-[11px] lg:text-[14px] flex w-full rounded-full"
                  >
                   <span className="hidden lg:block pr-1">View{' '}</span> Projects
                  </TabsTrigger>
                  <TabsTrigger
                    value="tab-broker"
                      className="data-[state=active]:bg-black data-[state=active]:text-white py-1.5 lg:py-2.5 text-[11px] lg:text-[14px] flex w-full rounded-full"
                  >
                    <span className="hidden lg:block pr-1">Search{" "}</span> Realtors
                  </TabsTrigger>
                </TabsList>
                <TabsContent value="tab-rental" className="relative top-0">
                  <div className="rounded-full bg-white p-0.5 lg:p-1">
                    <React.Suspense>
                      <SearchFilterv2 active="rent" />
                    </React.Suspense>
                  </div>
                </TabsContent>
                <TabsContent value="tab-sale" className="relative top-0">
                  <div className="rounded-full bg-white p-0.5 lg:p-1">
                    <React.Suspense>
                      <SearchFilterv2 active="sale" />
                    </React.Suspense>
                  </div>
                </TabsContent>
                <TabsContent value="tab-project" className="relative top-0">
                  <div className="rounded-full bg-white p-0.5 lg:p-1">
                    <React.Suspense>
                      <SearchFilterv2 active="project" />
                    </React.Suspense>
                  </div>
                </TabsContent>
                <TabsContent value="tab-broker" className="relative top-0">
                  <div className="rounded-full bg-white p-0.5 lg:p-1">
                    <React.Suspense>
                      <SearchFilterv2 active="broker" />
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
