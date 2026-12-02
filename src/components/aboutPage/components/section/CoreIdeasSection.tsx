import React from "react";
import Section from "../Section";
import CoreIdea from "../CoreIdea";

const CoreIdeasSection = () => {
  return (
    <Section
      className="justify-stretch bg-[#F5F5F8] lg:justify-center"
      id="two"
    >
      <div className="flex flex-col px-5 py-5 md:p-20 justify-center items-center">
        <div>
          <h1 className="mb-10 text-center block sm:hidden text-4xl font-bold md:text-4xl text-black lg:text-6xl">
            Core Principles
          </h1>
          <h1 className="mb-10 text-center hidden sm:block text-4xl font-bold md:text-4xl text-black lg:text-6xl">
            Our Core Principles
          </h1>
          <div className="grid grow flex-row flex-nowrap gap-5 lg:grid lg:grid-cols-2">
            <CoreIdea
              title="FUNDAMENTALLY SUPERIOR"
              desc={
                <>
                 A solution not <strong>incrementally better</strong>, but <strong>fundamentally superior</strong> 
                </>
              }
              descDesktop={
                <>
                  We have adopted the first principal approach to solve the challenges of the broken home buying and renting journey, which has led us to create a solution that is not <strong>incrementally better</strong> but <strong>fundamentally superior</strong>.
                </>
              }
            />
            <CoreIdea
              title="DATA ACCURACY"
              desc={
                <>
                  <strong>Comprehensive</strong> and <strong>accurate</strong> information, which customers can rely on
                </>
              }
              descDesktop={
                <>
                  <p className="mb-2">
                  We address the critical issue of <strong>inaccurate</strong> and <strong>outdated</strong> data on property	
                    portals with <strong>deeply researched</strong> and <strong>dynamically updated</strong> information. We are 
                    obsessed about showcasing information, which our customers can rely upon.

                  </p>
                </>
              }
            />
            <CoreIdea
              title="GENUINE AVAILABILITY"
              desc={
                <>
                 <strong>Unique listings</strong>, connected to underlying property with auto <strong>delisting</strong>

                </>
              }
              descDesktop={
                <>
                  <p className="mb-2">
                  Each listing on our platform is connected to an <strong>underlying</strong> property unit, 
                  ensuring <strong>uniqueness</strong>. With <strong>process automation</strong> to delist every sold/rented listing, ensures that clients are provided only <strong>genuine available properties</strong>.
                  </p>
                </>
              }
            />
            <CoreIdea
              title="SEAMLESS JOURNEY"
              desc={
                <>
                  Deliver an <strong>automated, primarily digital</strong> experience to customers 
                </>
              }
              descDesktop={
                <>
                  <p className="mb-2">
                  An <strong>efficient online search and discovery</strong> through multiple touchpoints, tools to eliminate and shortlist properties digitally, <strong>scheduling property visits</strong>, capturing <strong>visit feedback</strong> to <strong>making an offer</strong> all done with a few clicks.
                  </p>
                </>
              }
            />
          </div>
        </div>
      </div>
    </Section>
  );
};

export default CoreIdeasSection;
