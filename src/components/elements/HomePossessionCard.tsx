import React from 'react'
import { Card } from '../ui/card'
import { useRouter } from 'next/navigation';
import { Skeleton } from '../ui/skeleton';
import { cn } from '@/lib/utils';
import { useMediaQuery } from '@/hooks/useMediaQuery';

const HomePossessionCard = ({card,cardType, data,isLoading, index,className}: {card: any, cardType?: string, data: any, isLoading?: boolean, index: number,className?:string}) => {
  const router=useRouter();
  const currentYear = new Date().getFullYear();
  const getProjectUCCategory = () => {
    const possessionYear = data?.possessionYear;
    const parsedYear =
      typeof possessionYear === 'number' ? possessionYear : Number(possessionYear);

    if (!Number.isNaN(parsedYear)) {
      const diff = parsedYear - currentYear;
      if (diff <= 0) return 'Current Year';
      if (diff === 1) return 'Next Year';
      if (diff === 2) return 'Year After Next';
      if (diff === 3) return 'In Three Years';
      return 'Beyond Three Years';
    }

    return 'Beyond Three Years';
  };
  const projectUCValue = encodeURIComponent(getProjectUCCategory());

  const getReadyToMoveCategory = () => {
    const periodText = (data?.period || '').toLowerCase();
    const startYear = data?.startYear;
    const endYear = data?.endYear;

    if (
      periodText.includes('1 year or less') ||
      (startYear === 0 && endYear === 1)
    ) {
      return '< 1 Year';
    }
    if (
      periodText.includes('1-3 years') ||
      (startYear === 1 && endYear === 3)
    ) {
      return '1 to 3 Years';
    }
    if (
      periodText.includes('3-5 years') ||
      (startYear === 3 && endYear === 5)
    ) {
      return '3 to 5 Years';
    }
    if (
      periodText.includes('5-10 years') ||
      (startYear === 5 && endYear === 10)
    ) {
      return '5 to 10 Years';
    }
    if (
      periodText.includes('10-20 years') ||
      (startYear === 10 && endYear === 20)
    ) {
      return '10 to 20 Years';
    }
    if (
      periodText.includes('20+') ||
      (startYear === 20 && (endYear === null || endYear === undefined))
    ) {
      return '20+ Years';
    }

    return '< 1 Year';
  };
  const readyToMoveValue = encodeURIComponent(getReadyToMoveCategory());

  const isSmallLaptop=useMediaQuery('(min-width:1024px) and (max-width:1300px)')

  const handleClick=()=>{
    switch(cardType){
      case 'under-construction':
        router.push(`/projects/all?project_uc=${projectUCValue}&project_age=Under+Construction`)
        break;
      case 'ready-to-move':
        router.push(`/projects/all?project_rtm=${readyToMoveValue}&project_age=Ready+To+Move`)
        break;
      case 'new-launches':
        router.push(`/projects/all?project_uc=${encodeURIComponent(data?.period || '')}&project_age=New+Launch`)
        break;
    }
  }

  // console.log('isLoading', isLoading)


  return (
    <>
    
      {isLoading ? (
        <Skeleton className={cn("h-80 w-64 rounded-xl shadow-lg")} /> // Using Skeleton for loading state
      ) : (
    <Card onClick={handleClick} className={`sm:w-[20rem] relative h-96  sm:m-2 overflow-hidden shadow-sm cursor-pointer ${card?.background} ${className}`}>
      <div className='w-full flex flex-col items-center sm:items-start sm:justify-start justify-center'>

                     <div className="px-4 py-2 md:p-2 lg:px-[1.2rem] lg:py-2 text-left w-full">

                     <h1 className={` ${isSmallLaptop?'text-[16.8px]':'text-lg'} font-semibold text-wrap`}>{data?.period}</h1>
                     <p className=' text-sm'>{data?.totalProjects}</p>
                     </div>
                     <img
                         src={card?.image}
                         alt={`card ${index + 1}`}
                         className=" h-80  object-cover absolute sm:left-0 lg:left-50% w-full bottom-2 object-center "
                     />
      </div>
                  </Card>
      )}
  </>
  )
}

export default HomePossessionCard
