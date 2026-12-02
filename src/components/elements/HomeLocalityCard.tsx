import React from 'react'
import { Card } from '../ui/card'
import { Separator } from '../ui/separator'
import { Button } from '../ui/button'
import { Skeleton } from '../ui/skeleton'
import { cn } from '@/lib/utils'
import { ArrowRightIcon, ChevronRight } from 'lucide-react'
import { useRouter } from 'next/navigation'

const HomeLocalityCard = ({data,index,isLoading,className}:{data:any,index:number,isLoading:boolean,className?:string}) => {
  const router = useRouter();
  const image=`https://api.rezide.in/v1/admin/file/upload/${data?.media[0]?.url}`
//   console.log(data)
  return (
    <>
    {isLoading ? (
        <Skeleton className={cn("h-52 sm:w-72 rounded-xl shadow-lg")} /> // Using Skeleton for loading state
      ):(
    <Card  className={`sm:w-[19.5rem] relative h-fit  m-1.5 cursor-pointer overflow-hidden shadow-sm border border-gray-400 ${className}`}>
    {/* <div className='w-full flex flex-col items-center sm:items-start sm:justify-start justify-center'>

                   <div className="absolute text-center sm:text-left w-full sm:left-4 top-3 ">

                   <h1 className=' text-lg font-semibold'>{data?.period}</h1>
                   <p className=' text-sm'>{data?.totalProjects}</p>
                   </div>
                   <img
                       src={card.image}
                       alt={`card ${index + 1}`}
                       className="w-56 h-56  object-cover absolute sm:left-4 bottom-2 object-center "
                   />
    </div> */}
    <div className='w-full flex flex-col gap-3 justify-start items-start p-3'>
        <div onClick={()=>router.push(`/locality/${data?._id}`)} className='w-full h-52 sm:h-64'>
        <img
                       src={image}
                       alt={`card ${index + 1}`}
                       className="w-full h-52 sm:h-64 object-cover rounded-lg"
                   />
        
        </div>

    </div>
        <div  className=' w-full px-3'>
            <h1 onClick={()=>router.push(`/locality/${data?._id}`)} className=' text-sm sm:text-lg font-semibold'>{data?.locality}</h1>
        <div className='border-b-2 border-gray-200 border-dashed w-full px-3 pb-2'/>
        </div>
    <div className="flex flex-col px-3 pb-1 w-full">
        <Button onClick={()=>router.push(`/projects/all?searchQuery=${data?.locality}`)} className='w-full flex justify-between py-5 px-0 font-semibold items-center  hover:bg-transparent' variant={'ghost'}>{data?.totalProjects} {data?.totalProjects===1?'Project':'Projects'} <ChevronRight className='w-1 h-1'/></Button>
        <Separator/>
        <Button onClick={()=>router.push(`/find-property/sale?searchQuery=${data?.locality}`)} className='w-full flex justify-between py-5 px-0 font-semibold items-center hover:bg-transparent' variant={'ghost'}>{data?.totalPropertiesForSale||0} Sale {data?.totalPropertiesForSale===1?'Property':'Properties'} <ChevronRight className='w-1 h-1'/></Button>
        <Separator/>
        <Button onClick={()=>router.push(`/find-property/rent?searchQuery=${data?.locality}`)} className='w-full flex justify-between py-5 px-0 font-semibold items-center  hover:bg-transparent' variant={'ghost'}>{data?.totalPropertiesForRent||0} Rental {data?.totalPropertiesForRent===1?'Property':'Properties'} <ChevronRight className='w-1 h-1'/></Button>

    </div>


</Card>
    )}
    </>
  )
}

export default HomeLocalityCard