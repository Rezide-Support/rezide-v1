import React from 'react'
import Section from './Section';
import { ClientSlider } from './ClientSlider';

const ClientSpeakSection = () => {
  return (
    <Section className="bg-[#F5F5F8]" id="four">
      <div className="flex flex-col px-5 py-20 md:p-20 justify-center items-center">
        <div>
          <h1 className="mb-10 text-center text-4xl font-bold md:text-4xl text-black lg:text-6xl">
            Clients Speak
          </h1>
          <div className="flex flex-row flex-nowrap gap-5 px-10">
            <ClientSlider />
          </div>
        </div>
      </div>
    </Section>
  );
}

export default ClientSpeakSection