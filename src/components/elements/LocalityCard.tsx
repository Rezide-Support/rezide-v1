import React from "react";
import LocalityCardProjectDetails from "@/components/elements/LocalityCardProjectDetails";

interface LocalityCardProps {
  className?: string;
  data?: any;
}

const LocalityCard = ({ data, className }: LocalityCardProps) => {
  const localityData =
    data?.listing_details?.project?.locality_and_address ?? null;
  const projectId = data?.listing_details?.project?._id;

  if (!localityData || !projectId) {
    return null;
  }

  return (
    <LocalityCardProjectDetails
      className={className}
      data={localityData}
      projectId={projectId}
    />
  );
};

export default LocalityCard;
