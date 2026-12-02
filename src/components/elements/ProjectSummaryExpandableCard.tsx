import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { ChevronDown, ChevronUp } from "lucide-react";

interface Props{
  bhk:string;
  areaRange:string;
  rentRange:string;
  saleRange:string;
}
export default function ProjectSummaryExpandableCard({bhk,areaRange,rentRange,saleRange}:Props) {
  const [expanded, setExpanded] = useState(false);

  const rows = [
    {
      area: "195 - 295 sq.ft",
      rent: "₹ 25k - ₹ 36k",
      sale: "₹ 37.53 Lac - ₹ 56.86 Lac",
    },
    {
      area: "195 - 295 sq.ft",
      rent: "₹ 25k - ₹ 36k",
      sale: "₹ 37.53 Lac - ₹ 56.86 Lac",
    },
    {
      area: "195 - 295 sq.ft",
      rent: "₹ 25k - ₹ 36k",
      sale: "₹ 37.53 Lac - ₹ 56.86 Lac",
    },
  ];

  return (
    <Card className="rounded-2xl border border-gray-300 shadow-sm">
      <CardContent className="p-4 sm:px-6 sm:py-4">
        {/* Header */}
        <div
          className="flex cursor-pointer items-center justify-between">
          <div className="flex flex-row">
            <h3 className="text-lg font-semibold">{bhk}</h3>
          </div>
        </div>

        {/* First row always visible */}
        <div className="mt-4 grid grid-cols-1 gap-4 text-center sm:grid-cols-3 sm:text-left">
          <div className="flex items-center lg:items-start lg:flex-col flex-row justify-between">
            <p className="text-sm text-gray-500">Area</p>
            <p className="text-lg font-semibold">{areaRange} sqft.</p>
          </div>
          {rentRange!=="0 - 0" && (
            
          <div className="flex items-center lg:items-start lg:flex-col flex-row justify-between">
            <p className="text-sm text-gray-500">Rent Range</p>
            <p className="text-lg font-semibold">₹{rentRange}</p>
          </div>
          )}
          {saleRange!=="0 - 0" && (
            
          <div className="flex items-center lg:items-start lg:flex-col flex-row justify-between">
            <p className="text-sm text-gray-500">Sale Range</p>
            <p className="text-lg font-semibold">₹{saleRange}</p>
          </div>
          )}
          {/* <div>
            <p className="text-sm text-gray-500">Sale Range</p>
            <p className="text-base font-medium">{saleRange}</p>
          </div> */}
        </div>
      </CardContent>
    </Card>
  );
}
