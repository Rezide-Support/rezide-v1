"use client";
import React, { useEffect, useState } from "react";
import FormProvider from "@/components/providers/FormProvider";
import LookingForApartmentForm from "./LookingForApartmentForm";
import KioskSelectBroker from "../../select-broker/page";

export default function KioskLookingForApartmentForm() {
  const [formStep, setFormStep] = useState<number>(0);
  const [data, setData] = useState({});

  const nextFormStep = () => setFormStep((currentStep) => currentStep + 1);
  const prevFormStep = () => setFormStep((currentStep) => currentStep - 1);

  return (
    <>
      {/* Heading */}
      <div className="flex flex-col items-center justify-center">
        <h1 className="mb-4 text-5xl font-bold leading-normal text-white">
          {formStep === 0 && "Enter your requirements"}
          {formStep === 1 && "Tap to Select broker"}
        </h1>
        {/* <h2 className="mt-4 flex items-center text-4xl font-semibold leading-normal text-white opacity-75">
                    {
                        formStep === 0 && "Fill details below and a broker will get in touch with you."
                    }
                    {
                        formStep === 1 && "Select broker you would like to assist you."
                    }
                </h2> */}
      </div>

      {/* Form */}
      <div className="mt-12 flex-1 rounded-3xl bg-black px-2">
        <FormProvider>
          {formStep == 0 && (
            <LookingForApartmentForm
              formStep={formStep}
              nextFormStep={nextFormStep}
            />
          )}

          {formStep >= 1 && <KioskSelectBroker />}
        </FormProvider>
      </div>
    </>
  );
}
