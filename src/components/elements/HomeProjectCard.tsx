import React, { useState, useEffect } from "react";
import { Card } from "../ui/card";
import { Skeleton } from "@/components/ui/skeleton"; // Importing Skeleton from shadcn UI
import { cn } from "@/lib/utils";
import { useRouter } from "next/navigation";
import Image from "next/image";

const HomeProjectCard = ({
  card,
  className,
  isLoading,
  data,
  cardType,
}: {
  card: any;
  className?: string;
  region?: string;
  isLoading?: boolean;
  data?: any;
  cardType?: string;
}) => {
  // console.log("card",data)
  const router = useRouter();
  // const [loading, setLoading] = useState(true);

  // console.log("budget data",data)

  const budgetRangeMap: Record<string, string> = {
    "25 cr or above": "Above 25 Cr",
    "10 cr - 25 cr": "10 to 25 Cr",
    "5 cr - 10 cr": "5 to 10 Cr",
    "3 cr - 5 cr": "3 to 5 Cr",
    "1 cr - 3 cr": "1 to 3 Cr",
    "up to 1 cr": "Up to 1 Cr",
  };

  const getSelectedBudgetValue = () => {
    if (data?.selectedBudget) {
      return data.selectedBudget;
    }

    const priceRange =
      typeof data?.budgetPriceRange === "string"
        ? data.budgetPriceRange.trim().toLowerCase()
        : "";
    if (priceRange && budgetRangeMap[priceRange]) {
      return budgetRangeMap[priceRange];
    }

    return data?.budgetPriceRange || data?.budgetCategory || "";
  };

  const encodeQueryValue = (value: string) =>
    encodeURIComponent(value.replace(/\+/g, " ")).replace(/%20/g, "+");

  const handleClick = () => {
    switch (cardType) {
      case "bySaleBudget":
        router.push(
          `/find-property/sale?${data.min > 0 ? `minBudget=${data?.min}` : ""}&${data.max !== null ? `maxBudget=${data?.max}` : ""}&sortBy=Price+%28High+to+Low%29`
        );
        break;
      case "bySaleType":
        router.push(`/find-property/sale?project_type=${data?.unitType}`);
        break;
      case "bySaleBHK":
        router.push(`/find-property/sale?bhk=${data?.id}`);
        break;
      case "byRentBudget":
        router.push(
          `/find-property/rent?${data.min > 0 ? `minBudget=${data?.min}` : ""}&${data.max !== null ? `maxBudget=${data?.max}` : ""}&sortBy=Price+%28High+to+Low%29`
        );
        break;
      case "byRentBHK":
        router.push(`/find-property/rent?bhk=${data?.id}`);
        break;
      case "byRentType":
        router.push(`/find-property/rent?project_type=${data?.unitType}`);
        break;
      case "locality":
        router.push(`/find-property/locality?sub_region=${data?._id}`);
        break;
      case "BudgetCard": {
        const selectedBudget = getSelectedBudgetValue();
        const encodedBudget = encodeQueryValue(selectedBudget);
        router.push(
          `/projects/all?selectedBudget=${encodedBudget}&sortBy=Sale+Price+Low+to+High`
        );
        break;
      }
      default:
        router.push(
          `/projects/all?${data.min > 0 ? `minBudget=${data?.min}` : ""}&${data.max !== null ? `maxBudget=${data?.max}` : ""}&sortBy=Sale+Price+High+to+Low`
        );
        break;
    }
  };

  // Simulate loading time
  // useEffect(() => {
  //   const timer = setTimeout(() => {
  //     setLoading(false);
  //   }, 1000); // Adjust the time as needed
  //   return () => clearTimeout(timer);
  // }, []);

  return (
    <>
      {isLoading ? (
        <Skeleton
          className={cn("h-52 w-full rounded-xl shadow-lg", className)}
        /> // Using Skeleton for loading state
      ) : (
        <Card
          onClick={handleClick}
          className={cn(
            `relative z-10 mx-1.5 h-72 cursor-pointer rounded-xl sm:mx-2 sm:w-[30rem] ${cardType === "BudgetCard" ? "h-[27rem] sm:h-[32rem]" : ""}`,
            className
          )}
        >
          <>
            <Image
              width={1000}
              height={1000}
              src={card?.src}
              alt={card?.label}
              className="object-fit h-full w-full rounded-xl sm:object-cover"
            />
            <div className="absolute inset-0 z-20 flex h-full w-full flex-col justify-end rounded-xl bg-opacity-50 bg-gradient-to-t from-black to-transparent p-6">
              {/* <p className='text-sm text-white'>{data?.totalProjects}</p> */}
              {cardType === "BudgetCard" && (
                <p className="text-sm text-white">{data?.totalProjects}</p>
              )}
              {cardType !== "BudgetCard" && (
                <p className="text-sm text-white">
                  {data?.totalProjects || data?.totalListings}
                  {cardType === "locality" ? " Projects" : ""}
                </p>
              )}
              <h1 className="text-lg font-semibold text-white">
                {data?.budgetCategory ||
                  data?.unitType ||
                  data?.bhkType ||
                  data?.subRegion}
              </h1>
              {cardType === "BudgetCard" && (
                <p className="text-sm text-white">{data?.budgetPriceRange}</p>
              )}
            </div>
          </>
        </Card>
      )}
    </>
  );
};

export default HomeProjectCard;
