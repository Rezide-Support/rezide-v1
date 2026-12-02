import React, { useEffect, useRef, useState } from 'react';
import HomeProjectCard from '@/components/elements/HomeProjectCard';
import { useGetBudgetDataQuery } from '@/lib/slice/api/homeSlice';
import { useIsMobile } from '@/hooks/use-mobile';
import { Swiper, SwiperSlide, SwiperRef } from 'swiper/react';
import 'swiper/css/navigation';
import 'swiper/css';
import 'swiper/css/free-mode';
import { useSelector } from 'react-redux';
import { Navigation, Pagination, Mousewheel, Keyboard } from 'swiper/modules';
import { Skeleton } from '@/components/ui/skeleton';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { ArrowLeft, ArrowRight, ChevronLeft, ChevronLeftCircleIcon, ChevronRight, ChevronRightCircleIcon } from 'lucide-react';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import { useMediaQuery } from '@/hooks/useMediaQuery';

const images = [
  { src: '/home/projects/budget/ultra.png', label: 'Utra Luxury', description: '10Cr. or above', project: '1,293+'},
  { src: '/home/projects/budget/bcard3.png', label: 'Super Premium', description: '10Cr. or above', project: '1,293+'},
  { src: '/home/projects/budget/bcard4.png', label: 'Premium', description: '5Cr. - 10Cr.', project: '1,293+'},
  { src: '/home/projects/budget/bcard5.png', label: 'Luxury', description: '2Cr. - 5Cr.', project: '1,293+'},
  { src: '/home/projects/budget/bcard2.png', label: 'Mid Segment', description: '1Cr. - 2Cr.', project: '1,293+'},
  { src: '/home/projects/budget/bcard1.png', label: 'Affordable', description: 'Up to 1Cr.', project: '1,293+'},
];

