import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import React from 'react'
import SolutionsTab from './SolutionsTab'

const OurSolutions = () => {
  return (
    <div>
         <Tabs
                defaultValue="broker-solutions"
                className="mx-auto h-auto w-full flex flex-col items-center justify-center bg-transparent px-5 py-2  lg:w-auto"
              >
                <TabsList className="flex w-full min-w-[346.4px] max-w-[420px] sm:max-w-full lg:w-[40rem] rounded-full justify-evenly h-fit gap-2 border-2 border-black bg-white p-1 py-0">
                  <TabsTrigger
                    value="broker-solutions"
                    className="data-[state=active]:bg-black font-semibold text-wrap data-[state=active]:text-white py-2 my-1 text-[11px] lg:text-[14px] flex w-full rounded-full"
                  >
                    Realtor <span className='sm:block hidden pl-1'>Services</span> 
                  </TabsTrigger>
                  <TabsTrigger
                    value="home-seek-solutions"
                    className="data-[state=active]:bg-black font-semibold text-nowrap data-[state=active]:text-white py-2 my-1 h-full text-[11px] lg:text-[14px] flex w-full rounded-full "
                  >
                    <div className="text-nowrap">Home  Seeker</div> <span className='sm:block hidden pl-1'>Services</span> 
                  </TabsTrigger>
                  <TabsTrigger
                    value="home-owner-solutions"
                    className="data-[state=active]:bg-black font-semibold text-wrap data-[state=active]:text-white py-2 my-1 text-[11px] lg:text-[14px] flex gap-1 sm:flex-row flex-col w-full rounded-full "
                  >
                    <span className="text-nowrap">Home  Owner</span> <span className='sm:block hidden'>Services</span> 
                  </TabsTrigger>
                  
                </TabsList>
                <TabsContent value="broker-solutions" className="relative top-2">

                    <SolutionsTab type="broker"/>
                </TabsContent>
                <TabsContent value="home-seek-solutions" className="relative top-2">
                    <SolutionsTab type="homeSeek"/>

                </TabsContent>
                <TabsContent value="home-owner-solutions" className="relative top-2">
                    <SolutionsTab type="homeOwner"/>

                </TabsContent>
                
              </Tabs>
        
    </div>
  )
}

export default OurSolutions