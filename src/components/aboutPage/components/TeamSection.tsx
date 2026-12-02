import { FooterOne } from "@/components/layout/Footer";
import React from "react";
import Section from "./Section";
import { TeamSlider } from "./TeamSlider";

const TeamSection = () => {
  return (
    <Section className="bg-[#000000]" id="five">
      <div className="flex flex-col px-5 py-5 md:p-20 items-center justify-center">
        <div>
          <div>
            <h1 className="mb-10 text-center text-4xl font-bold md:text-4xl text-white lg:text-6xl">
              The Team
            </h1>
            <div className="flex grow flex-row flex-nowrap gap-5 px-10">
              <TeamSlider />
            </div>
          </div>
          {/* <div className="mt-5 lg:mt-20">
            <FooterOne />
          </div> */}
        </div>
      </div>
    </Section>
  );
};

export default TeamSection;
