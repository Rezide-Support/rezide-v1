import React from "react";
import Image from "next/image";

import {
  Carousel,
  CarouselApi,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { cn } from "@/lib/utils";
import { Button } from "../ui/button";
import { Icon } from "../elements/Icon";
import {
  useAddShortlistMutation,
  useGetShortlistedQuery,
} from "@/lib/slice/api/listingApiSlice";
import { useAppSelector } from "@/lib/hooks";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { toast } from "sonner";
import { DrawerMenu } from "../elements/DrawerMenu";
import { ShareCard } from "../elements/ShareCard";

type PropType = {
  data?: any;
  slides: any;
  options?: any;
  listingId?: string;
};

const CarouselProjectDetailsMobile: React.FC<PropType> = (props) => {
  const { data, slides, options, listingId } = props;
  const [api, setApi] = React.useState<CarouselApi>();
  const [thumbApi, setThumbApi] = React.useState<CarouselApi>();
  const [current, setCurrent] = React.useState(0);
  const [count, setCount] = React.useState(0);
  const { push, refresh } = useRouter();
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const { userInfo } = useAppSelector((state) => state.auth);

  const {
    data: shortlisted,
    isLoading: isShortlistLoading,
    refetch: refetchShortlist,
  } = useGetShortlistedQuery(`${userInfo?.data?.id}`, {
    skip: !userInfo?.data,
    refetchOnMountOrArgChange: userInfo?.data,
  });
  [];

  const isShortlisted = shortlisted?.result?.shortlist?.some(
    (item: Record<string, any>) => {
      if (pathname.includes("project")) {
        return item?.project_id === data?._id;
      } else {
        return item?.listing_id === data?._id;
      }
    }
  );

  const [isPending, startTransition] = React.useTransition();
  const [shortlist, addShortlist] = React.useOptimistic(
    isShortlisted || false,
    (state, newValue) => {
      return newValue;
    }
  );

  const [toggleShortlist, { isLoading: isShortlisting }] =
    useAddShortlistMutation();

  const handleShortlist = async (shortlist: boolean) => {
    try {
      addShortlist(shortlist);

      // await new Promise((resolve) => setTimeout(resolve, 2000));

      if (userInfo?.data) {
        const args = new URLSearchParams();
        args.set("listing_id", data?._id);
        args.set("action", isShortlisted ? "remove" : "add");
        args.set(
          "type",
          pathname.includes("project")
            ? "project"
            : pathname.includes("sale")
              ? "sale"
              : "rent"
        );
        const url = `${userInfo?.data?.id}?${args.toString()}`;
        const res = await toggleShortlist(url);

        if ("data" in res && res?.data?.status === "success") {
          if (isShortlisted) {
            toast.success("Removed from shortlist");
          } else {
            toast.success("Shortlisted successfully");
          }
          refetchShortlist();
        }
      } else {
        push(`${pathname}?modal=signIn&${searchParams.toString()}`);
      }
    } catch (error) {
      console.error("An unexpected error happened:", error);
    }
  };

  const handleClick = (index: number) => {
    api?.scrollTo(index);
  };

  const onSelect = React.useCallback(() => {
    if (!thumbApi) return;
    thumbApi.scrollTo(api?.selectedScrollSnap() as number);
  }, [api, thumbApi]);

  React.useEffect(() => {
    if (!api) {
      return;
    }

    setCount(api.scrollSnapList().length);
    setCurrent(api.selectedScrollSnap() + 1);

    api.on("select", () => {
      setCurrent(api.selectedScrollSnap() + 1);
    });

    onSelect();
    api?.on("select", onSelect);
    api?.on("reInit", onSelect);
  }, [api, onSelect]);
  return (
    <>
      <div className="group">
        <Carousel setApi={setApi} className="group/image relative w-full">
          <CarouselContent>
            {slides &&
              slides.length > 0 &&
              (slides??[]).filter((item:any)=>item.url!=undefined).map((item: any, index: number) => (
                <CarouselItem key={index}>
                  <div className="relative h-[230px] w-full overflow-hidden lg:h-[470px]">
                    <Image
                      src={`https://cdn.rezide.in/images/${item.url}.jpeg`}
                      // width={1600}
                      // height={470}
                      fill
                      className="h-full w-full object-cover"
                      priority
                      alt=""
                    />
                  </div>
                  {item?.label && item.label.trim().length > 0 && (
                    <div className="absolute bottom-0 z-10 flex  w-full bg-[rgba(84,_84,_84,_0.7)] p-2 text-xs text-[#fff] lg:text-base">
                      {item?.label}
                    </div>
                  )}
                </CarouselItem>
              ))}
          </CarouselContent>
          {slides && slides.length > 1 && (
            <div className="opacity-0 transition-opacity group-hover/image:opacity-100">
              <CarouselPrevious className="pointer-events-auto absolute left-6 disabled:opacity-0" />
              <CarouselNext className="absolute right-6 disabled:opacity-0" />
            </div>
          )}
          {count > 0 && (
            <div className="absolute right-2 top-2 rounded-xl bg-[rgba(84,_84,_84,_0.7)] px-3 py-1 text-xs font-normal text-[#fff]">
              {current}/{count}
            </div>
          )}
          <div className="absolute flex  right-[3.5rem] top-1">
            <Button
              variant={"ghost"}
              size={"icon"}
              className="hover:bg-transparent"
              onClick={() => {
                startTransition(() => handleShortlist(!shortlist));
              }}
            >
              <Icon
                name="LuHeart"
                className={cn(
                  "h-6 w-6 fill-gray-600/50 stroke-white stroke-2 transition hover:scale-110",
                  shortlist && "fill-red-500/50",
                  shortlist && isShortlisted && "fill-red-500",
                  !shortlist && isShortlisted && "fill-gray-600/10"
                )}
              />
            </Button>

            <div className="relative">
        {/* Carousel content */}
        {/* <DrawerMenu
          title="Share this property"
          contentClassName="max-h-[90vh]"
          content={() => (
            <div className="mx-auto w-full max-w-md overflow-auto">
              <ShareCard
                photos={slides[0]}
                name={data?.listing_details?.listing_name}
                id={listingId}
                bhk={data?.listing_details?.bhk?.name}
                fullUrl={typeof window !== 'undefined' ? window.location.href : ''}
                price={
                  data?.commercial_details?.property_purpose === "rent" ? (
                    <>
                      <b>Rent</b> ₹{" "}
                      {data.commercial_details?.monthly_rent.toLocaleString("en-IN")}/ -
                      p.m.
                    </>
                  ) : data.commercial_details?.discount_price ? (
                    <>
                      <b>Sale</b> ₹
                      {data.commercial_details?.discount_price.toLocaleString("en-IN")}/-
                    </>
                  ) : (
                    <>
                      <b>Sale</b> ₹{" "}
                      {data.commercial_details?.sale_considration.toLocaleString("en-IN")}{" "}
                      /-
                    </>
                  )
                }
              />
            </div>
          )}
        >
          <Button
            type="button"
            variant={"ghost"}
            size={"icon"}
            className="hover:bg-transparent"
          >
            <Icon name="LuShare2" className="h-6 w-6  stroke-2 transition hover:scale-110" />
          </Button>
        </DrawerMenu> */}
      </div>

          </div>
        </Carousel>
      </div>
    </>
  );
};

export default CarouselProjectDetailsMobile;