const ProjectByBudget = () => {
    // const scrollContainerRef = useRef<HTMLDivElement>(null);
    // const [isDragging, setIsDragging] = useState(false);
    // const [startX, setStartX] = useState(0);
    // const [scrollLeft, setScrollLeft] = useState(0);
    // const [isHoldingCard, setIsHoldingCard] = useState(false);
    const location=useSelector((state:any)=>state.location.location);
    const swiperRef = useRef<SwiperRef>(null);
    const isMobile=useMediaQuery('(max-width: 700px)')
    const isDesktop=useMediaQuery('(min-width: 1440px)');
    const isMacDesktop=useMediaQuery('(min-width: 1024px) and (max-width: 1440px)');

    // const handleMouseDown = (e: React.MouseEvent) => {
    //     setIsHoldingCard(true);
    //     setIsDragging(true);
    //     setStartX(e.pageX);
    //     setScrollLeft(scrollContainerRef.current?.scrollLeft || 0);
    // };

    // const handleMouseMove = (e: React.MouseEvent) => {
    //     if (!isDragging || !isHoldingCard) return;
    //     e.preventDefault();
    //     const deltaX = e.pageX - startX;
    //     if (scrollContainerRef.current) {
    //         scrollContainerRef.current.scrollLeft = scrollLeft - deltaX;
    //     }
    // };

    // const handleMouseUp = () => {
    //     setIsDragging(false);
    //     setIsHoldingCard(false);
    // };

    // const handleTouchStart = (e: React.TouchEvent) => {
    //     if (e.touches.length === 1) {
    //         setIsHoldingCard(true);
    //         setStartX(e.touches[0].pageX);
    //         setScrollLeft(scrollContainerRef.current?.scrollLeft || 0);
    //     }
    // };

    // const handleTouchMove = (e: React.TouchEvent) => {
    //     if (!isHoldingCard) return;
    //     e.preventDefault();
    //     const deltaX = e.touches[0].pageX - startX;
    //     if (scrollContainerRef.current) {
    //         scrollContainerRef.current.scrollLeft = scrollLeft - deltaX;
    //     }
    // };

    // const handleTouchEnd = () => {
    //     setIsHoldingCard(false);
    // };
    const { data: budgetData, isLoading } = useGetBudgetDataQuery({
        location: location,
    });

    // const isMobile = useIsMobile();

    // const scrollLeftHandler = () => {
    //     if (scrollContainerRef.current) {
    //         scrollContainerRef.current.scrollLeft -= 300; // Adjust scroll amount as needed
    //     }
    // };

    // const scrollRightHandler = () => {
    //     if (scrollContainerRef.current) {
    //         scrollContainerRef.current.scrollLeft += 300; // Adjust scroll amount as needed
    //     }
    // };

    useEffect(() => {
        const swiperInstance = swiperRef.current?.swiper;
    
        if (swiperInstance) {
          const updateNavButtons = () => {
            const prevButton = document.querySelector(".custom-prev") as HTMLButtonElement;
            const nextButton = document.querySelector(".custom-next") as HTMLButtonElement;

            if (prevButton) {
                prevButton.disabled = swiperInstance.isBeginning;
            }
            if (nextButton) {
                nextButton.disabled = swiperInstance.isEnd;
            }
          };
    
          // Update buttons on slide change
          swiperInstance.on("slideChange", updateNavButtons);
          updateNavButtons(); // Initial check
        }
      }, [isLoading]);

    return (
        <>
            <Swiper
            ref={swiperRef}
            spaceBetween={isMobile ? 0 : 10}
            slidesPerView={isMobile ? 1.15 : isDesktop||isMacDesktop ? 3 : 3}
            centeredSlides={isMobile ? true : false}
            freeMode={false}
            loop={isMobile? true:false}
            // cssMode={true}
            navigation={{
                nextEl: '.custom-next',
                prevEl: '.custom-prev',
              }}
            // mousewheel={true}
            keyboard={true}
            // grabCursor={true}
            modules={[Pagination, Navigation, Keyboard]}
            className={`mySwiper w-full sm:min-w-full ${isDesktop ? 'sm:max-w-[1340px]':isMacDesktop ? 'sm:max-w-[1160px]':'sm:max-w-[680px]'} max-w-[420px] whitespace-nowrap flex justify-center items-center gap-2 select-none scrollbar-hide`}
            >
            {/* <button onClick={() => swiperRef.current?.swiper.slideNext()}>next</button> */}
            {isLoading ? (
                <div className='flex gap-4 items-center justify-center'>
                {/* {Array.from({ length: isMobile ? 1 : 4  }).map((_, index) => ( */}
                <Skeleton className={cn("h-96 sm:h-[32rem] w-[20rem] sm:min-w-fit sm:max-w-[27rem] rounded-xl shadow-lg")} /> 
                <Skeleton className={cn("h-96 sm:h-[32rem] w-[20rem] sm:min-w-fit sm:max-w-[27rem] rounded-xl shadow-lg sm:block hidden")} /> 
                <Skeleton className={cn("h-96 sm:h-[32rem] w-[20rem] sm:min-w-fit sm:max-w-[27rem] rounded-xl shadow-lg sm:block hidden")} /> 
                {/* <Skeleton className={cn("h-52 w-64 rounded-xl shadow-lg lg:block  hidden")} />  */}
                {/* ))} */}
                </div>
              ) : (
                <>
            {budgetData?.map((card:any, index:any) => (
                <SwiperSlide key={index} >
                    <HomeProjectCard card={images[index]} className={`${isDesktop ? 'sm:w-auto' : isMacDesktop ? 'sm:w-auto' : 'sm:w-[13rem]'}`} cardType='BudgetCard' data={card} isLoading={isLoading} />
                </SwiperSlide>
            ))}
            </>
            )}
            {/* <button onClick={() => swiperRef.current?.swiper.slidePrev()}>previous</button> */}
        </Swiper>
            
        {!isLoading && (
            <>
                <button className="custom-prev absolute z-20 top-1/2 -left-[1.50rem] transform -translate-y-1/2 bg-gray-100 text-black border border-black p-1 rounded-full disabled:opacity-50 hidden lg:block disabled:cursor-not-allowed" onClick={() => swiperRef.current?.swiper.slidePrev()}>
                    <ArrowLeft size={14} />
                </button>
                <button className="custom-next absolute z-20 top-1/2 -right-[1.50rem] transform -translate-y-1/2 bg-gray-100 text-black border border-black p-1 rounded-full disabled:opacity-50 hidden lg:block disabled:cursor-not-allowed" onClick={() => swiperRef.current?.swiper.slideNext()}>
                    <ArrowRight size={14} />
                </button>
            </>
        )}
        </>
    );
}

export default ProjectByBudget;