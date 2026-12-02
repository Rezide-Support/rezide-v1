import { cn } from "@/lib/utils";
import { Card } from "@/components/ui/card";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { formatNumber } from "../elements/ListingCard";
import dayjs from "dayjs";
import isSameOrAfter from "dayjs/plugin/isSameOrAfter";
import { photoBaseURL } from "@/utils/urls";
import { availabilityStatus, popAndReturnArray } from "@/utils/helpers";
import { Broker } from "@/app/(client)/kiosk/[project]/active-brokers/page";
dayjs.extend(isSameOrAfter);

type CardComponentProps = {
  broker: Broker;
  className?: string;
};

const ActiveBrokerCarouselItem: React.FC<CardComponentProps> = ({
  className,
  broker,
}) => {
  // const brokerFullName = broker?.fname + " " + broker?.lname;
  const kioskProject = localStorage.getItem("kioskProject") || "";

  return (
    <>
      <Card className={cn("overflow-hidden rounded-[40px] p-6", className)}>
        <Link
          href={{
            pathname: `/kiosk/${kioskProject}/available-listings-broker`,
            query: {
              firm_id: broker._id,
              firm_name: broker.name,
            },
          }}
        >
          {/* <div className="relative h-[650px] w-full bg-gray-300 rounded-3xl overflow-hidden">
                        <Image
                            src={`${photoBaseURL}${photos && photos[0]?.url}`}
                            className="bg-secondary object-cover rounded-lg"
                            alt="listing image"
                            priority
                            fill
                        />
                    </div> */}

          <div className="relative flex w-full items-center border-b-2 border-gray-300 pb-8">
            {!broker.logo ? (
              <div className="me-4 h-28 w-28 rounded-xl bg-gray-300"></div>
            ) : (
              <div className="relative me-4 h-28 w-28 overflow-hidden rounded-lg bg-gray-300">
                <Image
                  src={`${broker.logo}`}
                  className="rounded-lg bg-secondary object-contain"
                  alt="broker logo"
                  priority
                  fill
                />
              </div>
            )}
            <div className="flex flex-col">
              <h2 className="text-4xl font-bold uppercase leading-snug text-black">
                {broker.name}
              </h2>
              <h2 className="text-4xl font-medium uppercase leading-snug text-gray-400">
                Rera Id: {broker.rera}
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2 border-b-2 border-gray-300 py-12">
            <div>
              <h2 className="mb-4 text-4xl font-medium uppercase text-gray-400">
                Operating Since
              </h2>
              <h2 className="mb-4 text-4xl font-medium text-black">
                {broker.operating}
              </h2>
            </div>
            <div>
              <h2 className="mb-4 text-4xl font-medium uppercase text-gray-400">
                Team members
              </h2>
              <h2 className="mb-4 text-4xl font-medium text-black">
                {broker.team}
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2 border-b-2 border-gray-300 py-12">
            <div>
              <h2 className="mb-4 text-4xl font-medium uppercase text-gray-400">
                Rental Listings
              </h2>
              <h2 className="mb-4 text-4xl font-medium text-black">
                {broker.rental}
              </h2>
            </div>
            <div>
              <h2 className="mb-4 text-4xl font-medium uppercase text-gray-400">
                Sale Listings
              </h2>
              <h2 className="mb-4 text-4xl font-medium text-black">
                {broker.sale}
              </h2>
            </div>
          </div>

          <div className="border-b-2 border-gray-300 py-12">
            <h2 className="mb-4 text-4xl font-medium uppercase text-gray-400">
              Office Address
            </h2>
            <h2 className="mb-4 text-4xl font-medium leading-snug text-black">
              {broker.address}
            </h2>
          </div>

          <div className="border-b-2 border-gray-300 py-12">
            <h2 className="mb-4 text-4xl font-medium uppercase text-gray-400">
              Team
            </h2>
            <div className="grid grid-cols-2 gap-2">
              <div className="flex items-center">
                {broker?.team_members?.[0]?.image ? (
                  <div className="relative me-2 h-16 w-16 rounded-lg bg-gray-300">
                    <Image
                      src={`${broker?.team_members?.[0]?.image}`}
                      className="rounded-lg bg-secondary object-contain"
                      alt="broker logo"
                      priority
                      fill
                    />
                  </div>
                ) : (
                  <div className="me-2 h-16 w-16 rounded-lg bg-gray-300"></div>
                )}
                <div className="relative flex flex-col justify-center">
                  <h2 className="text-3xl font-medium uppercase text-black">
                    {broker?.team_members?.[0].name}
                  </h2>
                  <p className="text-xl uppercase">
                    {broker?.team_members?.[0].role}
                  </p>
                </div>
              </div>
              {/* <div className="flex items-center">
                <div className="me-2 h-16 w-16 rounded-lg bg-gray-300"></div>
                <h2 className="text-3xl font-medium uppercase text-black">
                  {broker.team_members?.[1].name}
                </h2>
              </div> */}
            </div>
          </div>
        </Link>

        <div className="flex justify-center pt-6">
          <Button
            className="w-[500px] rounded-lg border-none bg-blue-800 p-8 text-2xl font-bold uppercase text-white shadow-lg outline-none hover:text-white"
            asChild
          >
            <Link
              href={{
                pathname: `/kiosk/${kioskProject}/available-listings-broker`,
                query: {
                  firm_id: broker._id,
                  firm_name: broker.name,
                },
              }}
            >
              Tap to view available listings
            </Link>
          </Button>
        </div>
      </Card>
    </>
  );
};

export default ActiveBrokerCarouselItem;
