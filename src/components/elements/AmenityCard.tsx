import React from "react";
import { Card, CardContent } from "../ui/card";
import Image from "next/image";

interface AmenityCardProps {
  image?: string;
  title?: string;
}

const AmenityCard = ({ image, title }: AmenityCardProps) => {
  return (
    <Card className="rounded-xl  border border-none bg-card shadow">
      <CardContent className="grid items-center justify-center gap-4 p-5 text-center">
        <Image
          src={`${image ? image : "/assets/icons/1.svg"}`}
          width={32}
          height={32}
          alt=""
          priority
          className="m-auto"
          crossOrigin="anonymous"
        />
        <p className="text-xs lg:text-sm">{`${title ? title : "CCTV"}`}</p>
      </CardContent>
    </Card>
  );
};

export default AmenityCard;
