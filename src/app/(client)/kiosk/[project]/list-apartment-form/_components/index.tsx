"use client";
import React, { useEffect, useState } from "react";
import FormProvider from "@/components/providers/FormProvider";
import ListApartmentForm from "./ListApartmentForm";
import SelectBroker from "./SelectBroker";

export default function KioskListApartment() {
  const [formStep, setFormStep] = useState<number>(0);
  const [data, setData] = useState({});

  const nextFormStep = () => setFormStep((currentStep) => currentStep + 1);
  const prevFormStep = () => setFormStep((currentStep) => currentStep - 1);

  return (
    <>
      <FormProvider>
        {formStep == 0 && (
          <ListApartmentForm formStep={formStep} nextFormStep={nextFormStep} />
        )}

        {formStep >= 1 && <SelectBroker />}
      </FormProvider>
    </>
  );
}
