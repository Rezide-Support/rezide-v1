"use client";
import React, { useEffect, useState } from "react";
import { useGetProjectsByIDQuery } from "@/lib/slice/api/projectApiSlice";
import { useGetListingsQuery } from "@/lib/slice/api/listingApiSlice";
import { useSearchParams } from "next/navigation";
import KioskNavbar from "@/components/kiosk/KioskNavbar";
import Link from "next/link";
import { MdOutlineQrCodeScanner } from "react-icons/md";
import { useGetTransactionsQuery } from "@/lib/slice/api/transactionApiSlice";
import { formatNumber } from "@/components/elements/ListingCard";
import dayjs from "dayjs";
import { useGetUnitByUnitIDMutation } from "@/lib/slice/api/inventoryApiSlice";
import Image from "next/image";
import { useQRCode } from "next-qrcode";
import { Skeleton } from "@/components/ui/skeleton";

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

export default function KioskRecentTransactions() {
  const searchParams = useSearchParams();
  const isRental = searchParams.get("rental") === "true" ? true : false;
  const queryProjectName = localStorage.getItem("kioskProject");
  const projectId = localStorage.getItem("kioskProjectId");
  const [units, setUnits] = useState<any[]>([]);

  const { data: getProjects, isLoading: isLoadingProjects } =
    useGetProjectsByIDQuery({
      projectIds: [projectId ? projectId : ""],
    });
  const project =
    getProjects && getProjects.data?.length > 0 ? getProjects.data[0] : "";
  const projectName = project && project.general_information.project_name;

  const { data: getListings, isLoading: isLoadingListings } =
    useGetListingsQuery({
      project_id: project ? project._id : "",
    });
  const listings = getListings !== undefined ? getListings : "";
  const listingsData = listings ? listings.data : "";
  const listingsArr = listingsData
    ? listingsData.filter(
        (listing: Listing) =>
          listing?.commercial_details?.property_purpose ===
            (isRental ? "rent" : "sale") &&
          listing?.commercial_details?.availablility_status &&
          listing?.commercial_details?.availablility_status?.name ===
            "Available"
      )
    : "";

  const args = new URLSearchParams();
  args.set("page", "1");
  args.set("pageSize", "6");
  const url = `${args.toString()}`;

  const filterData = {
    projectIds: [projectId],
    transaction_type: isRental ? "Rental" : "Sale",
  };

  const { data: transactions } = useGetTransactionsQuery({ url, filterData });
  const [getUnits] = useGetUnitByUnitIDMutation();

  useEffect(() => {
    if (transactions) {
      const fetchData = async () => {
        try {
          const promises = transactions?.data?.map(async (item: any) => {
            const data = await getUnits(item?.property_details?.unit_no?.value);
            return data;
          });

          const transactionData = await Promise.all(promises);
          setUnits(transactionData);
        } catch (error) {
          console.error("Error fetching data:", error);
        }
      };

      fetchData();
    }
  }, [transactions, getUnits]);

  const { Canvas } = useQRCode();

  return project && listings ? (
    <main className="h-full bg-black">
      {/* Top Section */}
      <KioskNavbar projectName={queryProjectName} />

      {/* Content Wrapper */}
      <div className="relative mt-12 p-6">
        {/* Heading */}
        <div className="flex items-center justify-between p-2">
          <div className="relative flex flex-col">
            <h1 className="mb-4 text-5xl font-bold text-white">
              Recent registered {isRental ? "rentals" : "sales"}
            </h1>
            {isLoadingProjects || !project ? (
              <Skeleton className="h-10 w-[300px] bg-gray-600" />
            ) : (
              <h2 className="text-4xl font-semibold text-white opacity-75">
                {projectName}
              </h2>
            )}
          </div>

          {/* QRCode */}
          <div className="flex h-40 w-40 items-center justify-center overflow-hidden rounded-xl bg-white">
            {isLoadingProjects || !project ? (
              <Skeleton className="h-40 w-40 rounded-xl bg-gray-600" />
            ) : (
              <Link href={`/kiosk/${queryProjectName}/qrcode`}>
                <Canvas
                  text={`https://www.rezide.in/project/${projectId}`}
                  options={{
                    errorCorrectionLevel: "M",
                    scale: 4,
                    color: {
                      dark: "#000000",
                      light: "#FFFFFF",
                    },
                  }}
                />
              </Link>
            )}
          </div>
        </div>

        {/* Old Heading */}
        {/* <div className="flex flex-col justify-center items-center">
                        <h1 className="text-white font-bold text-5xl mb-4">Recent registered {isRental ? "rentals" : "sales"}</h1>
                        <h2 className="flex items-center text-white opacity-75 font-semibold text-4xl mt-4">
                            {projectName}
                            <Link href={{
                                pathname: `/kiosk/${queryProjectName}/qrcode`,
                                query: {
                                    backLink: `/kiosk/${queryProjectName}/recent-transactions`,
                                }
                            }} className="ml-2">
                                <MdOutlineQrCodeScanner className="text-white h-10 w-10" />
                            </Link>
                        </h2>
                    </div> */}

        {/* Transactions */}
        <div className="mt-12 rounded-3xl bg-white px-8 py-4">
          <div className="grid grid-cols-6 gap-12 border-b-2 border-gray-300 py-6 text-center">
            <h2 className="text-4xl font-medium uppercase text-gray-400">
              Date
            </h2>
            <h2 className="col-span-3 text-4xl font-medium uppercase text-gray-400">
              Unit Details
            </h2>
            <h2 className="col-span-2 text-4xl font-medium uppercase text-gray-400">
              Price
            </h2>
          </div>
          {transactions &&
            transactions.data &&
            transactions.data.length > 0 &&
            transactions.data.map((transaction: any, index: number) => {
              const configuration = units[
                index
              ]?.data?.project_id?.configuration.filter(
                (list: Record<string, any>) =>
                  list._id === units[index]?.data?.config_id
              );

              const value = transaction.transaction_details?.rate_per_month
                ? transaction.transaction_details?.rate_per_month?.replace(
                    /\?/g,
                    ""
                  )
                : null;

              const area =
                configuration && configuration?.[0]?.rera_area !== "-"
                  ? configuration?.[0]?.rera_area
                  : configuration?.[0]?.carpet_area !== "-"
                    ? configuration?.[0]?.carpet_area
                    : configuration?.[0]?.builtup_area !== "-"
                      ? configuration?.[0]?.builtup_area
                      : configuration?.[0]?.total_sellable_area !== "-"
                        ? configuration?.[0]?.total_sellable_area
                        : null;

              const rpf = Number(value?.replace(/,/g, "")) / Number(area);

              return (
                <div
                  className="grid grid-cols-6 gap-24 border-b-2 border-gray-300 py-8"
                  key={index}
                >
                  <div>
                    <h2 className="text-4xl font-medium uppercase text-black">
                      {dayjs(
                        transaction.transaction_details.transaction_date
                      ).format("DD/MM/YY")}
                    </h2>
                  </div>
                  <div className="col-span-3">
                    <h2 className="mb-4 text-4xl font-medium text-black">
                      {transaction?.property_details?.tower?.label
                        ? transaction?.property_details?.tower?.label
                        : `-`}{" "}
                      -{" "}
                      {transaction?.property_details?.unit_no?.label
                        ? transaction?.property_details?.unit_no?.label
                        : `-`}
                    </h2>
                    <h2 className="text-4xl font-medium text-black">
                      <span className="uppercase">
                        {configuration && configuration[0]?.bhk
                          ? configuration[0]?.bhk.split(" ").join("")
                          : ``}
                      </span>{" "}
                      | {area && area + " sq.ft."}{" "}
                    </h2>
                  </div>
                  <div className="col-span-2">
                    <h2 className="mb-4 text-4xl font-medium text-black">
                      &#8377;{" "}
                      {formatNumber(
                        transaction.transaction_details.rate_per_month
                          .replaceAll(",", "")
                          .replace("?", "")
                      )}{" "}
                      {isRental ? "p.m" : ""}
                    </h2>
                    <span className="text-2xl font-medium text-black">
                      {isRental
                        ? `S.D.: ₹ ${formatNumber(transaction.transaction_details.security_deposit)}`
                        : `Rate: ₹ ${rpf && Math.ceil(rpf).toLocaleString("en-IN")}/- psf.`}
                    </span>
                  </div>
                </div>
              );
            })}
        </div>

        {/* Disclaimer */}
        <div className="mt-8 grid grid-cols-4 gap-12 px-4">
          <p className="col-span-3 text-xl text-gray-400">
            Disclaimer * - The Transaction Data has been sourced from IndexTap
            and is available for informational purposes only. No representation
            or warranty is expressly or impliedly given as to its accuracy. You
            are advised to visit the relevant IGR Maharashtra website to know
            more.
          </p>
          <Image
            alt="Index Tap Logo"
            src="/assets/image/indextap_color.png"
            width={300}
            height={300}
            priority
            className="col-span-1 h-[100px] w-[200px] rounded-xl bg-white object-contain"
          />
        </div>
      </div>
    </main>
  ) : (
    <main className="flex h-full w-full items-center justify-center bg-black">
      <p className="text-3xl text-white">Loading Project...</p>
    </main>
  );
}
