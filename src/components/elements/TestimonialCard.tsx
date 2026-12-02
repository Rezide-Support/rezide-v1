import Image from "next/image";
import React from "react";

const TestimonialCard = () => {
  return (
    <>
      <div className="pb-10 pt-10">
        <h3 className="mb-10 ml-4 flex items-center justify-center text-xl font-medium text-[#242424] md:text-center md:text-2xl">
          “Having all my business in one place makes my job so much easier to
          do”
        </h3>
        <div className="flex items-center justify-center gap-4">
          <Image
            src={"/assets/image/customer.png"}
            width={60}
            height={60}
            alt=""
            priority
          />
          <p className="text-sm font-normal text-[#242424] md:text-base">
            Akhil Bisht, Manager at ABC Brokers
          </p>
        </div>
      </div>
    </>
  );
};

export default TestimonialCard;
