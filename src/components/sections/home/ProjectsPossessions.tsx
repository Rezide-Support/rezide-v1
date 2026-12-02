import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import React from 'react'
import SolutionsTab from './SolutionsTab'
import { useMediaQuery } from '@/hooks/useMediaQuery'

const ProjectsPossessions = () => {
  const isMobile=useMediaQuery('(max-width: 425px)')
  return (
    <div>
         <Tabs
                defaultValue="under-construction"
                className="mx-auto h-auto w-full flex flex-col items-center justify-center bg-transparent lg:w-auto"
              >
                  <div className='w-full flex justify-center items-center px-[2.3rem]'>
                <TabsList className="flex w-full max-w-[420px] sm:max-w-full lg:w-[40rem] rounded-full justify-evenly h-fit gap-2 border-2 border-black bg-white p-1 py-0">

                  <TabsTrigger
                    value="under-construction"
                    className="data-[state=active]:bg-black font-semibold text-nowrap sm:text-nowrap data-[state=active]:text-white py-2 my-1 text-[11px] lg:text-[14px] flex w-full rounded-full"
                  >
                    {isMobile?<span className=''>Under Const.</span> : 'Under Construction'}
                  </TabsTrigger>
                  <TabsTrigger
                    value="ready-to-move"
                    className="data-[state=active]:bg-black font-semibold text-nowrap data-[state=active]:text-white py-2 my-1 text-[11px] lg:text-[14px] flex w-full rounded-full"
                  >
                    Ready to Move
                  </TabsTrigger>
                  <TabsTrigger
                    value="new-launches"
                    className="data-[state=active]:bg-black font-semibold text-nowrap data-[state=active]:text-white py-2 my-1 text-[11px] lg:text-[14px] flex sm:flex-row flex-col w-full  rounded-full h-full"
                  >
                    New Launches
                  </TabsTrigger>
                </TabsList>
                  </div>
                  
                <TabsContent value="under-construction" className="relative w-full  top-2">

                    <SolutionsTab type="Under Construction" />
                </TabsContent>
                <TabsContent value="ready-to-move" className="relative w-full top-2">
                    <SolutionsTab type="Ready to Move"/>

                </TabsContent>
                <TabsContent value="new-launches" className="relative w-full top-2">
                    <SolutionsTab type="New Launches"/>

                </TabsContent>
                
              </Tabs>
        
    </div>
  )
}

export default ProjectsPossessions