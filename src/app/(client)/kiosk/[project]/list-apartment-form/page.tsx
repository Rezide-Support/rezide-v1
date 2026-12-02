"use client";
import React, { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import KioskNavbar from "@/components/kiosk/KioskNavbar";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import KioskListApartment from "./_components";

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

export default function KioskListApartmentForm() {
  const queryProjectName = localStorage.getItem("kioskProject");
  const projectId = localStorage.getItem("kioskProjectId");

  const searchParams = useSearchParams();
  const unit_no = searchParams.get("unit_no");

  const data = Array.from({ length: 5 }, (_, i) => i + 1);
  const [userDetails, setUserDetails] = useState({
    type: "",
    name: "",
    phone: "",
  });

  const brokerName = "Andre Munoz";

  return (
    <main className="h-full bg-black">
      {/* Top Section */}
      <KioskNavbar projectName={queryProjectName} />
      <KioskListApartment />

      {/* Content Wrapper */}
      {/* <div className="relative mt-12 p-6"> */}
      {/* Heading */}
      {/* <div className="flex flex-col p-2">
          <h1 className="mb-6 text-6xl font-bold text-white">
            You have selected A-502
          </h1>
          <h2 className="text-3xl font-semibold leading-normal text-white opacity-75">
            Submit you apartment listing and we will have someone connect with
            you for listing details and property shoot.
          </h2>
        </div> */}

      {/* Form */}
      {/* <div className="mt-12 flex-1 rounded-3xl px-2">
          <div className="mb-12 rounded-3xl bg-white p-12">
            <RadioGroup defaultValue="option-one">
              <div className="flex items-center space-x-4">
                <RadioGroupItem
                  value="option-one"
                  id="option-one"
                  className="h-12 w-12"
                />
                <Label
                  htmlFor="option-one"
                  className="text-4xl uppercase text-black"
                >
                  I want to rent out
                </Label>
              </div>
              <div className="flex items-center space-x-4">
                <RadioGroupItem
                  value="option-two"
                  id="option-two"
                  className="h-12 w-12"
                />
                <Label
                  htmlFor="option-two"
                  className="text-4xl uppercase text-black"
                >
                  I want to sell
                </Label>
              </div>
            </RadioGroup>
          </div>

          <Input
            type="text"
            placeholder="Enter your name"
            className="mb-12 rounded-3xl border-none bg-white px-12 py-16 text-4xl text-black outline-none ring-0 placeholder:uppercase placeholder:text-muted-foreground focus-visible:ring-0"
            onChange={(e) =>
              setUserDetails({ ...userDetails, name: e.target.value })
            }
            value={userDetails.name}
          />
          <Input
            type="number"
            placeholder="Enter your mobile no."
            className="mb-12 rounded-3xl border-none bg-white px-12 py-16 text-4xl text-black outline-none ring-0 placeholder:uppercase placeholder:text-muted-foreground focus-visible:ring-0"
            onChange={(e) =>
              setUserDetails({ ...userDetails, phone: e.target.value })
            }
            value={userDetails.phone}
            max={10}
          />
        </div> */}
      {/* </div> */}

      {/* Confirm Button */}
      {/* <Button
        className="absolute bottom-20 left-8 w-[1020px] rounded-3xl bg-gray-600 py-14 text-4xl uppercase hover:bg-gray-600 disabled:bg-gray-800 disabled:text-gray-500"
        asChild
      >
        <Link
          href={{
            pathname: `/kiosk/${queryProjectName}/form-success`,
            query: {
              brokerName,
            },
          }}
        >
          Submit
        </Link>
      </Button> */}
    </main>
  );
}
