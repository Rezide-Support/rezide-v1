"use client";
import { Listing } from "@/dtos/Listing";
import { useGetListingsQuery } from "@/lib/slice/api/listingApiSlice";
import { useGetProjectsByIDQuery } from "@/lib/slice/api/projectApiSlice";
import Link from "next/link";
import { Skeleton } from "../ui/skeleton";
import { useQRCode } from "next-qrcode";

type ExploreProps = {};

const Explore: React.FC<ExploreProps> = () => {
  const queryProjectName = localStorage.getItem("kioskProject");
  const projectId = localStorage.getItem("kioskProjectId");

  const { data: getProject, isLoading: isProjectLoading } =
    useGetProjectsByIDQuery({
      projectIds: [projectId ? projectId : ""],
    });

  const project = getProject ? getProject.data[0] : "";
  const projectName = project && project.general_information.project_name;

  const { data: getListings, isLoading: isLoadingListings } =
    useGetListingsQuery({
      project_id: projectId ? projectId : "",
    });
  const listings = getListings !== undefined ? getListings : "";
  const listingsData = listings ? listings.data : "";
  const rentalListings = listingsData
    ? listingsData.filter(
        (listing: Listing) =>
          listing?.commercial_details?.property_purpose === "rent" &&
          listing?.commercial_details?.availablility_status &&
          listing?.commercial_details?.availablility_status?.name ===
            "Available"
      )
    : "";

  const saleListings = listingsData
    ? listingsData.filter(
        (listing: Listing) =>
          listing?.commercial_details?.property_purpose === "sale" &&
          listing?.commercial_details?.availablility_status?.name ===
            "Available"
      )
    : "";

  const cardList = [
    {
      label: `Available Rental`,
      value: rentalListings ? rentalListings.length : 0,
      link: `/kiosk/${queryProjectName}/available-units`,
      query: {
        rental: true,
      },
    },
    {
      label: `Available Sale`,
      value: saleListings ? saleListings.length : 0,
      link: `/kiosk/${queryProjectName}/available-units`,
      query: {
        rental: false,
      },
    },
    {
      label: "List Apartment",
      link: `/kiosk/${queryProjectName}/list-apartment`,
    },
    {
      label: "Looking for Apartment",
      link: `/kiosk/${queryProjectName}/looking-for-apartment`,
    },
    {
      label: "Project information",
      link: `/kiosk/${queryProjectName}/project-information`,
    },
    {
      label: "Project Amenities",
      link: `/kiosk/${queryProjectName}/project-amenities`,
    },
    {
      label: "Key Features",
      link: `/kiosk/${queryProjectName}/key-features`,
    },
    {
      label: "Active Brokers",
      link: `/kiosk/${queryProjectName}/active-brokers`,
    },
    {
      label: "Recent Rentals",
      link: `/kiosk/${queryProjectName}/recent-transactions`,
      query: {
        rental: true,
      },
    },
    {
      label: "Recent Sale",
      link: `/kiosk/${queryProjectName}/recent-transactions`,
      query: {
        rental: false,
      },
    },
  ];

  const { Canvas } = useQRCode();

  return project && listings ? (
    <main className="h-full bg-white">
      {/* Top Section */}
      {/* <div className="relative flex items-center justify-between w-full p-6">
                    <Link href={`/kiosk/${queryProjectName}`} className="flex flex-row bg-gray-600 py-8 px-12 rounded-lg uppercase font-bold text-white text-3xl">
                        <MdArrowBackIosNew className="text-white h-10 w-10 mr-4" /> Back
                    </Link>
                </div> */}

      {/* Content Wrapper */}
      <div className="relative p-6">
        {/* Heading */}
        <div className="mt-24 flex flex-col items-center justify-center gap-4">
          <h1 className="mb-4 text-5xl font-bold uppercase text-black">
            {projectName}
          </h1>
          <p className="mb-4 text-6xl font-bold text-red-600">Tap to Explore</p>
        </div>

        <Link
          href={`/kiosk/${queryProjectName}/qrcode`}
          className="absolute right-4 top-24"
        >
          <Canvas
            text={`https://rezide.in/project/${projectId}`}
            options={{
              errorCorrectionLevel: "M",
              scale: 4,
            }}
          />
        </Link>

        {/* Description */}
        {/* <div className="relative flex flex-col justify-center items-center mt-6">
                    </div> */}

        {/* Cards */}
        <div className="mt-12 grid grid-cols-2 gap-8">
          {cardList.map((card, index) => {
            const cardCount =
              card.value && card.value !== 0 ? card.value : null;
            return (
              <Link
                href={{
                  pathname: card.link,
                  query: card.query || {},
                }}
                key={index}
              >
                <div className="flex h-[280px] items-center justify-center rounded-xl border border-gray-600 bg-black text-center">
                  <h1 className="text-wrap px-12 text-5xl font-bold uppercase leading-normal text-white">
                    {card.label}
                    {cardCount && (
                      <span className="block text-5xl font-bold">
                        ({cardCount})
                      </span>
                    )}
                  </h1>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </main>
  ) : (
    <main className=" h-full w-full bg-white">
      {/* Content Wrapper */}
      <div className="relative p-6">
        {/* Heading */}
        <div className="mt-24 flex justify-center gap-4">
          <Skeleton className="mb-4 h-12 w-96 bg-gray-300" />
          <Skeleton className="h-12 w-12 bg-gray-300" />
        </div>

        {/* Description */}
        <div className="relative flex flex-col items-center justify-center">
          <Skeleton className="mb-4 h-8 w-96 bg-gray-300" />
        </div>

        {/* Cards */}
        <div className="mt-12 grid grid-cols-2 gap-8">
          {Array.from({ length: 10 }).map((_, index) => (
            <Skeleton
              className="flex h-[280px] items-center justify-center rounded-xl border border-gray-600 bg-gray-400 text-center"
              key={index}
            >
              <Skeleton className="h-12 w-60 bg-gray-300 px-12" />
            </Skeleton>
          ))}
        </div>
      </div>
    </main>
  );
};

export default Explore;
