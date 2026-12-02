"use client";
import React, { useEffect, useState } from "react";
import { CarouselApi } from "@/components/ui/carousel";
import { Button } from "@/components/ui/button";
import { useGetProjectsByIDQuery } from "@/lib/slice/api/projectApiSlice";
import {
  useGetKioskAgentsQuery,
  useLookingForApartmentMutation,
} from "@/lib/slice/api/kioskApiSlice";
import ActiveBrokerCardItem from "@/components/kiosk/ActiveBrokerCardItem";
import { cn } from "@/lib/utils";
import { useFormData } from "@/components/providers/FormProvider";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { RequirementsFormValues } from "../looking-for-apartment/_components/LookingForApartmentForm";

interface AvailableUnitsProps {
  params: { project: string };
}

export type Broker = {
  _id: string;
  broker_id: string;
  name: string;
  rera: string;
  logo: string;
  operating: number;
  team: number;
  rental: number;
  sale: number;
  address: string;
  operate_from: string;
  team_members: {
    name: string;
    image: string;
    role: string;
  }[];
};

export default function KioskSelectBroker() {
  const queryProjectName = localStorage.getItem("kioskProject");
  const projectId = localStorage.getItem("kioskProjectId");
  const { data } = useFormData() as { data: RequirementsFormValues };
  const { replace } = useRouter();

  const { data: getProjects, isLoading: isLoadingProjects } =
    useGetProjectsByIDQuery({
      projectIds: [projectId ? projectId : ""],
    });
  const project =
    getProjects && getProjects.data?.length > 0 ? getProjects.data[0] : "";
  const projectName = project && project.general_information.project_name;

  const { data: agents } = useGetKioskAgentsQuery(projectId);

  const [api, setApi] = useState<CarouselApi>();
  const [bottomControlsApi, setBottomControlsApi] = useState<CarouselApi>();
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [activeBrokerIndex, setActiveBrokerIndex] = useState<number[]>([]);

  const brokerData = agents
    ? agents?.data?.map((agent: any) => {
        return {
          _id: agent?.broker?._id,
          broker_id: agent?.agent.id,
          name: agent?.broker?.firm_name,
          rera: agent?.broker?.rera_id,
          logo: `https://api.rezide.in/v1/admin/file/upload/${agent?.broker?.logo}`,
          operating: agent?.broker?.operating_since,
          team: agent?.broker?.team_size,
          rental: agent?.broker?.active_rental_listing,
          sale: agent?.broker?.active_sale_listing,
          address: `${agent?.broker?.addresses[0]?.line1}, ${agent?.broker?.addresses[0]?.line2 === "" || agent?.broker?.addresses[0]?.line2 === null || agent?.broker?.addresses[0]?.line2 === undefined ? "" : `${agent?.broker?.addresses[0]?.line2},`} ${agent?.broker?.addresses[0]?.city}, ${agent?.broker?.addresses[0]?.state}, ${agent?.broker?.addresses[0]?.pincode}`,
          operate_from: agent?.broker?.operate_from[0],
          team_members: [
            {
              name: agent?.agent?.name,
              image: `https://api.rezide.in/v1/admin/file/upload/${agent?.agent?.logo}`,
              role: agent?.agent?.role,
            },
          ],
        };
      })
    : [];
  //     {
  //       name: "Buildstone Reality Advisors",
  //       rera: "485652469",
  //       logo: "/assets/image/empty.gif",
  //       operating: 2012,
  //       team: 14,
  //       rental: 24,
  //       sale: 10,
  //       address:
  //         "Oberoi Splendor, Jogeshwari - Vikhroli Link Rd, Andheri East, Mumbai, Maharashtra",
  //       team_members: [
  //         {
  //           name: "Shubham Singh",
  //           image: "/assets/image/empty.gif",
  //         },
  //         {
  //           name: "Sidra Khedekar",
  //           image: "/assets/image/empty.gif",
  //         },
  //       ],
  //     },
  //     {
  //       name: "Buildstone Reality Advisors",
  //       rera: "485652469",
  //       logo: "/assets/image/empty.gif",
  //       operating: 2012,
  //       team: 14,
  //       rental: 24,
  //       sale: 10,
  //       address:
  //         "Oberoi Splendor, Jogeshwari - Vikhroli Link Rd, Andheri East, Mumbai, Maharashtra",
  //       team_members: [
  //         {
  //           name: "Shubham Singh",
  //           image: "/assets/image/empty.gif",
  //         },
  //         {
  //           name: "Sidra Khedekar",
  //           image: "/assets/image/empty.gif",
  //         },
  //       ],
  //     },
  //     {
  //       name: "Buildstone Reality Advisors",
  //       rera: "485652469",
  //       logo: "/assets/image/empty.gif",
  //       operating: 2012,
  //       team: 14,
  //       rental: 24,
  //       sale: 10,
  //       address:
  //         "Oberoi Splendor, Jogeshwari - Vikhroli Link Rd, Andheri East, Mumbai, Maharashtra",
  //       team_members: [
  //         {
  //           name: "Shubham Singh",
  //           image: "/assets/image/empty.gif",
  //         },
  //         {
  //           name: "Sidra Khedekar",
  //           image: "/assets/image/empty.gif",
  //         },
  //       ],
  //     },
  //     {
  //       name: "Buildstone Reality Advisors",
  //       rera: "485652469",
  //       logo: "/assets/image/empty.gif",
  //       operating: 2012,
  //       team: 14,
  //       rental: 24,
  //       sale: 10,
  //       address:
  //         "Oberoi Splendor, Jogeshwari - Vikhroli Link Rd, Andheri East, Mumbai, Maharashtra",
  //       team_members: [
  //         {
  //           name: "Shubham Singh",
  //           image: "/assets/image/empty.gif",
  //         },
  //         {
  //           name: "Sidra Khedekar",
  //           image: "/assets/image/empty.gif",
  //         },
  //       ],
  //     },
  //   ];

  const onBrokerClick = (brokerIndex: number) => {
    // console.log(brokerIndex);
    setActiveBrokerIndex((prev) => {
      if (prev.includes(brokerIndex)) {
        return prev.filter((index) => index !== brokerIndex);
      } else {
        return [...prev, brokerIndex];
      }
    });
  };

  const [isSubmitting, setIsSubmitting] = useState(false);

  const [add] = useLookingForApartmentMutation();

  const onSubmit = async () => {
    // console.log(data);
    if (isSubmitting) return;

    const broker: any[] = [];

    if (activeBrokerIndex.length === 0) {
      toast.error("Please select a broker to proceed!");
      return;
    }

    activeBrokerIndex.map((index) => {
      broker.push({
        firm_id: brokerData[index]._id,
        broker_id: brokerData[index].broker_id,
      });
    });

    setIsSubmitting(true);
    const payload = {
      broker,
      project_id: projectId,
      name: data?.name,
      mobile_no: data?.mobile_no,
      property_purpose: data?.property_purpose,
      bhk: data?.bhk,
      furnishing: data?.furnishing,
      floor: data?.floor,
      exit_direction: data?.exit_direction,
    };

    try {
      const res = await add(payload).unwrap();

      if (res) {
        toast.success("Form submitted successfully!", {
          className: "text-4xl",
          position: "top-right",
        });
        replace(
          `/kiosk/${projectName}/form-success?brokerName=${activeBrokerIndex.map((index) => brokerData[index].name).join(",")}`
        );
      }
    } catch (e) {
      toast.error("Something went wrong. Please try again after sometime!");
      console.log(e);
    } finally {
      setIsSubmitting(false);
    }
  };

  return project && brokerData ? (
    <main className="h-full bg-black">
      {/* Main Card Carousel */}
      {brokerData && brokerData.length > 0 ? (
        <div className="grid grid-cols-2 gap-4 p-6">
          {brokerData.map((broker: Broker, index: number) => (
            <ActiveBrokerCardItem
              key={index}
              broker={broker}
              onClick={() => onBrokerClick(index)}
              selected={activeBrokerIndex.some(
                (brokerIndex) => brokerIndex === index
              )}
            />
          ))}
        </div>
      ) : (
        <div className="flex h-[calc(100%-350px)] items-center justify-center">
          <p className="text-3xl text-white">No Brokers Available</p>
        </div>
      )}

      {/* Submit button */}
      <Button
        className={cn(
          "absolute bottom-20 right-1/2 w-[1020px] translate-x-1/2 rounded-3xl bg-gray-600 py-14 text-4xl uppercase hover:bg-gray-600 disabled:bg-gray-800 disabled:text-gray-500",
          (activeBrokerIndex.length === 0 || isSubmitting) &&
            "pointer-events-none cursor-not-allowed bg-gray-600 text-gray-600"
        )}
        onClick={() => onSubmit()}
        disabled={activeBrokerIndex.length === 0 || isSubmitting}
      >
        {isSubmitting ? "Sending..." : "Submit"}
      </Button>
    </main>
  ) : (
    <main className="flex h-full w-full items-center justify-center bg-black">
      <p className="text-3xl text-white">Loading Project...</p>
    </main>
  );
}
