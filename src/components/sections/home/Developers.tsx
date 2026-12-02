import React, { useRef, useState } from 'react';
import HomeDeveloperCard from '@/components/elements/HomeDeveloperCard';
import { useGetDevelopersDataQuery } from '@/lib/slice/api/homeSlice';
import { useSelector } from 'react-redux';

const developers = [
  {
    name: 'Oberoi Realty Ltd.',
    location: 'Mumbai, Maharashtra',
    logo: '/home/dev/image.png',
    experience: '12 Years',
    readyToMove: 120,
    underConstruction: 120,
    newLaunches: 120,
  },
  {
    name: 'Oberoi Realty Ltd.',
    location: 'Mumbai, Maharashtra',
    logo: '/home/dev/image.png',
    experience: '12 Years',
    readyToMove: 120,
    underConstruction: 120,
    newLaunches: 120,
  },
  {
    name: 'Oberoi Realty Ltd.',
    location: 'Mumbai, Maharashtra',
    logo: '/home/dev/image.png',
    experience: '12 Years',
    readyToMove: 120,
    underConstruction: 120,
    newLaunches: 120,
  },
  {
    name: 'Oberoi Realty Ltd.',
    location: 'Mumbai, Maharashtra',
    logo: '/home/dev/image.png',
    experience: '12 Years',
    readyToMove: 120,
    underConstruction: 120,
    newLaunches: 120,
  },
];

const Developers = () => {
    const scrollContainerRef = useRef<HTMLDivElement>(null);
    const [isDragging, setIsDragging] = useState(false);
    const [startX, setStartX] = useState(0);
    const [scrollLeft, setScrollLeft] = useState(0);
    const [isHoldingCard, setIsHoldingCard] = useState(false);
    const location=useSelector((state: any) => state.location.location)

    const {data: developersData, isLoading: developersLoading} = useGetDevelopersDataQuery({location: location})
    // console.log('developersData',developersData)

    const handleMouseDown = (e: React.MouseEvent) => {
        setIsHoldingCard(true);
        setIsDragging(true);
        setStartX(e.pageX);
        setScrollLeft(scrollContainerRef.current?.scrollLeft || 0);
    };

    const handleMouseMove = (e: React.MouseEvent) => {
        if (!isDragging || !isHoldingCard) return;
        e.preventDefault();
        const deltaX = e.pageX - startX;
        if (scrollContainerRef.current) {
            scrollContainerRef.current.scrollLeft = scrollLeft - deltaX;
        }
    };

    const handleMouseUp = () => {
        setIsDragging(false);
        setIsHoldingCard(false);
    };

    const handleTouchStart = (e: React.TouchEvent) => {
        if (e.touches.length === 1) {
            setIsHoldingCard(true);
            setStartX(e.touches[0].pageX);
            setScrollLeft(scrollContainerRef.current?.scrollLeft || 0);
        }
    };

    const handleTouchMove = (e: React.TouchEvent) => {
        if (!isHoldingCard) return;
        e.preventDefault();
        const deltaX = e.touches[0].pageX - startX;
        if (scrollContainerRef.current) {
            scrollContainerRef.current.scrollLeft = scrollLeft - deltaX;
        }
    };

    const handleTouchEnd = () => {
        setIsHoldingCard(false);
    };

    return (
        <div
            ref={scrollContainerRef}
            className="max-w-96 sm:max-w-[1340px] whitespace-nowrap overflow-x-auto select-none scrollbar-hide"
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
        >
            <div className="flex w-max space-x-3 mb-10">
                {developersData && developersData?.map((card:any, index:any) => (
                    <div key={index} onMouseDown={handleMouseDown} onTouchStart={handleTouchStart}>
                        <HomeDeveloperCard card={card} index={index} isLoading={developersLoading} />
                    </div>
                ))}
            </div>
        </div>
    );
}

export default Developers;