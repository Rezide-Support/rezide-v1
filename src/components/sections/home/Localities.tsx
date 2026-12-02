import React, { useEffect, useRef, useState } from 'react';
import HomeProjectCard from '@/components/elements/HomeProjectCard';
import { useSelector } from 'react-redux';
import { useGetLocalitiesDataQuery } from '@/lib/slice/api/homeSlice';
import HomeLocalityCard from '@/components/elements/HomeLocalityCard';
import { useIsMobile } from '@/hooks/use-mobile';
import { Swiper, SwiperRef, SwiperSlide } from 'swiper/react';
import { Keyboard, Mousewheel, Navigation, Pagination } from 'swiper/modules';
import SwiperCore from 'swiper/core';
import 'swiper/css';
import 'swiper/css/pagination';
import { Skeleton } from '@/components/ui/skeleton';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { ArrowLeft, ArrowRight, ChevronLeftCircleIcon, ChevronRightCircleIcon } from 'lucide-react';
import { useMediaQuery } from '@/hooks/useMediaQuery';


const images = [
  { src: '/home/localities/lcard1.png', label: 'Jogeshwari East', description: '14 Projects | 123 Listings'},
  { src: '/home/localities/lcard2.png', label: 'Andheri East', description: '14 Projects | 123 Listings'},
  { src: '/home/localities/lcard3.png', label: 'DN Nagar', description: '14 Projects | 123 Listings'},
  { src: '/home/localities/lcard3.png', label: 'DN Nagar', description: '14 Projects | 123 Listings'},
  { src: '/home/localities/lcard3.png', label: 'DN Nagar', description: '14 Projects | 123 Listings'},
];

