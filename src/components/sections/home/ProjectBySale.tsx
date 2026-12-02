import React from 'react'
import ProjectTab from './ProjectTab'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs'
// import { useGetSaleDataQuery } from '@/lib/slice/api/homeSlice';

const ProjectBySale = () => {

  return (
    <Tabs defaultValue="by-budget" className="mx-auto w-full flex  flex-col items-center">
      <div className='w-full flex justify-center items-center px-[0.75rem]'>

    <TabsList className="flex  w-full min-w-[346.4px] max-w-[420px] md:max-w-full lg:w-[40rem] rounded-full justify-evenly h-fit gap-2 border-2 border-black bg-white p-1 py-0">
      <TabsTrigger value="by-budget" className="data-[state=active]:bg-black text-nowrap data-[state=active]:text-white py-2 my-1 text-[11px] lg:text-[14px] flex w-full rounded-full font-semibold">Budget</TabsTrigger>
      <TabsTrigger value="by-type" className="data-[state=active]:bg-black text-nowrap data-[state=active]:text-white py-2 my-1 text-[11px] lg:text-[14px] flex w-full rounded-full font-semibold">Type</TabsTrigger>
      <TabsTrigger value="by-bhk" className="data-[state=active]:bg-black text-nowrap data-[state=active]:text-white py-2 my-1 text-[11px] lg:text-[14px] flex w-full rounded-full font-semibold">BHK</TabsTrigger>
    </TabsList>
      </div>
    <TabsContent value="by-budget"  className='relative top-2'>
      <ProjectTab type="byBudget" cardType='bySaleBudget' property='sale'/>
    </TabsContent>
    <TabsContent value="by-type" className='relative top-2'>
      <ProjectTab type="byType" cardType='bySaleType' property='sale'/>
    </TabsContent>
    <TabsContent value="by-bhk" className='relative top-2'>
      <ProjectTab type="byBhk" cardType='bySaleBHK' property='sale'/>
    </TabsContent>
    </Tabs> 
  )
}

export default ProjectBySale