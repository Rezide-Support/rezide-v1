import React, { useEffect, useState } from "react";
import {
  Carousel,
  CarouselApi,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { ProjectCard } from "../elements/ProjectCard";
import Autoplay from "embla-carousel-autoplay";
import { ProjectFullWidthCard } from "../elements/ProjectFullWidthCard";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import dayjs from "dayjs";
import { currencyFormatWithCommas } from "@/utils/currencyFormat";

interface CarouselProjectSimilarProps {
  data?: any;
  availables?: any;
}

export function CarouselSimilarProject({
  data,
  availables,
}: CarouselProjectSimilarProps) {
  const [slideIndex, setSlideIndex] = useState<number>(1);
  const [api, setApi] = useState<CarouselApi>();
  const projects = data ? data : "";
  const plugin = React.useRef(
    Autoplay({ delay: 2000, stopOnInteraction: true })
  );
  const isMobile = useMediaQuery("(max-width: 430px)");

  useEffect(() => {
    if (!api) return;

    api.on("scroll", () => {
      if (api.selectedScrollSnap() + 1 !== slideIndex) {
        setSlideIndex(api.selectedScrollSnap() + 1);
      }
    });
  }, [api])
  return (
    <>
      <div className="lg:block">
        <Carousel
          opts={{
            align: "center",
          }}
          className="w-full"
          setApi={setApi}
        >
          <CarouselContent>
            {projects &&
              projects.length > 0 &&
              projects.map((item: any, index: number) => {
                const project = item.data.project||0;
                const towers = item.data.towers || 0;
                const no_of_units = towers ? towers.map((tower: any) => tower?.units?.length||0).reduce((acc: number, value: number) => acc + value, 0):0;
                const amenities = project.amenities && project.amenities.length > 0 ? (project.amenities.length > 2 ? `${project.amenities[0]}, ${project.amenities[1]} +${project.amenities.length - 2}` : `${project.amenities[0]}, ${project.amenities[1]}`) : "N/A";

                // BHK
                const bhk = project.price_range && project.price_range.length > 0 ? project.price_range.map((price: any) => price.name).reduce((acc: string, value: string, index: number) => acc + value.split(" BHK")[0] + (index < project.price_range.length - 1 ? ", " : " BHK"), "") : "N/A";

                // Area
                const areaMax = project.price_range && project.price_range.length > 0 ? Math.max(...project.price_range.map((price: any) => price.maxArea_search)) : 0;
                const areaMin = project.price_range && project.price_range.length > 0 ? Math.min(...project.price_range.map((price: any) => price.minArea_search)) : 0;

                // Sale
                const saleMax = project.price_range && project.price_range.length > 0 ? Math.max(...project.price_range.map((price: any) => price.saleMax_search)) : 0;
                const saleMin = project.price_range && project.price_range.length > 0 ? Math.min(...project.price_range.map((price: any) => price.saleMin_search)) : 0;

                // Rent
                const rentMax = project.price_range && project.price_range.length > 0 ? Math.max(...project.price_range.map((price: any) => price.rentalMax_search)) : 0;
                const rentMin = project.price_range && project.price_range.length > 0 ? Math.min(...project.price_range.map((price: any) => price.rentalMin_search)) : 0;

                return <CarouselItem key={index}>
                  {/* <ProjectCard
                        projectID={item?.data?.project?._id}
                        show={true}
                      /> */}
                  <ProjectFullWidthCard projectData={{
                    rspf_range:'',
                    developer_id: "",
                    _id: project._id,
                    project_name: project.general_information.project_name,
                    locality: project.locality_and_address.address.locality,
                    sub_region: project.locality_and_address.address.sub_region,
                    tower_count: towers.length,
                    sale_range: saleMax > 0 && saleMin > 0 ? `${currencyFormatWithCommas(saleMin)} - ${currencyFormatWithCommas(saleMax)}` : "",
                    rent_range: rentMax > 0 && rentMin > 0 ? `${currencyFormatWithCommas(rentMin)} - ${currencyFormatWithCommas(rentMax)}` : "",
                    acres: project.general_information.acres + " Acre",
                    no_of_units,
                    bhk,
                    area: areaMax > 0 || areaMin > 0 ? `${areaMin} - ${areaMax} sqft.` : "N/A",
                    status: dayjs(project.general_information.launch_date).isBefore(dayjs()) ? "Ready To Move" : "Under Construction",
                    possession: project.general_information.completion_date,
                    rera_id: "",
                    logo: project.general_information.logo,
                    developer_name: "",
                    amenities,
                    images: project.media.images,
                    amenities_image: project.media.amenities,
                  }} />
                </CarouselItem>
              })}
          </CarouselContent>
          {projects && projects.length > 1 && (
            <>
              <CarouselPrevious className="hidden md:flex" />
              <CarouselNext className="hidden md:flex" />
            </>
          )}
          {
            isMobile && data && data.length > 0 && (
              <div className="w-full flex justify-center items-center my-2">
                <div className="bg-black py-1 px-4 rounded-full inline-block">
                  <p className="text-white text-xs">{slideIndex} / {data.length}</p>
                </div>
              </div>
            )
          }
        </Carousel>
      </div>
    </>
  );
}
