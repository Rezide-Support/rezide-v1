import React from "react";
import "@/assets/css/offer.css";
import OfferView from "@/components/sections/offer/offer-view";

export default async function page({ params }: { params: Promise<{ id: string }> }) {
  return (
    <>
      <OfferView params={await params} />
    </>
  );
}
