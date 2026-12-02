import UnitFeatures from "@/components/kiosk/UnitFeatures";
import React, { Suspense } from "react";

const page = () => {
  return (
      <Suspense>
        <UnitFeatures />
      </Suspense>
  );
};

export default page;