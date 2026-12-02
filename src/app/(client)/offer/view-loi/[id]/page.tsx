import React from "react";
import "@/assets/css/offer.css";
import OfferViewLOI from "@/components/sections/offer/offer-view-loi";

export default async function page({ params }: { params: Promise<{ id: string }> }) {
  return (
    <>
      <OfferViewLOI params={await params} />
    </>
  );
}
