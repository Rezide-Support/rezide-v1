import React from "react";
import { Card } from "../ui/card";
import { ScrollArea } from "../ui/scroll-area";
import { cn } from "@/lib/utils";

interface PropertyCardProps {
  className?: string;
  data?: any;
  configuration?: any;
}

const PropertyCard = ({
  data,
  className,
  configuration,
}: PropertyCardProps) => {
  let config_id = data?.listing_details?.unit_no?.config_id
    ? data?.listing_details?.unit_no?.config_id
    : "";
  let areaTypes: any = {
    total_usable_area: "Usable Area",
    rera_area: "Rera Area",
    built_up_area: "Build Up Area",
    carpet_area: "Carpet Area",
  };
  const isValidValue = (value: any) => {
    if (value === null || value === undefined) {
      return false;
    }
    if (typeof value === "string") {
      const trimmed = value.trim();
      return trimmed !== "" && trimmed.toLowerCase() !== "na";
    }
    return true;
  };

  const displayValue = (...values: any[]) => {
    for (const value of values) {
      if (isValidValue(value)) {
        return value;
      }
    }
    return "-";
  };

  const areaTypeRaw = data?.listing_details?.area_type;
  const normalizedAreaType = isValidValue(areaTypeRaw)
    ? (areaTypeRaw as string).toLowerCase().replace(/[\s-]+/g, "_")
    : "";
  const areaLabel =
    (normalizedAreaType && areaTypes[normalizedAreaType]) ||
    (normalizedAreaType &&
      areaTypes[
        normalizedAreaType.includes("area")
          ? normalizedAreaType
          : `${normalizedAreaType}_area`
      ]) ||
    (isValidValue(areaTypeRaw) ? areaTypeRaw : "Rera");

  const listingDetails = data?.listing_details ?? {};
  const projectAddress =
    listingDetails?.project?.locality_and_address?.address ?? {};
  const listingAddress = data?.listing_address ?? {};

  const city = displayValue(listingAddress?.city, projectAddress?.city);
  const region = displayValue(listingAddress?.region, projectAddress?.region);
  const subRegion = displayValue(
    listingAddress?.sub_region,
    listingAddress?.subregion,
    projectAddress?.sub_region
  );
  const localityDisplay = displayValue(
    listingAddress?.locality,
    projectAddress?.locality
  );
  const projectType = displayValue(listingDetails?.project_type);
  const unitType = displayValue(
    listingDetails?.unit_type,
    configuration?.config_type
  );
  const vastuEntry = displayValue(listingDetails?.entry_direction);
  const vastuExit = displayValue(listingDetails?.exit_direction);
  const view = displayValue(listingDetails?.view);
  const flooring = displayValue(
    listingDetails?.flooring?.name,
    configuration?.flooring
  );
  const bhkValue = displayValue(listingDetails?.bhk?.name);
  const balconies = displayValue(
    listingDetails?.no_of_balconies,
    configuration?.no_of_balconies
  );
  const bathrooms = displayValue(
    listingDetails?.no_of_bathrooms,
    configuration?.no_of_bathrooms
  );
  const parkings = displayValue(
    listingDetails?.no_of_parkings,
    configuration?.no_of_parkings
  );
  const lifts = displayValue(
    listingDetails?.no_of_lifts,
    listingDetails?.no_of_passenger_lifts,
    configuration?.no_of_lifts
  );
  const areaValue = displayValue(
    listingDetails?.area,
    configuration?.carpet_area
  );
  const areaDisplay = areaValue === "-" ? "-" : `${areaValue} sq. ft.`;

  return (
    <>
      <Card
        className={cn(
          "mt-3 rounded-xl px-3 shadow-md before:blur-3xl lg:h-[666px] lg:rounded-md lg:border lg:border-[#BDBDBD] lg:bg-[#FAFAF9] lg:shadow-none",
          className
        )}
      >
        <ScrollArea className="h-full w-full">
          <div className="grid grid-cols-2 gap-4 p-2 lg:grid-cols-3 lg:gap-11 lg:p-10">
            <div className="border-b border-[#BDBDBD]">
              <h3 className="mb-2 text-xs font-semibold uppercase text-[#6D6D6D]">
                City
              </h3>
              <p className="text-xs font-semibold text-[#242424] lg:text-sm">
                {city}
              </p>
            </div>
            <div className="border-b border-[#BDBDBD]">
              <h3 className="mb-2 text-xs font-semibold uppercase text-[#6D6D6D]">
                Region
              </h3>
              <p className="text-xs font-semibold text-[#242424] lg:text-sm">
                {region}
              </p>
            </div>
            <div className="border-b border-[#BDBDBD]">
              <h3 className="mb-2 text-xs font-semibold uppercase text-[#6D6D6D]">
                Sub Region
              </h3>
              <p className="text-xs font-semibold text-[#242424] lg:text-sm">
                {subRegion}
              </p>
            </div>
            <div className="border-b border-[#BDBDBD]">
              <h3 className="mb-2 text-xs font-semibold uppercase text-[#6D6D6D]">
                Locality
              </h3>
              <p className="text-xs font-semibold text-[#242424] lg:text-sm">
                {localityDisplay}
              </p>
            </div>
            <div className="border-b border-[#BDBDBD]">
              <h3 className="mb-2 text-xs font-semibold uppercase text-[#6D6D6D]">
                project Type
              </h3>
              <p className="text-xs font-semibold text-[#242424] lg:text-sm">
                {projectType}
              </p>
            </div>
            <div className="border-b border-[#BDBDBD]">
              <h3 className="mb-2 text-xs font-semibold uppercase text-[#6D6D6D]">
                Unit type
              </h3>
              <p className="text-xs font-semibold text-[#242424] lg:text-sm">
                {unitType}
              </p>
            </div>
            <div className="border-b border-[#BDBDBD]">
              <h3 className="mb-2 text-xs font-semibold uppercase text-[#6D6D6D]">
                Vastu: Entry
              </h3>
              <p className="text-xs font-semibold text-[#242424] lg:text-sm">
                {vastuEntry}
              </p>
            </div>
            <div className="border-b border-[#BDBDBD]">
              <h3 className="mb-2 text-xs font-semibold uppercase text-[#6D6D6D]">
                Vastu: Exit
              </h3>
              <p className="text-xs font-semibold text-[#242424] lg:text-sm">
                {vastuExit}
              </p>
            </div>
            <div className="border-b border-[#BDBDBD]">
              <h3 className="mb-2 text-xs font-semibold uppercase text-[#6D6D6D]">
                View
              </h3>
              <p className="text-xs font-semibold text-[#242424] lg:text-sm">
                {view}
              </p>
            </div>
            <div className="border-b border-[#BDBDBD]">
              <h3 className="mb-2 text-xs font-semibold uppercase text-[#6D6D6D]">
                Flooring
              </h3>
              <p className="text-xs font-semibold text-[#242424] lg:text-sm">
                {flooring}
              </p>
            </div>
            <div className="border-b border-[#BDBDBD]">
              <h3 className="mb-2 text-xs font-semibold uppercase text-[#6D6D6D]">
                BHK
              </h3>
              <p className="text-xs font-semibold text-[#242424] lg:text-sm">
                {bhkValue}
              </p>
            </div>
            <div className="border-b border-[#BDBDBD]">
              <h3 className="mb-2 text-xs font-semibold uppercase text-[#6D6D6D]">
                No. of Balconies
              </h3>
              <p className="text-xs font-semibold text-[#242424] lg:text-sm">
                {balconies}
              </p>
            </div>
            <div className="border-b border-[#BDBDBD]">
              <h3 className="mb-2 text-xs font-semibold uppercase text-[#6D6D6D]">
                No. of Bathrooms
              </h3>
              <p className="text-xs font-semibold text-[#242424] lg:text-sm">
                {bathrooms}
              </p>
            </div>
            <div className="border-b border-[#BDBDBD]">
              <h3 className="mb-2 text-xs font-semibold uppercase text-[#6D6D6D]">
                NO. of parkings
              </h3>
              <p className="text-xs font-semibold text-[#242424] lg:text-sm">
                {parkings}
              </p>
            </div>
            <div className="border-b border-[#BDBDBD]">
              <h3 className="mb-2 text-xs font-semibold uppercase text-[#6D6D6D]">
                No. of Lifts
              </h3>
              <p className="text-xs font-semibold text-[#242424] lg:text-sm">
                {lifts}
              </p>
            </div>
            <div className="border-b border-[#BDBDBD]">
              <h3 className="mb-2 text-xs font-semibold uppercase text-[#6D6D6D]">
                {areaLabel}
              </h3>
              <p className="text-xs font-semibold text-[#242424] lg:text-sm">
                {areaDisplay}
              </p>
            </div>
          </div>
        </ScrollArea>
      </Card>
    </>
  );
};

export default PropertyCard;
