import React, { useRef, useState, useEffect } from 'react';
import { cardImages } from '@/data/GetData';
import HomePossessionCard from '@/components/elements/HomePossessionCard';
import HomeSolutionsCard from '@/components/elements/HomeSolutionsCard';
import { useGetPossessionDataQuery } from '@/lib/slice/api/homeSlice';
import { types } from 'util';
import { useIsMobile } from '@/hooks/use-mobile';
import { Swiper, SwiperRef, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/free-mode';
import { useSelector } from 'react-redux';
import { useMediaQuery } from '@/hooks/useMediaQuery';
import { Navigation, Pagination, Mousewheel, Keyboard, FreeMode } from 'swiper/modules';
import { Skeleton } from '@/components/ui/skeleton';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { ArrowLeft, ArrowRight, ChevronLeftCircleIcon, ChevronRightCircleIcon } from 'lucide-react';


interface SolutionsTabProps {
    type?: string;
}

// Define the type for broker card items
type BrokerCard = {
  image: string;
  title: string;
  background: string;
  description?: string;
  imageStyle: string;
  footerBackground: string;
};

const SolutionsTab = ({ type }: SolutionsTabProps) => {
    const location=useSelector((state:any)=>state.location.location);
    const swiperRef = useRef<SwiperRef>(null);
    const isMobile=useMediaQuery('(max-width: 700px)')
    const isDesktop=useMediaQuery('(min-width: 1440px)');
    const isMacDesktop=useMediaQuery('(min-width: 1280px) and (max-width: 1440px)');
    const [data, setData]=useState([])
    const [solutionData, setSolutionData]=useState<any|null>();
    // const [brokerData, setBrokerData] = useState<BrokerCard[]>([]);
    const [isButtonVisible, setButtonVisible]=useState(false)
    const [isNextDisabled, setIsNextDisabled]=useState(false);
    const [isPrevDisabled, setIsPrevDisabled]=useState(false);
    const swiperInstance = swiperRef.current?.swiper;

    

    // console.log(type) 
    const { data: possessionData, isLoading, isFetching } = useGetPossessionDataQuery({
        ...(type === "Under Construction" || type === "Ready to Move" || type === "New Launches" ? { status: type } : {status: 'Under Construction'}),
    });

    // console.log(possessionData);;
    
    useEffect(() => {
        // console.log('carddta',cardData)
    
        if (swiperInstance) {
          const updateNavButtons = () => {

            // const slidesPerView = Number(swiperInstance.params.slidesPerView);
            // if (prevButton) {
            //     prevButton.disabled = swiperInstance.isBeginning;
            //     setIsPrevDisabled(swiperInstance.isBeginning);
            // }
            // if (nextButton) {
            //     nextButton.disabled = swiperInstance.isEnd;
            //     setIsNextDisabled(swiperInstance.isEnd);
            // }
            // if (swiperInstance.isBeginning) {
            //     prevSolButton.disabled = swiperInstance.isBeginning;
            //     setIsPrevDisabled(swiperInstance.isBeginning);
            // }
            // if (nextSolButton) {
            //     nextSolButton.disabled = swiperInstance.isEnd;
            //     setIsNextDisabled(swiperInstance.isEnd);
            // }
            setIsPrevDisabled(swiperInstance.isBeginning);
            setIsNextDisabled(swiperInstance.isEnd);
          };
          
    
          // Update buttons on slide change
          swiperInstance.on("slideChange", updateNavButtons);
          swiperInstance.on("reachEnd", updateNavButtons);
          swiperInstance.on("reachBeginning", updateNavButtons);
          updateNavButtons(); // Initial check
        }
      }, [isLoading, possessionData, swiperInstance]);

      useEffect(()=>{
        if(possessionData){
            setData(possessionData)
        }

        if(cardImages){
            setSolutionData(cardImages)
        }

        // if(isMobile){
        //     setBrokerData(cardImages.broker)

        // }else{
        //     setBrokerData(cardImages.broker.slice(0,2));

        // }

        if(!isLoading && (type==='Under Construction'||type==='Ready to Move'||type==='broker'||type==='homeSeek'||type==='homeOwner')){
            setButtonVisible(true)
        }

      },[isFetching, cardImages, type, isNextDisabled, isPrevDisabled, setIsNextDisabled, setIsPrevDisabled])

      const slidePerView= type==="Under Construction"||type==="Ready to Move"||type==="New Launches" ? 1.3 : 1.3;
      const inDesktopSlidePerView= type==="Under Construction"||type==="Ready to Move"||type==="New Launches" ? 4 : type==='broker'||type==='homeSeek'||type==='homeOwner'?2:4;
    //   const loaderCount=isMobile ? 1 : 4;

    return (
        <>
        {/* {!isMobile?( */}
            <>
            {/* {type === "broker" || type === "homeSeek" || type === "homeOwner" ? (
                <div>
                <div className='max-w-96 sm:max-w-[1500px] grid grid-cols-2 place-content-center gap-3  h-full w-full sm:flex sm:items-center sm:justify-center sm:gap-3 sm:flex-wrap'>
                {type === "broker" &&
                    cardImages.broker.map((card, index) => (
                        <div key={index}  className="">
                            <HomeSolutionsCard card={card} index={index} />
                        </div>
                    ))}
                {type === "homeSeek" &&
                    cardImages.homeSeeker.map((card, index) => (
                        <div key={index} className="">
                            <HomeSolutionsCard card={card} index={index} />
                        </div>
                    ))}
                {type === "homeOwner" &&
                    cardImages.homeOwner.map((card, index) => (
                        <div key={index} className="">
                            <HomeSolutionsCard card={card} index={index} />
                        </div>
                    ))}
                </div>
                </div>
            ):( */}
            <>
            {isLoading ? (
                <div className={`flex justify-center items-center gap-4 w-full ${isMacDesktop&&'px-10'} `}>
                    {type==='broker'?(
                        <>
                <Skeleton className={`h-[21rem] w-full min-w-80 sm:w-[562px] sm:min-w-[562px] sm:h-[23rem] ${isMacDesktop&&'sm:min-w-[560px] sm:h-[23rem]'} rounded-xl shadow-lg`} />
                <Skeleton className={`h-[21rem] w-full min-w-80 sm:w-[562px] sm:min-w-[562px] sm:h-[23rem] ${isMacDesktop&&'sm:min-w-[560px] sm:h-[23rem]'} rounded-xl shadow-lg hidden sm:block`} />

                        </>

                    ):(
                        <>
                <Skeleton className={`${type==="Under Construction"||type==="Ready to Move"||type==="New Launches" ? 'lg:h-[23rem] h-[384px]  w-full min-w-[315px] sm:min-w-fit max-w-72 sm:w-52 lg:w-[17rem]' : 'h-[21rem] w-full min-w-80 lg:h-80 sm:min-w-fit sm:max-w-[17rem] sm:w-52 lg:w-[17rem]'} rounded-xl shadow-lg`} />
                <Skeleton className={`${type==="Under Construction"||type==="Ready to Move"||type==="New Launches" ? 'lg:h-[23rem] h-[384px]  w-full min-w-[315px] sm:min-w-fit max-w-72 sm:w-52 lg:w-[17rem]' : 'h-[21rem] w-full min-w-80 lg:h-80 sm:min-w-fit sm:max-w-[17rem] sm:w-52 lg:w-[17rem]'} rounded-xl shadow-lg hidden sm:block`} />
                <Skeleton className={`${type==="Under Construction"||type==="Ready to Move"||type==="New Launches" ? 'lg:h-[23rem] h-[384px]  w-full min-w-[315px] sm:min-w-fit max-w-72 sm:w-52 lg:w-[17rem]' : 'h-[21rem] w-full min-w-80 lg:h-80 sm:min-w-fit sm:max-w-[17rem] sm:w-52 lg:w-[17rem]'} rounded-xl shadow-lg hidden sm:block`} />
                <Skeleton className={`${type==="Under Construction"||type==="Ready to Move"||type==="New Launches" ? 'lg:h-[23rem] h-[384px]  w-full min-w-[315px] sm:min-w-fit max-w-72 sm:w-52 lg:w-[17rem]' : 'h-[21rem] w-full min-w-80 lg:h-80 sm:min-w-fit sm:max-w-[17rem] sm:w-52 lg:w-[17rem]'} rounded-xl shadow-lg hidden lg:block`} />
                        </>

                    )}
                    
                
                </div>
            ) : (
                <>
            <Swiper
            ref={swiperRef}
            spaceBetween={type==="Under Construction"||type==="Ready to Move"||type==="New Launches" ? 6 : 15}
            slidesPerView={isMobile ? slidePerView : isDesktop||isMacDesktop ? inDesktopSlidePerView : 3}
            centeredSlides={isMobile ? true : false}
            loop={isMobile?true:false}
            freeMode={false}
            navigation={{
                nextEl:type==='broker'?'.custom-solution-next':'.custom-possession-next',
                prevEl:type==='broker'?'.custom-solution-prev':'.custom-possession-prev',
              }}
            modules={[Navigation]}
            className={`mySwiper ${type==="Under Construction"||type==="Ready to Move"||type==="New Launches" ? 'max-w-[420px]' : 'max-w-[420px]'} ${isDesktop ? 'sm:max-w-[1340px]':isMacDesktop ? 'sm:max-w-[1160px]':'sm:max-w-[950px]'}   w-full sm:min-w-full`}
        >

{type === "Under Construction" &&
                     (
                        <>
                        {/* {isLoading ? ( */}
                            {/* <div className='flex gap-4 items-center w-full justify-center'>
                            {Array.from({ length: isMobile ? 1 : 3  }).map((_, index) => (
                            <Skeleton className={cn("h-80 w-[30rem] rounded-xl shadow-lg")} key={index} /> // Using Skeleton for loading state
                            ))}
                            </div>
                          ) : ( */}
                            <>
                    {data?.map((possession:any, index:any) => (
                        <SwiperSlide key={index} className=" sm:min-w-[27rem]  lg:min-w-64  pr-1.5 sm:px-0 justify-self-center">
                            <HomePossessionCard className={`${isDesktop ? 'sm:w-[19.2rem]' : isMacDesktop ? 'sm:w-[17rem]' : 'md:w-[16rem] lg:w-auto'}`} card={cardImages.underConstruction[index]} cardType='under-construction' data={possession} isLoading={isLoading} index={index} />
                        </SwiperSlide>
                    ))}
                    </>
                          {/* )} */}
                        </>
                     )}  
                {type === "Ready to Move" && (
                    <>
                    {/* {isLoading ? (
                        <div className='flex gap-4 items-center w-full justify-center'>
                        {Array.from({ length: isMobile ? 1 : 4  }).map((_, index) => (
                        <Skeleton className={cn("h-80 w-[30rem] rounded-xl shadow-lg")} key={index} /> // Using Skeleton for loading state
                        ))}
                        </div>
                    ) : ( */}
                        <>
                    {data?.map((possession:any, index:any) => (
                        <SwiperSlide key={index} className="  min-w-64 sm:max-w-[30rem] lg:min-w-64 pr-1.5 sm:px-0">
                            <HomePossessionCard className={`${isDesktop ? 'sm:w-[19.2rem]' : isMacDesktop ? 'sm:w-[17rem]' : 'md:w-[16rem] lg:w-auto'}`} card={cardImages.readyToMove[index]} cardType='ready-to-move' data={possession} isLoading={isLoading} index={index} />
                        </SwiperSlide>
                    ))}
                    </>
                {/* )} */}
                </>
                )}
                {type === "New Launches" &&
                    (
                        <>
                        {/* {isLoading ? (
                            <div className='flex gap-4 items-center w-full justify-center'>
                        {Array.from({ length: isMobile ? 1 : 4  }).map((_, index) => (
                        <Skeleton className={cn("h-80 w-[30rem] rounded-xl shadow-lg")} key={index} /> // Using Skeleton for loading state
                        ))}
                        </div>
                          ) : ( */}
                            <>
                        {data?.map((possession:any, index:any) => (
                            <SwiperSlide key={index} className="sm:max-w-[30rem] lg:min-w-64 pr-1.5 sm:px-0">
                                <HomePossessionCard className={`${isDesktop ? 'sm:w-[19.2rem]' : isMacDesktop ? 'sm:w-[17rem]' : 'md:w-[16rem] lg:w-auto'}`} card={cardImages.newLaunches[index]} cardType='new-launches' data={possession} isLoading={isLoading} index={index} />
                            </SwiperSlide>
                        ))}
                        </>
                    {/* )} */}
                    </>
                    )}
                {type === "broker" &&
                    (
                        <>
                        {/* {isLoading ? (
                            <div className='flex gap-4 items-center w-full justify-center'>
                            {Array.from({ length: isMobile ? 1 : 2  }).map((_, index) => (
                            <Skeleton className={cn("h-56 w-64 rounded-xl shadow-lg")} key={index} /> // Using Skeleton for loading state
                            ))}
                            </div>
                             // Using Skeleton for loading state
                          ) : ( */}
                            <>
                        {/* {Array.isArray(cardData) ? ( */}
                            {solutionData?.broker?.map((card:any, index:number) => (
                                // <div className='w-full'>

                                <SwiperSlide key={index} className=" sm:min-w-fit sm:px-1.5 mb-2">
                                    <HomeSolutionsCard type='broker' className={`${isDesktop ? 'sm:w-[19.2rem]' : isMacDesktop ? 'sm:w-[17rem]' : 'md:w-[16rem] lg:w-auto'}`} card={card} index={index} />
                                </SwiperSlide>
                                // </div>
                            ))}
                        {/* ) : (
                            <div>No cards available</div>
                        )} */}
                        </>
                    {/* )} */}
                    </>
                    )}
                {type === "homeSeek" &&
                    (
                        <>
                        {/* {isLoading ? (
                            <div className='flex gap-4 items-center w-full justify-center'>
                            {Array.from({ length: isMobile ? 1 : 2  }).map((_, index) => (
                            <Skeleton className={cn("h-56 w-64 rounded-xl shadow-lg")} key={index} /> // Using Skeleton for loading state
                            ))}
                            </div>
                          ) : ( */}
                            <>
                            {cardImages?.homeSeeker?.map((card:any, index:number) => (
                            <SwiperSlide key={index} className="sm:min-w-fit sm:px-1.5 mb-2">
                                <HomeSolutionsCard type='broker' className={`${isDesktop ? 'sm:w-[19.2rem]' : isMacDesktop ? 'sm:w-[17rem]' : 'md:w-[16rem] lg:w-auto'}`} card={card} index={index} />
                            </SwiperSlide>
                        ))}
                        </>
                    {/* )} */}
                    </>
                    )}
                {type === "homeOwner" &&
                    (
                        <>
                        {/* {isLoading ? (
                            <div className='flex gap-4 items-center w-full justify-center'>
                            {Array.from({ length: isMobile ? 1 : 2  }).map((_, index) => (
                            <Skeleton className={cn("h-56 w-64 rounded-xl shadow-lg")} key={index} /> // Using Skeleton for loading state
                            ))}
                            </div>
                          ) : ( */}
                            <>
                            { solutionData?.homeOwner?.map((card:any, index:any) => (
                            <SwiperSlide key={index} className=" sm:min-w-fit sm:px-1.5 mb-2">
                                <HomeSolutionsCard type='broker' className={`${isDesktop ? 'sm:w-[19.2rem]' : isMacDesktop ? 'sm:w-[17rem]' : 'md:w-[16rem] lg:w-auto'}`} card={card} index={index} />
                            </SwiperSlide>
                        ))}
                        </>
                    {/* )} */}
                    </>
                    )}
                
        </Swiper>
        </>
            )}
        {isButtonVisible && (
            <>
        <button onClick={() => swiperRef.current?.swiper.slidePrev()} className={`${type==='broker'||type==='homeSeek'||type==='homeOwner'?'.custom-solution-prev':'.custom-possession-prev'} absolute z-20 top-1/2 -left-[1.50rem] transform -translate-y-1/2 bg-gray-100 text-black border border-black p-1 rounded-full disabled:opacity-50 hidden lg:block disabled:cursor-not-allowed`} disabled={isPrevDisabled}>
        <ArrowLeft size={14} />
      </button>
      <button onClick={() => swiperRef.current?.swiper.slideNext()} className={`${type==='broker'||type==='homeSeek'||type==='homeOwner'?'.custom-solution-next':'.custom-possession-next'} absolute z-20 top-1/2 -right-[1.50rem] transform -translate-y-1/2 bg-gray-100 text-black border border-black p-1 rounded-full disabled:opacity-50 hidden lg:block disabled:cursor-not-allowed`} disabled={isNextDisabled}>
        <ArrowRight size={14} />
      </button>
      </>
        )}
            </>
            {/* )} */}

            </>
         {/* ):(
            <div className='relative'>
                {type === "Under Construction" &&
                <>
                <Button onClick={scrollLeftHandler} variant="ghost" className="absolute -left-10 top-1/2 z-10" disabled={disableLeftButton}><ChevronLeftCircleIcon className='w-28 h-28' size={40}/></Button>
                <Button onClick={scrollRightHandler} variant="ghost" className="absolute -right-10 top-1/2 z-10" disabled={disableRightButton||false}><ChevronRightCircleIcon className='w-28 h-28' size={40}/></Button>
                </>
}
        <div
            ref={scrollContainerRef}
            className={`max-w-96 ${isDesktop ? 'sm:max-w-[1340px]':isMacDesktop ? 'sm:max-w-[1200px]':'sm:max-w-[760px]'}  whitespace-nowrap overflow-x-auto select-none scrollbar-hide`}
            style={{ scrollBehavior: 'smooth', WebkitOverflowScrolling: 'touch' }}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
        >
            <div className="flex w-max space-x-2 px-4">
                {type === "Under Construction" &&
                    possessionData?.map((possession:any, index:any) => (
                        <div key={index} onMouseDown={handleMouseDown} onTouchStart={handleTouchStart}>
                            <HomePossessionCard card={cardImages.underConstruction[index]} cardType='under-construction' data={possession} isLoading={isLoading} index={index} />
                        </div>
                    ))}
                {type === "Ready to Move" &&
                    possessionData?.map((possession:any, index:any) => (
                        <div key={index} onMouseDown={handleMouseDown} onTouchStart={handleTouchStart}>
                            <HomePossessionCard card={cardImages.readyToMove[index]} cardType='ready-to-move' data={possession} isLoading={isLoading} index={index} />
                        </div>
                    ))}
                {type === "New Launches" &&
                    possessionData?.map((possession:any, index:any) => (
                        <div key={index}onMouseDown={handleMouseDown} onTouchStart={handleTouchStart}>
                            <HomePossessionCard card={cardImages.newLaunches[index]} cardType='new-launches' data={possession} isLoading={isLoading} index={index} />
                        </div>
                    ))}
                {type === "broker" &&
                    cardImages.broker.map((card, index) => (
                        <div key={index} onMouseDown={handleMouseDown} className='' onTouchStart={handleTouchStart}>
                            <HomeSolutionsCard card={card} index={index} />
                        </div>
                    ))}
                {type === "homeSeek" &&
                    cardImages.homeSeeker.map((card, index) => (
                        <div key={index}onMouseDown={handleMouseDown} className='' onTouchStart={handleTouchStart}>
                            <HomeSolutionsCard card={card} index={index} />
                        </div>
                    ))}
                {type === "homeOwner" &&
                    cardImages.homeOwner.map((card, index) => (
                        <div key={index}onMouseDown={handleMouseDown} className='' onTouchStart={handleTouchStart}>
                            <HomeSolutionsCard card={card} index={index} />
                        </div>
                    ))}
            </div>
        </div>
            </div>
        )}  */}
        </>
    );
};

export default SolutionsTab;
