import React from 'react'
import Section from '../Section';
import { Separator } from '@/components/ui/separator';
import Image from 'next/image';
import { Icon } from '@/components/elements/Icon';

const WhoWeAreSection = () => {
  return (
    <Section className="" id="one">
      <div className=" flex-row flex-nowrap items-center gap-5 py-10 flex md:py-10 lg:py-0">
        <div className="hidden grow basis-1 items-center md:block">
          <div>
            <div className="px-0 md:px-10 lg:px-20">
              <div className="group relative">
                <div className="absolute bottom-0 left-0 right-0 top-0 z-50 bg-[rgb(0,0,0,0.4)] group-hover:bg-transparent group-hover:shadow-lg"></div>
                <figure>
                  <Image
                    src="/about/comming-soon.jpg"
                    alt="video"
                    width={250}
                    height={250}
                    className="h-[300px] w-full object-cover"
                    priority
                  />
                </figure>
                <div className="flex justify-center">
                  {" "}
                  <Icon
                    name="LuLoader"
                    className="h-10 w-10 stroke-[#fff]"
                  />
                </div>
              </div>
              {/* <video className="h-[376px] w-full" controls>
                <source
                  src="https://www.shutterstock.com/shutterstock/videos/1107618543/preview/stock-footage-lawyer-or-real-estate-agent-make-consultation-for-client-mature-latin-business-man-and-european.webm"
                  type="video/webm"
                />
              </video> */}
            </div>
          </div>
        </div>
        <Separator orientation="vertical" className="bg-[#222222]" />
        <div className="grow basis-1 py-10 md:py-0">
          <div className="px-5 md:px-10 lg:px-24">
            <h1 className="mb-4 text-4xl text-white font-bold md:text-4xl lg:text-6xl">
              Who We Are
            </h1>
            <div className="text-base text-[#999999]">
              {/* <p className="mb-4">
                Rezide Solutions is a real estate technology company founded in
                Dec 2023, with the <span className='text-white font-semibold'>vision</span> to create an <span className='text-white font-semibold'>ecosystem </span>
                where a customer’s <span className='text-white font-semibold'>real estate journey </span> from <span className='text-white font-semibold'>search</span> to
                <span className='text-white font-semibold'> transaction</span> is primarily digital, supported on ground with local
                advisory support to make it <span className='text-white font-semibold'>seamless</span>, <span className='text-white font-semibold'>intelligent</span> and <span className='text-white font-semibold'>efficient</span>.
              </p>
              <p className="mb-4">
                Our solution <span className='text-white font-semibold'>empowers</span> the real estate realtor with <span className='text-white font-semibold'>easy-to-use
                technology tools</span>, enabling him to deliver a fundamentally
                <span className='text-white font-semibold'> superior experience</span> to homeowners and home seekers.
              </p>
              <p className="mb-4">
                We are <span className='text-white font-semibold'>re-imagining</span> the residential real estate marketplace
                construct, with the <span className='text-white font-semibold'>mission</span> to provide <span className='text-white font-semibold'>easy to find</span> property
                information, displaying <span className='text-white font-semibold'>100% unique</span> listings with <span className='text-white font-semibold'>accurate </span>
                details.
              </p> */}
              <p className='mb-4'>Rezide Solutions was founded in Dec 2023, with the vision to make home buying and renting <strong>seamless</strong> and <strong>efficient</strong>.</p> 
              <p className='mb-4'>Unlike most technology solutions, looking to <strong>eliminate</strong> or <strong>replace</strong> the real estate realtor, we are a realtor-centric platform, <strong>empowering</strong> the realtors.</p>
              <p className='mb-4'>We believe that a <strong>professional</strong> and <strong>empowered</strong> realtor adds great value to a home transaction, as technology and human touch combine to create a <strong>seamless</strong> and <strong>efficient</strong> home buying and renting experience for customers.</p>


            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}

export default WhoWeAreSection