"use client";
import React, { useState, useEffect } from "react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { Icon } from "../elements/Icon";
import { UnitPlan } from "../elements/ConfigurationCard";
import { Button } from "../ui/button";
import { photoBaseURL } from "@/utils/urls";
import { toFixedFormat } from "@/utils/helpers";
import { toast } from "sonner";
import { useDialog } from "../providers/DialogProvider";
import { useGetUnitPlansQuery } from "@/lib/slice/api/projectApiSlice";
import { Skeleton } from "../ui/skeleton";
import { Document, Page, Image as PDFImage, pdf, Text as PDFText } from "@react-pdf/renderer";

interface CarouselConfigurationProps {
  projectId: string;
  bhk: string;
  api?: CarouselApi;
  current: number;
  setCurrent: React.Dispatch<React.SetStateAction<number>>;
  currentCombinedPlanIndex: number;
  setCurrentCombinedPlanIndex: React.Dispatch<React.SetStateAction<number>>;
  setApi?: React.Dispatch<React.SetStateAction<CarouselApi | undefined>>;
  setUnitPlanCount?: React.Dispatch<
    React.SetStateAction<{ current: number; total: number }>
  >;
}
// interface CarouselConfigurationProps {
//     unitPlan?: any;
// }

const CarouselConfiguration = ({
  projectId,
  bhk,
  setUnitPlanCount,
  current,
  setCurrent,
  currentCombinedPlanIndex,
  setCurrentCombinedPlanIndex,
  api,
  setApi
}: CarouselConfigurationProps) => {
  const [count, setCount] = useState<number>(0);
  const [downloading, setDownloading] = useState<boolean>(false);
  
  const showDialog = useDialog();

  // useEffect(() => {
  //   if (!api) {
  //     return;
  //   }

  //   setCount(api.scrollSnapList().length);
  //   setCurrent(api.selectedScrollSnap() + 1);

  //   api.on("select", () => {
  //     setCurrent(api.selectedScrollSnap() + 1);
  //     setCurrentCombinedPlanIndex(0);
  //   });
  // }, [api]);

  const { data: unitPlans, isLoading: isUnitPlansLoading } =
    useGetUnitPlansQuery({ projectId, bhk });

  useEffect(
    () =>
      setUnitPlanCount?.({
        current: current,
        total: unitPlans?.unit_plan_count,
      }),
    [current, unitPlans]
  );

  const unitPlan = {
    data:
      !isUnitPlansLoading && unitPlans?.result?.length > 0
        ? unitPlans.result?.map((unitPlan: any) => {
          if (unitPlan.combined) {
            const combinedKey = Array.isArray(unitPlan.combined_config)
              ? unitPlan.combined_config.map((config: any) => config?._id ?? config?.id ?? config?.label).join("-")
              : undefined;
            return {
              id: unitPlan._id ?? unitPlan.id ?? combinedKey,
              combined: unitPlan.combined,
              rera_area: unitPlan.rera_area,
              carpet_area: unitPlan.carpet_area,
              built_up_area: unitPlan.built_up_area,
              total_sellable_area: unitPlan.total_sellable_area,
              // label: unitPlan.combined_config?.reduce(
              //   (acc: any, config: any) => {
              //     return (
              //       acc +
              //       `${config.label.toLowerCase().includes("level 0") ? "" : `${config.label} -`} ${config.config_name_data.bhk}` +
              //       " +"
              //     );
              //   },
              //   ""
              // ),
              labels: unitPlan.combined_config?.map((config: any) => {
                return {
                  label:
                    config?.label?.toLowerCase() === "level 0"
                      ? ""
                      : `${config?.label} -`,
                  bhk: config?.config_name_data?.bhk,
                  area: config?.config_name_data?.rera_area || config?.config_name_data?.carpet_area || config?.config_name_data?.built_up_area || config?.config_name_data?.total_sellable_area,
                };
              }),
              partitions: unitPlan.combined_config?.map(
                (config: any) => config?.config_name_data?.partitions
              ),
              url: unitPlan.combined_config?.map(
                (config: any) => config?.config_name_data?.unit_plan
              ),
            };
          } else {
            return {
              id: unitPlan._id ?? unitPlan.id ?? unitPlan.label ?? unitPlan.unit_plan,
              combined: unitPlan.combined,
              label: unitPlan.label,
              partitions: unitPlan.partitions ?? [],
              url: unitPlan.unit_plan,
              rera_area: unitPlan.rera_area,
              carpet_area: unitPlan.carpet_area,
              built_up_area: unitPlan.built_up_area,
              total_sellable_area: unitPlan.total_sellable_area,
            };
          }
        })
        : [],
  };

  const CombinedUnitPlanPDF = ({ unitPlan }: { unitPlan: UnitPlan }) => (
    <Document>
      {
        unitPlan.labels && unitPlan?.labels?.length > 0 && unitPlan.labels.map((label: any, index: number) => {
          return (
            <Page size="A4" key={index}>
              <PDFImage src={`https://api.rezide.in/v1/admin/file/upload/${unitPlan.url[index]}`} style={{ width: "100%", height: "80%", objectFit: "contain" }} />
              <PDFText style={{ textAlign: "center" }}>{label.label} {label.bhk} ({label.area} sqft.)</PDFText>
            </Page>
          )
        })
      }
    </Document>
  );

  // Image Download
  const handleImageDownload = async (unitPlan: UnitPlan) => {
    if (unitPlan && unitPlan.url) {
      setDownloading(true);
      let filename = `${unitPlan?.label??'Unit Plan'}`;
      const url = `${photoBaseURL}${unitPlan.combined ? unitPlan.url[currentCombinedPlanIndex] : unitPlan.url}`;

      if (unitPlan.combined) {
        filename = `Combined`;
        setDownloading(false);
        const blob = await pdf(<CombinedUnitPlanPDF unitPlan={unitPlan} />).toBlob();
        const url = window.URL.createObjectURL(
          new Blob([blob], { type: "application/pdf" })
        );
        const link = document.createElement("a");
        link.href = url;
        link.setAttribute("download", filename);
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        setDownloading(false);
        return;
      }

      await fetch(url, {
        method: "GET",
        headers: {
          "Content-Type": "image/jpg",
        },
      })
        .then((response) => response.blob())
        .then((blob) => {
          const url = window.URL.createObjectURL(
            new Blob([blob], { type: "image/jpg" })
          );
          const link = document.createElement("a");
          link.href = url;
          link.setAttribute("download", filename);
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
          setDownloading(false);
        });
    } else {
      toast.info("No image available");
    }
  };

  const handleChangeCombinedPlanIndex = (index: number) => setCurrentCombinedPlanIndex(index);

  const handleViewImage = async (unitPlan: UnitPlan) => {
    await showDialog({
      title: unitPlan.label as string,
      content: (
        <div className="flex flex-col items-center justify-center gap-2">
          <div className="relative h-[500px] w-full">
            <Image
              src={`${photoBaseURL}${unitPlan.combined ? unitPlan.url[currentCombinedPlanIndex] : unitPlan.url}`}
              alt={unitPlan.label as string}
              className="w-full object-contain"
              fill
            />
          </div>
          <Button
            variant={"default"}
            className="w-[100px]"
            size="icon"
            onClick={() => handleImageDownload(unitPlan)}
          >
            Download
          </Button>
        </div>
      ),
      dialogStyles: "max-w-[700px] lg:rounded-3xl md:rounded-2xl",
    });
  };

  if (isUnitPlansLoading) {
    return <Skeleton className="w-full h-96 rounded-2xl p-4">
      <div className="flex items-center justify-between">
        <Skeleton className="w-40 h-8" />
        <Skeleton className="w-40 h-8 rounded-full" />
        <div className="flex items-center gap-2">
          <Skeleton className="w-8 h-8 rounded-full" />
          <Skeleton className="w-8 h-8 rounded-full" />
        </div>
      </div>
    </Skeleton>
  }

  return (
    <>
      <Carousel
        opts={{ align: "center" }}
        className="my-4 w-full "
        setApi={setApi}
      >
        <CarouselContent className="">
          {unitPlan.data.map((plan: UnitPlan, index: number) => (
            <CarouselItem key={plan.id ?? `${index}-${plan.label ?? "plan"}`} className="max-h-fit overflow-hidden">
              <div className="relative w-full  rounded-xl border border-transparent md:border-2 md:border-gray-200">
                <div className="flex flex-row items-center justify-between p-4">
                  <div
                    className={cn(
                      "flex items-center",
                      plan.combined && "gap-3"
                    )}
                  >
                    {/* {plan.combined && (
                      <div className="rounded-lg bg-gray-200 p-2">
                        <p className="text-base font-semibold">
                          {plan?.labels &&
                            plan.labels?.length > 0 &&
                            plan.labels?.map((label: any, idx: number) => {
                              return `${label.bhk} ${(plan.labels?.length ?? 0) - 1 === idx ? "" : "+"} `;
                            })}
                        </p>
                      </div>
                    )} */}
                    <div className="rounded-lg bg-gray-200 p-2">
                      <p className="text-base font-semibold">
                        {plan.rera_area ||
                          plan.carpet_area ||
                          plan.built_up_area ||
                          plan.total_sellable_area}{" "}
                        sqft.
                      </p>
                    </div>
                  </div>
                 
                  <div className="flex flex-row gap-4">
                    <Button
                      variant={"outline"}
                      className="rounded-full bg-gray-100 p-2 hover:bg-gray-200"
                      size="icon"
                      onClick={() => handleViewImage(plan)}
                    >
                      <Icon name="LuExternalLink" className="h-12 w-12 text-black" />
                    </Button>
                    <Button
                      variant={"outline"}
                      className="rounded-full bg-gray-100 p-2 hover:bg-gray-200"
                      size="icon"
                      onClick={() => handleImageDownload(plan)}
                      disabled={downloading}
                    >
                      <Icon
                        name="LuDownload"
                        className={cn(
                          "h-12 w-12 text-black",
                          downloading && "text-gray-300"
                        )}
                      />
                    </Button>
                  </div>
                </div>
                <div className="absolute right-4 top-4 z-10 flex gap-4"></div>
                <div className="relative h-[300px] w-full overflow-hidden">
                  <Image
                    src={`${photoBaseURL}${plan.combined ? plan.url[currentCombinedPlanIndex] : plan.url}`}
                    className="object-contain p-2"
                    alt="unit plan"
                    priority
                    fill
                  />
                </div>
                <div className="flex flex-row items-center mb-10 pb-2 lg:pb-0 max-w-[600px] no-scrollbar sm:pl-0 overflow-x-auto justify-start lg:justify-center gap-3">
                    {
                      plan.combined && plan?.labels && plan.labels?.length > 0 && plan.labels.map((label: any, idx: number) => {
                        return (
                          <Button className={cn("rounded-full bg-gray-100 py-2 px-4 hover:bg-gray-200 text-black", idx === currentCombinedPlanIndex && "bg-black hover:bg-black/80 text-white")} onClick={() => handleChangeCombinedPlanIndex(idx)} key={`${plan.id ?? index}-${label.label ?? "label"}-${idx}`}><span className="hidden lg:block">{label.label}</span> {label.bhk} ({label.area} sqft.)</Button>
                        )
                      })
                    }
                  </div>
                  {
                    plan.combined && plan.partitions?.length > 0 && plan.partitions[currentCombinedPlanIndex]?.length > 0 &&(
                      <>
                      
                      </>
                    )
                  }
                <div className="grid grid-cols-2 gap-2 p-0 md:grid-cols-4 md:p-4 lg:grid-cols-6 ">
                  {
                    plan.combined && plan.partitions?.length > 0 && plan.partitions[currentCombinedPlanIndex]?.length > 0 && plan.partitions[currentCombinedPlanIndex].map((partition: any, partition_index: number) => (
                      <div
                        className="rounded-xl border border-gray-300 px-4 py-2 md:w-auto"
                        key={partition_index}
                      >
                        <p className="text-xs font-semibold text-black md:text-sm">
                          {partition.name}
                        </p>
                        <p className="text-xs text-gray-400">
                          {partition.length}&quot; x{" "}
                          {partition.breadth}
                          &quot;
                        </p>
                        <p className="text-xs text-gray-400">
                          {toFixedFormat(partition.TotalArea ?? partition.total_area)} sq.ft.
                          Area
                        </p>
                      </div>
                    ))
                  }
                  {
                    !plan.combined && plan.partitions?.length > 0 && plan.partitions?.map((partition: any, index: number) => {
                      return (
                        <div
                          className="rounded-xl border border-gray-300 px-4 py-2 md:w-auto"
                          key={index}
                        >
                          <p className="text-xs font-semibold text-black md:text-sm">
                            {partition.name}
                          </p>
                          <p className="text-xs text-gray-400">
                            {partition.length}&quot; x {partition.breadth}
                            &quot;
                          </p>
                          <p className="text-xs text-gray-400">
                            {toFixedFormat(partition.TotalArea ?? partition.total_area)} sq.ft. Area
                          </p>
                        </div>
                      )
                    })
                  }

                </div>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        {unitPlan.data.length > 1 && (
          <>
            <CarouselPrevious className="top-1/4 hidden md:top-1/2 md:flex" />
            <CarouselNext className="hidden md:top-1/2 md:flex" />
          </>
        )}
        {/* {unitPlan.data.length > 1 && (
          <div className="my-2 flex w-full items-center justify-center">
            <div className="inline-block rounded-full bg-black px-4 py-1">
              <p className="text-xs text-white">
                {current} / {count}
              </p>
            </div>
          </div>
        )} */}
      </Carousel>
    </>
  );
};

export default CarouselConfiguration;
