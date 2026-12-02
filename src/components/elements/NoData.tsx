import React from "react";
import Image from "next/image";

const NoData = () => {
  return (
    <div className="m-auto flex w-1/2 justify-center">
      <Image
        src="/assets/image/empty.gif"
        alt=""
        width={500}
        height={500}
        priority
      />
    </div>
  );
};

export default NoData;
