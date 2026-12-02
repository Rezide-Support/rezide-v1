"use client";
import React, { useEffect, useState } from "react";
import {
  useGetProjectsByIDQuery,
  useGetTowerListQuery,
} from "@/lib/slice/api/projectApiSlice";
import { useGetListingsQuery } from "@/lib/slice/api/listingApiSlice";
import { useSearchParams } from "next/navigation";
import KioskNavbar from "@/components/kiosk/KioskNavbar";
import Link from "next/link";
import {
  MdArrowBackIosNew,
  MdArrowForwardIos,
  MdOutlineQrCodeScanner,
} from "react-icons/md";
import { useGetTransactionsQuery } from "@/lib/slice/api/transactionApiSlice";
import { formatNumber } from "@/components/elements/ListingCard";
import dayjs from "dayjs";
import { useGetUnitByUnitIDMutation } from "@/lib/slice/api/inventoryApiSlice";
import Image from "next/image";
import { useQRCode } from "next-qrcode";
import { Skeleton } from "@/components/ui/skeleton";
import { Table, TableBody, TableCell, TableRow } from "@/components/ui/table";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Button } from "@/components/ui/button";
import {
  Carousel,
  CarouselApi,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { useGetTowerStackQuery } from "@/lib/slice/api/kioskApiSlice";
import { cn } from "@/lib/utils";

type Listing = {
  _id: string;
  broker_and_agent: {
    broker_id: string;
  };
  commercial_details: {
    property_purpose: string;
    availablility_status?: {
      name?: string;
    };
  };
};

export default function KioskListApartment() {
  const queryProjectName = localStorage.getItem("kioskProject");
  const projectId = localStorage.getItem("kioskProjectId");
  const [towerName, setTowerName] = useState("");
  const [unitNo, setUnitNo] = useState("");

  const [api, setApi] = React.useState<CarouselApi>();
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [currentTowerId, setCurrentTowerId] = useState("");

  const { data: towerList, isLoading: isTowerListLoading } =
    useGetTowerListQuery(projectId, {
      skip: !projectId,
      refetchOnMountOrArgChange: true,
    });

  useEffect(() => {
    if (towerList?.data?.length > 0) {
      setCurrentTowerId(towerList?.data?.[currentSlideIndex]?._id);
    }

    if (!api) return;

    api?.on("select", () => {
      if (api?.selectedScrollSnap() !== currentSlideIndex) {
        const scrollIndex = api?.selectedScrollSnap();

        setCurrentSlideIndex(scrollIndex);
        setCurrentTowerId(towerList?.data?.[scrollIndex]?._id);
      }
    });
  }, [api, currentSlideIndex, towerList?.data]);

  const { data: towerStack, isLoading: isTowerStackLoading } =
    useGetTowerStackQuery(
      {
        project_id: projectId,
        tower_id: currentTowerId,
      },
      {
        refetchOnMountOrArgChange: true,
      }
    );

  const data = towerStack?.data ?? []; // Array.from({ length: 5 }, (_, i) => i + 1);

  let cellKey: string[] = [];

  for (let key in towerStack?.data?.vastu) {
    if (key === "") {
      cellKey.push("0");
    } else {
      cellKey.push(key);
    }
  }

  cellKey = cellKey.sort((a, b) => a.localeCompare(b));

  const handlePrev = () => {
    if (api?.canScrollPrev()) {
      api?.scrollPrev();
    }
  };

  const handleNext = () => {
    if (api?.canScrollNext()) {
      api?.scrollNext();
    }
  };

  const handleSelect = (unit: any) => {
    if (unit?.type === "Non-apartment") {
      alert("This is not an apartment");
      return;
    }

    const { tower_name, unit_no } = unit;
    setTowerName(tower_name);
    setUnitNo(unit_no);
  };

  return (
    <main className="h-full bg-black">
      {/* Top Section */}
      <KioskNavbar projectName={queryProjectName} />

      {/* Content Wrapper */}
      <div className="relative mt-12">
        {/* Tower Switch button */}
        <div className="flex w-full items-center justify-between rounded-xl bg-gray-600">
          <Carousel
            setApi={setApi}
            className="flex w-full items-center justify-between rounded-xl bg-gray-600 p-8"
          >
            <MdArrowBackIosNew
              className="h-12 w-12 text-white"
              onClick={handlePrev}
            />
            {/* <div className="flex-1 text-center"> */}
            <CarouselContent>
              {towerList?.data?.map(
                (tower: { _id: string; value: string; label: string }) => (
                  <CarouselItem key={tower._id}>
                    <div className="p-1 text-center text-4xl font-medium uppercase text-white">
                      Tower {tower.label}
                    </div>
                  </CarouselItem>
                )
              )}
            </CarouselContent>
            {/* </div> */}
            {/* <CarouselPrevious className="h-12 w-12 text-white disabled:opacity-0" />
            <CarouselNext className="h-12 w-12 text-white disabled:opacity-0" /> */}

            <MdArrowForwardIos
              className="h-12 w-12 text-white"
              onClick={handleNext}
            />
          </Carousel>
          {/* <h1 className="text-4xl font-medium uppercase text-white">Tower A</h1> */}
        </div>

        {/* Table with selection */}
        <div className="relative mt-12 h-[1340px] overflow-auto rounded-3xl">
          <Table className="w-full overflow-x-auto bg-white p-12">
            <TableBody>
              {data?.stack?.length > 0
                ? data?.stack?.map((d: any, index: number) => (
                    <TableRow key={index} className={cn("bg-white")}>
                      {cellKey.map((cell: string | number) =>
                        cell.toString() === "0" ? (
                          <TableCell
                            className="sticky left-0 bg-white p-4"
                            key={cell}
                          >
                            <div className="w-[200px] rounded-2xl border-2 border-gray-400 px-2 py-8">
                              <p className="text-center text-4xl font-bold uppercase text-black">
                                {d[""]?.label.replace("Floor", "FLR")}
                              </p>
                            </div>
                          </TableCell>
                        ) : (
                          <TableCell
                            className="p-2"
                            key={cell}
                            onClick={() => handleSelect(d[cell.toString()])}
                          >
                            <div
                              className={cn(
                                "w-[200px] rounded-2xl bg-gray-200 px-2 py-8",
                                unitNo === d[cell.toString()]?.unit_no &&
                                  "bg-primary"
                              )}
                            >
                              <p
                                className={cn(
                                  "text-center text-4xl font-bold uppercase text-black",
                                  unitNo === d[cell.toString()]?.unit_no &&
                                    "text-primary-foreground"
                                )}
                              >
                                {d[cell.toString()]?.name}
                              </p>
                            </div>
                          </TableCell>
                        )
                      )}
                    </TableRow>
                  ))
                : null}
            </TableBody>
          </Table>
        </div>
      </div>

      {/* Confirm Button */}
      <div className="absolute bottom-12 left-0 w-full p-8">
        <Button
          className={cn(
            "w-full rounded-xl bg-gray-600 p-12 text-center text-4xl font-medium uppercase text-white",
            !unitNo &&
              "pointer-events-none cursor-not-allowed bg-gray-800 text-gray-500"
          )}
          asChild
        >
          <Link
            href={`/kiosk/${queryProjectName}/list-apartment-form?tower_id=${currentTowerId}&tower_name=${towerName}&unit_no=${unitNo}`}
          >
            Confirm
          </Link>
        </Button>
      </div>
    </main>
  );
}