const Localities = () => {
SwiperCore.use([Pagination]);
    const swiperRef = useRef<SwiperRef>(null);
    const scrollContainerRef = useRef<HTMLDivElement>(null);
    const [isDragging, setIsDragging] = useState(false);
    const [startX, setStartX] = useState(0);
    const [scrollLeft, setScrollLeft] = useState(0);
    const [isHoldingCard, setIsHoldingCard] = useState(false);
    const [disableLeftButton, setDisableLeftButton] = useState(true);
    const [disableRightButton, setDisableRightButton] = useState(true); 
    const isMobile=useMediaQuery('(max-width: 700px)');
    const isDesktop=useMediaQuery('(min-width: 1440px)');
    const isMacDesktop=useMediaQuery('(min-width: 1024px) and (max-width: 1440px)');

    const location=useSelector((state: any) => state.location.location); // Get location from Redux store
    const {data: localitiesData, isLoading: localitiesLoading} = useGetLocalitiesDataQuery({location});
    const localityData=localitiesData;
    

    useEffect(() => {
        const swiperInstance = swiperRef.current?.swiper;
    
        if (swiperInstance) {
          const updateNavButtons = () => {
            const prevButton = document.querySelector(".custom-locality-prev") as HTMLButtonElement;
            const nextButton = document.querySelector(".custom-locality-next") as HTMLButtonElement;

            if (prevButton) {
                prevButton.disabled = swiperInstance.isBeginning ;
            }
            if (nextButton) {
                nextButton.disabled = swiperInstance.isEnd;
            }
          };
    
          // Update buttons on slide change
          swiperInstance.on("slideChange", updateNavButtons);
          updateNavButtons(); // Initial check
        }
      }, [localitiesLoading, localityData]);


    return (
        <>
        {/* {!isMobile ? ( */}
            <>
            <Swiper
            ref={swiperRef}
            spaceBetween={isMobile ? 0 : 10}
            slidesPerView={isMobile ? 1.15 : isDesktop||isMacDesktop ? 3 : 3}
            centeredSlides={isMobile ? true : false}
            loop={isMobile?true:false}
            // freeMode={true}
            // cssMode={true}
            navigation={{
                nextEl: '.custom-locality-next',
                prevEl: '.custom-locality-prev',
            }}
            // mousewheel={true}
            keyboard={true}
            // grabCursor={true}
            // pagination={isMobile && {
            //     clickable: true,
            //     "dynamicBullets": true
            // }}
            modules={[Navigation, Keyboard]}
            className={`mySwiper w-full sm:min-w-full max-w-[420px] ${isDesktop ? 'sm:max-w-[1340px]':isMacDesktop ? 'sm:max-w-[1200px]':'sm:max-w-[690px]'}`}
        >
            {localitiesLoading ? (
                <div className='flex gap-4 items-center w-full justify-center'>
                {/* {Array.from({ length: isMobile ? 1 : 4  }).map((_, index) => ( */}
                <Skeleton className={cn("h-96 w-[20rem] sm:min-w-[25rem] rounded-xl shadow-lg p-4 ")} > 
                    <Skeleton className={cn("h-52 w-full rounded-xl shadow-lg ")} />
                    <div className='flex flex-col gap-7 relative top-10'>
                        <Skeleton className={cn("h-4 w-full")} />
                        <Skeleton className={cn("h-4 w-full")} />
                        <Skeleton className={cn("h-4 w-full")} />
                    </div>

                </Skeleton>
                <Skeleton className={cn("h-96 w-[20rem] sm:min-w-[25rem] rounded-xl shadow-lg p-4 sm:block hidden")} > 
                    <Skeleton className={cn("h-52 w-full rounded-xl shadow-lg ")} />
                    <div className='flex flex-col gap-7 relative top-10'>
                        <Skeleton className={cn("h-4 w-full")} />
                        <Skeleton className={cn("h-4 w-full")} />
                        <Skeleton className={cn("h-4 w-full")} />
                    </div>

                </Skeleton>
                <Skeleton className={cn("h-96 w-[20rem] sm:min-w-[25rem] rounded-xl shadow-lg p-4 sm:block hidden")} > 
                    <Skeleton className={cn("h-52 w-full rounded-xl shadow-lg ")} />
                    <div className='flex flex-col gap-7 relative top-10'>
                        <Skeleton className={cn("h-4 w-full")} />
                        <Skeleton className={cn("h-4 w-full")} />
                        <Skeleton className={cn("h-4 w-full")} />
                    </div>
                </Skeleton>
                {/* ))} */}
                </div>
              ) : (
                <>
            {localityData && localityData.map((locality: any, index: any) => (
                <SwiperSlide key={index} className={`px-[0.110rem] sm:px-0 sm:max-w-[30rem] mb-4 ${isDesktop ? 'sm:mx-0':isMacDesktop ? 'sm:mx-0':'sm:mx-0'}`}>
                    <HomeLocalityCard className={`${isDesktop ? 'sm:w-auto' : isMacDesktop ? 'sm:w-auto' : 'sm:w-[13.5rem]'}   `} index={index} data={locality} isLoading={localitiesLoading} />
                </SwiperSlide>
            ))}
                </>
                )}
        </Swiper>

        {!localitiesLoading && (
            <>
        <button onClick={() => swiperRef.current?.swiper.slidePrev()} className="custom-locality-prev absolute z-20 top-1/2 -left-[1.70rem] transform -translate-y-1/2 bg-gray-100 text-black border border-black p-1 rounded-full disabled:opacity-50 hidden lg:block disabled:cursor-not-allowed">
        <ArrowLeft size={14} />
      </button>
      <button onClick={() => swiperRef.current?.swiper.slideNext()} className="custom-locality-next absolute z-20 top-1/2 -right-[1.70rem] transform -translate-y-1/2 bg-gray-100 text-black border border-black p-1 rounded-full disabled:opacity-50 hidden lg:block disabled:cursor-not-allowed">
        <ArrowRight size={14} />
      </button>
      </>
        )}

            </>
         {/* ) : (
            <div className='relative'>
            <Button onClick={scrollLeftHandler} variant="ghost" className="absolute -left-10 top-1/2 z-10" disabled={disableLeftButton}><ChevronLeftCircleIcon className='w-28 h-28' size={40}/></Button>
            <Button onClick={scrollRightHandler} variant="ghost" className="absolute -right-10 top-1/2 z-10" disabled={disableRightButton}><ChevronRightCircleIcon className='w-28 h-28' size={40}/></Button>
            <div
                ref={scrollContainerRef}
                className="max-w-96 sm:max-w-[1340px] whitespace-nowrap overflow-x-auto select-none scroll-smooth scrollbar-hide"
                onMouseMove={handleMouseMove}
                onMouseUp={handleMouseUp}
                onMouseLeave={handleMouseUp}
                onTouchMove={handleTouchMove}
                onTouchEnd={handleTouchEnd}
            >
                <div className="flex w-max space-x-1.5">
                    {localityData && localityData.map((locality: any, index: any) => (
                        <div key={index} onMouseDown={handleMouseDown} onTouchStart={handleTouchStart}>
                            <HomeLocalityCard index={index} data={locality} isLoading={localitiesLoading} key={index}/>
                        </div>
                    ))}
                </div>
            </div>
            </div>
        )}  */}
        </>
    );
}

export default Localities;