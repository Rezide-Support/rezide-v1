import React, { useEffect, useState } from "react";
import { Address } from "./DeveloperCard";
import { TabElement } from "./TabElement";
import {
  currencyFormat,
  currencyFormatWithCommas,
} from "@/utils/currencyFormat";
import CarouselConfiguration from "../carousels/CarouselConfiguration";
import { useGetProjectFloorPlanQuery } from "@/lib/slice/api/projectApiSlice";
import CarouselFloorPlan, {
  CarouselFloorPlanProps,
} from "../carousels/CarouselFloorPlan";
import {
  CarouselItem,
  Carousel,
  CarouselNext,
  CarouselPrevious,
  CarouselApi,
} from "../ui/carousel";
import { Button } from "../ui/button";
import { ArrowLeft, ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";

export interface ConfigurationCardProps {
  isFloorPlan?: boolean;
  className?: string;
  data: any;
}

export interface UnitPlan {
  id: string;
  url: string;
  label?: string;
  labels?: { label: string; bhk: string }[];
  combined: boolean;
  partitions: Array<any>;
  built_up_area: number;
  carpet_area: number;
  rera_area: number;
  total_sellable_area: number;
}

export interface ConfigUnitPlan {
  label: string;
  min_area: number;
  max_area: number;
  min_sale: number;
  max_sale: number;
  min_rent: number;
  max_rent: number;
}

export interface Tower {
  tower_name: string;
  floorplans: string[];
}

const ConfigurationCard = ({
  data,
  className,
  isFloorPlan,
}: ConfigurationCardProps) => {
  console.log("data", data);

  const [api, setApi] = useState<CarouselApi>();
  const [canPrev, setCanPrev] = React.useState(false);
  const [canNext, setCanNext] = React.useState(false);
  const [count, setCount] = React.useState(0);
  const [current, setCurrent] = useState<number>(0);
  // const []
  const [currentCombinedPlanIndex, setCurrentCombinedPlanIndex] =
    useState<number>(0);
  const [currentUnitPlanIndex, setCurrentUnitPlanIndex] = useState<number>(0);
  const [unitPlanCount, setUnitPlanCount] = useState<{
    current: number;
    total: number;
  }>({ current: 0, total: 0 });
  const tabTriggerStyle =
    "w-auto bg-gray-200 text-[#6D6D6D] border-y border-[#EAEAEA] inline-flex items-center justify-center py-2 px-4 text-sm font-semibold ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 data-[state=active]:bg-black data-[state=active]:text-white data-[state=active]:shadow-none md:text-base rounded-lg me-2";

  const { data: towersData, isLoading } = useGetProjectFloorPlanQuery(
    data?._id
  );

  // console.log('towersData',data?.price_range)

  const updatedUnitPlans: ConfigUnitPlan[] = [];
  const priceRanges = data?.price_range || [];
  priceRanges &&
    data &&
    priceRanges?.map((config: any) => {
      updatedUnitPlans.push({
        label: config?.name,
        min_area: config?.minArea_search,
        max_area: config?.maxArea_search,
        min_rent: config?.rentalMin_search,
        max_rent: config?.rentalMax_search,
        min_sale: config?.saleMin_search,
        max_sale: config?.saleMax_search,
      });
      //   if (config.unit_plan) {
      //     const labelIndex = updatedUnitPlans.findIndex(
      //       (unitPlan: ConfigUnitPlan) => unitPlan.label === config.bhk
      //     );
      //     if (labelIndex !== -1) {
      //       updatedUnitPlans[labelIndex].data.push({
      //         id: config._id,
      //         url: config.unit_plan,
      //         label: config.bhk,
      //         partitions: config.partitions,
      //         built_up_area: config.built_up_area,
      //         carpet_area: config.carpet_area,
      //         rera_area: config.rera_area,
      //         total_sellable_area: config.total_sellable_area,
      //       });
      //     } else {
      //       updatedUnitPlans.push({
      //         label: config.bhk,
      //         data: [
      //           {
      //             id: config._id,
      //             url: config.unit_plan,
      //             label: config.bhk,
      //             partitions: config.partitions,
      //             built_up_area: config.built_up_area,
      //             carpet_area: config.carpet_area,
      //             rera_area: config.rera_area,
      //             total_sellable_area: config.total_sellable_area,
      //           },
      //         ],
      //         saleMin: priceRanges
      //           ? priceRanges.find(
      //               (priceRange: PriceRange) => priceRange.name == config.bhk
      //             )?.saleMin_search
      //           : "",
      //         saleMax: priceRanges
      //           ? priceRanges.find(
      //               (priceRange: PriceRange) => priceRange.name == config.bhk
      //             )?.saleMax_search
      //           : "",
      //         rentalMin: priceRanges
      //           ? priceRanges.find(
      //               (priceRange: PriceRange) => priceRange.name == config.bhk
      //             )?.rentalMin_search
      //           : "",
      //         rentalMax: priceRanges
      //           ? priceRanges.find(
      //               (priceRange: PriceRange) => priceRange.name == config.bhk
      //             )?.rentalMax_search
      //           : "",
      //       });
      //     }
      //   }
    });

  // const rentalMax = priceRanges ? priceRanges.map((priceRange: PriceRange) => priceRange.rentalMax_search).reduce((acc: number, curr: number) => acc + curr, 0) : "";
  // const rentalMin = priceRanges ? priceRanges.map((priceRange: PriceRange) => priceRange.rentalMin_search).reduce((acc: number, curr: number) => acc + curr, 0) : "";
  // const saleMax = priceRanges ? priceRanges.map((priceRange: PriceRange) => priceRange.saleMax_search).reduce((acc: number, curr: number) => acc + curr, 0) : "";
  // const saleMin = priceRanges ? priceRanges.map((priceRange: PriceRange) => priceRange.saleMin_search).reduce((acc: number, curr: number) => acc + curr, 0) : "";

  // console.log(updatedUnitPlans);
  // console.log(priceRanges);
  const onSelect = React.useCallback(() => {
    if (!api) return;
    // setSelectedIndex(api.selectedScrollSnap());
    setCount(api.scrollSnapList().length);
    setCanPrev(api.canScrollPrev());
    setCanNext(api.canScrollNext());
  }, [api]);

  const tabsCard = () => {
    const tabs: Array<{
      id: string;
      label: string;
      tabTrigger: any;
      content: any;
      onClick?: () => void;
    }> = [];

    if (isFloorPlan) {
      towersData &&
        towersData?.forEach((tower: Tower, index: number) => {
          const towerLabel =
            tower?.tower_name && tower.tower_name.toLowerCase().includes("tower")
              ? tower.tower_name
              : `Tower ${tower?.tower_name ?? ""}`;
          tabs.push({
            id: index.toString(),
            label: towerLabel.trim(),
            tabTrigger: {
              className: tabTriggerStyle,
            },
            content: () => (
              <CarouselFloorPlan
                api={api}
                setApi={setApi}
                current={current}
                setCurrent={setCurrent}
                count={count}
                setCount={setCount}
                floorPlans={tower.floorplans}
                towerName={towerLabel.trim()}
                setUnitPlanCount={setUnitPlanCount}
              />
            ),
            onClick: () => {
              setCurrentUnitPlanIndex(index);
            },
          });
        });
    } else {
      updatedUnitPlans?.forEach((unitPlan: ConfigUnitPlan, index: number) => {
        tabs.push({
          id: index.toString(),
          label: unitPlan.label,
          tabTrigger: {
            className: tabTriggerStyle,
          },
          content: () => (
            <CarouselConfiguration
              api={api}
              current={current}
              setCurrent={setCurrent}
              currentCombinedPlanIndex={currentCombinedPlanIndex}
              setCurrentCombinedPlanIndex={setCurrentCombinedPlanIndex}
              setApi={setApi}
              projectId={data._id}
              bhk={unitPlan.label}
              setUnitPlanCount={setUnitPlanCount}
            />
          ),
          onClick: () => {
            setCurrentUnitPlanIndex(index);
          },
        });
      });
    }
    return tabs;
  };

  const priceRangeContent = () => {
    const floorPlanLength =
      towersData?.[currentUnitPlanIndex]?.floorplans?.length ?? 0;
    const hasFloorPlans = floorPlanLength > 0;
    const hasUnitPlans = (unitPlanCount?.total ?? 0) > 0;
    const hasPlans = isFloorPlan ? hasFloorPlans : hasUnitPlans;

    return (
      <div className="flex w-full flex-col gap-5 pt-6 md:flex-row md:flex-nowrap md:items-center md:justify-between md:gap-6 md:pt-4">
        <div className="flex w-full flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-stretch sm:justify-between md:flex-1 md:gap-4">
          {!isFloorPlan && data?.price_range?.[currentUnitPlanIndex] && (
            <div className="flex w-full flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4 lg:flex-nowrap lg:overflow-visible">
              {data?.price_range?.[currentUnitPlanIndex]?.minArea_search && (
                <div className="hidden w-full flex-col-reverse items-center gap-1 rounded-md border border-gray-300 px-4 py-3 sm:flex sm:w-auto lg:flex-col lg:items-start">
                  <p className="text-center text-sm font-medium text-gray-500 md:text-sm lg:text-left">
                    Area Range
                  </p>
                  <span className="inline-flex flex-nowrap gap-1 text-center text-sm font-semibold text-gray-800 sm:gap-2 md:text-lg lg:text-left">
                    <span className="whitespace-nowrap">
                      {data?.price_range?.[currentUnitPlanIndex]?.minArea_search}
                    </span>{" "}
                    -{" "}
                    <span className="whitespace-nowrap">
                      {data?.price_range?.[currentUnitPlanIndex]?.maxArea_search}
                    </span>{" "}
                    sqft.
                  </span>
                </div>
              )}
              {data?.price_range?.[currentUnitPlanIndex]?.saleMin_search && (
                <div className="flex w-full flex-col-reverse items-center gap-1 rounded-md border border-gray-300 px-4 py-3 sm:w-auto lg:flex-col lg:items-start">
                  <p className="text-center text-sm font-medium text-gray-500 md:text-sm lg:text-left">
                    Sale Range
                  </p>

                  <span className="flex flex-nowrap gap-1 text-center text-sm font-semibold text-gray-800 sm:gap-2 md:text-lg lg:text-left">
                    <span className="whitespace-nowrap">
                      Rs{" "}
                      {currencyFormatWithCommas(
                        data?.price_range?.[currentUnitPlanIndex]?.saleMin_search
                      )}
                    </span>{" "}
                    -{" "}
                    <span className="whitespace-nowrap">
                      {currencyFormatWithCommas(
                        data?.price_range?.[currentUnitPlanIndex]?.saleMax_search
                      )}
                    </span>
                  </span>
                </div>
              )}
              {data?.price_range?.[currentUnitPlanIndex]?.rentalMin_search && (
                <div className="flex w-full flex-col-reverse items-center gap-1 rounded-md border border-gray-300 px-4 py-3 sm:w-auto lg:flex-col lg:items-start">
                  <p className="text-center text-sm font-medium text-gray-500 md:text-sm lg:text-left">
                    Rent Range
                  </p>
                  <span className="flex flex-nowrap gap-1 text-center text-sm font-semibold text-gray-800 sm:gap-2 md:text-lg lg:text-left">
                    <span className="whitespace-nowrap">
                      Rs{" "}
                      {currencyFormatWithCommas(
                        data?.price_range?.[currentUnitPlanIndex]
                          ?.rentalMin_search
                      )}
                    </span>{" "}
                    -{" "}
                    <span className="whitespace-nowrap">
                      {currencyFormatWithCommas(
                        data?.price_range?.[currentUnitPlanIndex]
                          ?.rentalMax_search
                      )}
                    </span>
                  </span>
                </div>
              )}
            </div>
          )}
        </div>
        <div className="flex w-full flex-col items-center gap-3 sm:flex-row sm:justify-between md:ml-auto md:w-auto md:flex-none md:flex-row md:items-center md:justify-end">
            {hasPlans && (
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="icon"
                  className="rounded-full"
                  onClick={() => api?.scrollPrev()}
                  disabled={!canPrev}
                >
                  <ArrowLeft className="h-4 w-4" />
                </Button>
                <Button
                  variant="outline"
                  size="icon"
                  className="rounded-full"
                  onClick={() => api?.scrollNext()}
                  disabled={!canNext}
                >
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </div>
            )}
            {hasPlans ? (
              <p className="text-center text-base font-semibold text-gray-800 sm:text-left md:text-2xl">
                {isFloorPlan
                  ? `${unitPlanCount?.current} of ${floorPlanLength} ${floorPlanLength > 1 ? "Plans" : "Plan"}`
                  : `${unitPlanCount?.current} of ${unitPlanCount?.total} ${
                      unitPlanCount?.total && unitPlanCount?.total > 1
                        ? "Plans"
                        : "Plan"
                    }`}
              </p>
            ) : (
              <>
                <p className="hidden text-center text-base font-semibold text-gray-800 sm:text-left md:block md:text-2xl md:text-right">
                  {isFloorPlan ? "No Floor Plans Available" : "No Unit Plans Available"}
                </p>
                <div className="w-full rounded-md border border-dashed border-gray-300 bg-gray-50 px-4 py-3 text-center text-sm font-medium text-gray-500 md:hidden">
                  {isFloorPlan ? "No Floor Plans Available" : "No Unit Plans Available"}
                </div>
              </>
            )}
        </div>

        {/* <div className="conten flex flex-row justify-end gap-4">
          {!isNaN(Number(updatedUnitPlans[currentUnitPlanIndex].min_area)) &&
            !isNaN(updatedUnitPlans[currentUnitPlanIndex].max_area) && (
              <div className="rounded-xl border border-gray-300 px-4 py-2 text-center">
                <p className="text-xs font-medium text-gray-500 md:text-base">
                  Area Range (in sq.ft.)
                </p>
                <p className="text-base font-semibold text-gray-800 md:text-2xl">
                  {updatedUnitPlans[currentUnitPlanIndex].min_area} -{" "}
                  {updatedUnitPlans[currentUnitPlanIndex].max_area}
                </p>
              </div>
            )}
          {!isNaN(Number(updatedUnitPlans[currentUnitPlanIndex].min_sale)) &&
            !isNaN(updatedUnitPlans[currentUnitPlanIndex].max_sale) && (
              <div className="rounded-xl border border-gray-300 px-4 py-2 text-center">
                <p className="text-xs font-medium text-gray-500 md:text-base">
                  Sale Range
                </p>
                <p className="text-base font-semibold text-gray-800 md:text-2xl">
                  Rs {" "}
                  {currencyFormatWithCommas(
                    updatedUnitPlans[currentUnitPlanIndex].min_sale
                  )}{" "} 
                  - {" "}
                  {currencyFormatWithCommas(
                    updatedUnitPlans[currentUnitPlanIndex].max_sale
                  )}
                </p>
              </div>
            )}
          {!isNaN(updatedUnitPlans[currentUnitPlanIndex].min_rent) &&
            !isNaN(updatedUnitPlans[currentUnitPlanIndex].max_rent) && (
              <div className="rounded-xl border border-gray-300 px-4 py-2 text-center">
                <p className="text-xs font-medium text-gray-500 md:text-base">
                  Rent Range
                </p>
                <p className="text-base font-semibold text-gray-800 md:text-2xl">
                  Rs {" "}
                  {currencyFormatWithCommas(
                    updatedUnitPlans[currentUnitPlanIndex].min_rent
                  )}{" "} 
                  - {" "}
                  {currencyFormatWithCommas(
                    updatedUnitPlans[currentUnitPlanIndex].max_rent
                  )}
                </p>
              </div>
            )}
        </div> */}
      </div>
    );
  };
  useEffect(() => {
    if (!api) {
      return;
    }

    setCount(api.scrollSnapList().length);
    setCurrent(api.selectedScrollSnap() + 1);

    api.on("select", () => {
      setCurrent(api.selectedScrollSnap() + 1);
      setCurrentCombinedPlanIndex(0);
    });
  }, [api]);
  useEffect(() => {
    if (!api) return;
    onSelect(); // init
    api.on("select", onSelect);
    api.on("reInit", onSelect);
    return () => {
      api.off("select", onSelect);
      api.off("reInit", onSelect);
    };
  }, [api, onSelect]);

  const tabListClassName = isFloorPlan
    ? "flex flex-wrap gap-2 justify-start"
    : "w-full overflow-x-auto max-w-[100vw] md:max-w-full flex items-center justify-start no-scrollbar";

  const tabs = tabsCard();
  const emptyStateText = isFloorPlan
    ? "No Floor Plans Available"
    : "No Unit Plans Available";
  const shouldRenderTabs = tabs.length > 0;
  const shouldShowSeparatorContent =
    isFloorPlan || (priceRanges && priceRanges?.length > 0);

  return (
    <div className="flex w-full flex-col">
      {shouldRenderTabs ? (
        <TabElement
          tabList={tabListClassName}
          className="w-full bg-transparent"
          defaultValue="tab-0"
          tabs={tabs}
          separatorContent={() =>
            shouldShowSeparatorContent ? priceRangeContent() : null
          }
        />
      ) : (
        <div className="w-full rounded-md border border-gray-300 p-4 text-center">
          <p className="text-base font-medium text-gray-400">
            {emptyStateText}
          </p>
        </div>
      )}
    </div>
  );
};

export default ConfigurationCard;
