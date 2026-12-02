import React from 'react';
import { TbLocationQuestion } from 'react-icons/tb';
import { Separator } from '../ui/separator';
import { Card } from '../ui/card';
import { IoLocationOutline } from "react-icons/io5";
import { photoBaseURL } from "@/utils/urls";
import Link from 'next/link';
import { Skeleton } from '../ui/skeleton';
import { useRouter } from 'next/navigation';

interface DeveloperCardProps {
  card: any;
  index: number;
  isLoading?: boolean;
}

const HomeDeveloperCard: React.FC<DeveloperCardProps> = ({ card, index, isLoading }) => {
  const router=useRouter();

  const handleClick=()=>{
    router.push(`/developers/${card?.developerId}`)
  }

  console.log('card',card)
  
  return (

    <>
    {isLoading ? (
      <>
    <Card className="border rounded-lg max-w-2xl p-4 md:p-6 shadow-md" key={index}>
       <div className="flex items-center justify-between">
         <div className=''>
           <Skeleton className="h-6 w-48 mb-2" />
           <Skeleton className="h-4 w-32" />
         </div>
         <Skeleton className="h-12 w-12 rounded-full" />
       </div>
       <div className="flex h-5 mt-9 items-center space-x-2.5 md:space-x-4 text-xs md:text-sm">
         <div className='flex flex-col'>
           <Skeleton className="h-3 w-16 mb-1" />
           <Skeleton className="h-4 w-10" />
         </div>
         <Separator orientation='vertical' className='h-full'/>  
         <div className='flex flex-col'>
           <Skeleton className="h-3 w-20 mb-1" />
           <Skeleton className="h-4 w-10" />
        </div>
         <Separator orientation='vertical'/>   
         <div className='flex flex-col'>
           <Skeleton className="h-3 w-20 mb-1" />
           <Skeleton className="h-4 w-10" />
         </div>
         <Separator orientation='vertical'/>
         <div className='flex flex-col'>
           <Skeleton className="h-3 w-20 mb-1" />
           <Skeleton className="h-4 w-10" />
         </div>
       </div>
     </Card>
  </>):(<>
  
      <Card onClick={handleClick} className="border rounded-lg max-w-2xl p-4 md:p-6 shadow-md" key={index}>
      <div className="flex items-center justify-between">
        <div className=''>
          <Link href={`/developers/${card?.developerId}`} target='_blank'>
          <h2 className="text-md md:text-xl truncate max-w-64 font-semibold">{card?.developerName}</h2>
          </Link>
          <div className='flex gap-0.5 items-center text-xs md:text-sm'>
            <IoLocationOutline className='text-gray-600'/>
            <p className="text-gray-600">{card?.location?.city+","+card?.location?.state}</p>
          </div>
        </div>
        <div className='h-12 w-12'>
        <img src={`${photoBaseURL}${card?.developerLogo}`} alt={`${card?.developerName} logo`} className=" object-cover mr-4" />
        </div>
      </div>
      <div className="flex h-5 mt-9 items-center space-x-2.5 md:space-x-4 text-xs md:text-sm">
        
          <div className='flex flex-col'>
            <span className="text-gray-600 text-xs">Experience</span> 
            <span className="font-semibold ">{card?.experience}</span>
          </div>
          <Separator orientation='vertical' className='h-full'/>  
          <div className='flex flex-col'>
            <span className="text-gray-600 text-xs">Ready to Move</span> 
            <span className="font-semibold ">{card?.readyToMove}</span>
          </div>
          <Separator orientation='vertical'/>   
          <div className='flex flex-col'>
            <span className="text-gray-600 text-xs  ">Under Const.</span> 
            <span className="font-semibold ">{card?.underConstruction}</span>
          </div>
          <Separator orientation='vertical'/>
          <div className='flex flex-col'>
            <span className="text-gray-600 text-xs">New Launches</span> 
            <span className="font-semibold ">{card?.newLaunches}</span>
          </div>
        
      </div>
    </Card>
  </>)}
    </>
  );
};

export default HomeDeveloperCard;