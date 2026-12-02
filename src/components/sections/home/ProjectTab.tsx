import React, { useEffect, useRef, useState } from 'react';
import HomeProjectCard from '@/components/elements/HomeProjectCard';
import { useGetSaleDataQuery } from '@/lib/slice/api/homeSlice';
import { useIsMobile } from '@/hooks/use-mobile';
import { Swiper, SwiperRef, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/free-mode';
import { useMediaQuery } from '@/hooks/useMediaQuery';
import { Navigation, Pagination, Mousewheel, Keyboard } from 'swiper/modules';
import { Skeleton } from '@/components/ui/skeleton';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { ArrowLeft, ArrowRight, ChevronLeftCircleIcon, ChevronRightCircleIcon } from 'lucide-react';

interface ProjectTabProps {
    type?: string;
    property?: string;
    cardType?: string;
}

const ProjectTab = ({ type, property, cardType }: ProjectTabProps) => {
    const [data, setData]=useState([])
    const swiperRef = useRef<SwiperRef>(null);

    const projectCards = {
        byBudget: [
            { src: '/home/projects/sale/by-budget/scard10.png', label: 'above 10Cr', project: '1,293+' },
            { src: '/home/projects/sale/by-budget/scard11.png', label: '5-10', project: '1,293+' },
            { src: '/home/projects/sale/by-type/scard12.png', label: '3-5', project: '1,293+' },
            { src: '/home/projects/sale/by-bhk/scard19.png', label: '2-3', project: '1,293+' },
            { src: '/home/projects/sale/by-type/scard10.png', label: '1-2', project: '1,293+' },
            { src: '/home/projects/sale/by-bhk/scard20.png', label: '50l-1', project: '1,293+' },
            { src: '/home/projects/sale/by-bhk/scard18.png', label: 'Under 50 Lacs', project: '1,293+' },
        ],
        byType: [
            { src: '/home/projects/sale/by-type/scard10.png', label: 'Apartment', project: '1,293+' },
            { src: '/home/projects/sale/by-type/scard11.png', label: 'Duplex', project: '1,293+' },
            { src: '/home/projects/sale/by-type/scard12.png', label: 'Jodi', project: '1,293+' },
            { src: '/home/projects/sale/by-type/scard14.png', label: 'Pent House', project: '1,293+' },
            { src: '/home/projects/sale/by-type/scard8.png', label: 'Pent House', project: '1,293+' },
            { src: '/home/projects/sale/by-type/scard9.png', label: 'Pent House', project: '1,293+' },
        ],
        byBHK: [
            { src: '/home/projects/sale/by-bhk/scard16.png', label: '5+ BHK', project: '1,293+' },
            { src: '/home/projects/sale/by-bhk/scard17.png', label: '5 BHK', project: '1,293+' },
            { src: '/home/projects/sale/by-bhk/scard15.png', label: '4.5 BHK', project: '1,293+' },
            { src: '/home/projects/sale/by-bhk/scard19.png', label: '4 BHK', project: '1,293+' },
            { src: '/home/projects/sale/by-bhk/scard13.png', label: '3.5 BHK', project: '1,293+' },
            { src: '/home/projects/sale/by-type/scard10.png', label: '3 BHK', project: '1,293+' },
            { src: '/home/projects/sale/by-bhk/scard11.png', label: '2.5 BHK', project: '1,293+' },
            { src: '/home/projects/sale/by-bhk/scard20.png', label: '2 BHK', project: '1,293+' },
            { src: '/home/projects/sale/by-bhk/scard11.png', label: '1.5 BHK', project: '1,293+' },
            { src: '/home/projects/sale/by-bhk/scard18.png', label: '1 BHK', project: '1,293+' },
            { src: '/home/projects/sale/by-type/scard13.png', label: 'Studio', project: '1,293+' },
        ],
        byRentBudget: [
            { src: '/home/projects/sale/by-budget/scard8.png', label: 'above 10l', project: '1,293+' },
            { src: '/home/projects/sale/by-budget/scard12.png', label: '3-5', project: '1,293+' },
            { src: '/home/projects/sale/by-bhk/scard19.png', label: '2-3l', project: '1,293+' },
            { src: '/home/projects/sale/by-bhk/scard20.png', label: '1-2l', project: '1,293+' },
            { src: '/home/projects/sale/by-bhk/scard18.png', label: '50k-1l', project: '1,293+' },
            { src: '/home/projects/sale/by-bhk/scard18.png', label: 'Under 50k', project: '1,293+' },
        ],
        byRentType: [
            { src: '/home/projects/sale/by-type/scard10.png', label: 'Apartment', project: '1,293+' },
            { src: '/home/projects/sale/by-type/scard11.png', label: 'Duplex', project: '1,293+' },
            { src: '/home/projects/sale/by-type/scard12.png', label: 'Jodi', project: '1,293+' },
            { src: '/home/projects/sale/by-type/scard14.png', label: 'Pent House', project: '1,293+' },
            { src: '/home/projects/sale/by-type/scard8.png', label: 'Pent House', project: '1,293+' },
            { src: '/home/projects/sale/by-type/scard9.png', label: 'Pent House', project: '1,293+' },
        ],
        byRentBHK: [
            { src: '/home/projects/sale/by-bhk/scard16.png', label: '5+ BHK', project: '1,293+' },
            { src: '/home/projects/sale/by-bhk/scard17.png', label: '5 BHK', project: '1,293+' },
            { src: '/home/projects/sale/by-bhk/scard15.png', label: '4.5 BHK', project: '1,293+' },
            { src: '/home/projects/sale/by-bhk/scard19.png', label: '4 BHK', project: '1,293+' },
            { src: '/home/projects/sale/by-bhk/scard13.png', label: '3.5 BHK', project: '1,293+' },
            { src: '/home/projects/sale/by-type/scard10.png', label: '3 BHK', project: '1,293+' },
            { src: '/home/projects/sale/by-bhk/scard11.png', label: '2.5 BHK', project: '1,293+' },
            { src: '/home/projects/sale/by-bhk/scard20.png', label: '2 BHK', project: '1,293+' },
            { src: '/home/projects/sale/by-bhk/scard11.png', label: '1.5 BHK', project: '1,293+' },
            { src: '/home/projects/sale/by-bhk/scard18.png', label: '1 BHK', project: '1,293+' },
            { src: '/home/projects/sale/by-type/scard13.png', label: 'Studio', project: '1,293+' },
        ],
    };


    const {data: saleData, isLoading, isFetching} = useGetSaleDataQuery({
        property: property||"sale",
        subType: type
    })
    // console.log("sale data",saleData)

    const isMobile=useMediaQuery('(max-width: 700px)')
    const isDesktop=useMediaQuery('(min-width: 1440px)');
    const isMacDesktop=useMediaQuery('(min-width: 1280px) and (max-width: 1440px)');


    const getCards = () => {
        switch (cardType) {
            case "bySaleBudget":
                return projectCards.byBudget;
            case "bySaleType":
                return projectCards.byType;
            case "bySaleBHK":
                return projectCards.byBHK;
            case "byRentBudget":
                return projectCards.byRentBudget;
            case "byRentType":
                return projectCards.byRentType;
            case "byRentBHK":
                return projectCards.byRentBHK;
            default:
                return [];
        }
    };

    useEffect(() => {
        const swiperInstance = swiperRef.current?.swiper;
    
        if (swiperInstance) {
          const updateNavButtons = () => {
            let prevButton = null;
            let nextButton = null;
            if(property==="sale"){
                prevButton = document.querySelector(".custom-project-prev") as HTMLButtonElement;
                nextButton = document.querySelector(".custom-project-next") as HTMLButtonElement;
            }else{
                prevButton = document.querySelector(".custom-project-prev-rent") as HTMLButtonElement;
                nextButton = document.querySelector(".custom-project-next-rent") as HTMLButtonElement;
            }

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

        if(saleData){
            setData(saleData)
        }
      }, [isLoading, isFetching, saleData]);

    
    // console.log('data',data);
    return (
        <>
        {/* {!isMobile?( */}

            <>
                {isLoading ? (
                    <div className={'flex justify-center items-center gap-4 w-full'}>
                    {/* {Array.from({ length: isMobile ? 1 : 4  }).map((_, index) => (
                    <Skeleton className={cn("h-52 w-72 rounded-xl shadow-lg")} key={index} /> // Using Skeleton for loading state
                    ))} */}
                     <Skeleton className={cn("h-72 sm:h-52 w-[20rem]  sm:min-w-[375px] rounded-xl shadow-lg")} />
                     <Skeleton className={cn("h-80 sm:h-52  sm:min-w-[375px] rounded-xl shadow-lg sm:block hidden")} />
                     <Skeleton className={cn("h-80 sm:h-52  sm:min-w-[375px] rounded-xl shadow-lg sm:block hidden")} />
                     {/* <Skeleton className={cn("h-52 w-72 rounded-xl shadow-lg lg:block hidden")} /> */}
                    </div>
                ) : (
             <Swiper
            ref={swiperRef}
            spaceBetween={isMobile ? 0 : 10}
            slidesPerView={isMobile ? 1.3 : isDesktop||isMacDesktop ? 3 : 3}
            centeredSlides={isMobile}
            loop={isMobile}
            // loopAdditionalSlides={2}
            
            // centeredSlides={true}
            // freeMode={true}
            // cssMode={true}
            // navigation={true}
            // mousewheel={true}
            // keyboard={true}
            // grabCursor={true}
            // modules={[Pagination]}

            // modules={[FreeMode]}
            navigation={{
                nextEl: property==="sale" ? '.custom-project-next' : '.custom-project-next-rent',
                prevEl: property==="sale" ? '.custom-project-prev' : '.custom-project-prev-rent',
              }}
            // mousewheel={true}
            keyboard={true}
            modules={[ Navigation, Keyboard]}
            className={`mySwiper lg:w-full max-w-[420px] ${isDesktop ? 'sm:max-w-[1340px]':isMacDesktop ? 'sm:max-w-[1200px]':'sm:max-w-[900px]'}`}
        >
            {/* {isLoading ? (
                <div className='flex gap-4 items-center w-full justify-center'>
                <Skeleton className={cn("h-52 w-64 rounded-xl shadow-lg")}/>
                <Skeleton className={cn("h-52 w-64 rounded-xl shadow-lg")}/>
                </div>
              ) : ( */}
                <>
            {data?.map((card:any, index:any) => (
                <SwiperSlide key={index} className=" max-w-[340px] flex items-center justify-self-center sm:max-w-[30rem]">
                    <HomeProjectCard className={` ${isDesktop ? 'sm:w-auto' : isMacDesktop ? 'sm:w-auto' : 'sm:w-auto'}   `} cardType={cardType} card={getCards()[index]} data={card} isLoading={isLoading}/>
                </SwiperSlide>
            ))}
                </>
            {/* )} */}
        </Swiper>
        )}
        {!isLoading && (
            <>
        <button onClick={() => swiperRef.current?.swiper.slidePrev()}  className={`${property==='sale'?"custom-project-prev":"custom-project-prev-rent"} absolute z-20 top-1/2 -left-7 transform -translate-y-1/2 bg-gray-100 text-black border border-black p-1 rounded-full disabled:opacity-50 hidden lg:block disabled:cursor-not-allowed`}>
        <ArrowLeft size={14} />
      </button>
      <button onClick={() => swiperRef.current?.swiper.slideNext()}  className={`${property==='sale'?"custom-project-next":"custom-project-next-rent"} absolute z-20 top-1/2 -right-7 transform -translate-y-1/2 bg-gray-100 text-black border border-black p-1 rounded-full disabled:opacity-50 hidden lg:block disabled:cursor-not-allowed`}>
        <ArrowRight size={14} />
      </button>
            </>
      )}
            </>
         {/* ):(
            <div className='relative'>
            <Button onClick={scrollLeftHandler} variant="ghost" className="absolute -left-10 top-1/2 z-10" disabled={disableLeftButton}><ChevronLeftCircleIcon className='w-28 h-28' size={40}/></Button>
            <Button onClick={scrollRightHandler} variant="ghost" className="absolute -right-10 top-1/2 z-10" disabled={disableRightButton}><ChevronRightCircleIcon className='w-28 h-28' size={40}/></Button>
        <div
            ref={scrollContainerRef}
            className={`max-w-96 ${isDesktop ? 'sm:max-w-[1340px]':isMacDesktop ? 'sm:max-w-[1200px]':'sm:max-w-[760px]'}  whitespace-nowrap overflow-x-auto select-none scroll-smooth scrollbar-hide`}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
        >
            
            <div className="flex w-max space-x-1.5">
                {getCards().map((card, index) => {
                    return(
                    <div key={index} onMouseDown={handleMouseDown} onTouchStart={handleTouchStart}>
                        <HomeProjectCard className="w-80 sm:w-80" cardType={cardType} card={card} data={saleData&&saleData[index]} isLoading={isLoading}/>
                    </div>
                )})}
            </div>
        </div>
            </div>
        )}  */}
        </>
    );
}

export default ProjectTab;