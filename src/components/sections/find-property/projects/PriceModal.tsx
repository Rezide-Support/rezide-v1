import { useEffect, useState } from "react";
import axios from "axios";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { currencyFormatWithCommas } from "@/utils/currencyFormat";
import { Skeleton } from "@/components/ui/skeleton";

export interface PriceRange {
  name: string;
  minArea: string;
  maxArea: string;
  minArea_search: number;
  maxArea_search: number;
  rentalMin: string;
  rentalMax: string;
  rentalMin_search: number;
  rentalMax_search: number;
  saleMin: string;
  saleMax: string;
  saleMin_search: number;
  saleMax_search: number;
  rpsfMin: string;
  rpsfMax: string;
  rpsfMin_search: number;
  rpsfMax_search: number;
  isRentalComputed: boolean;
  isSaleComputed: boolean;
}

export default function PriceModalContent({ projectId }: { projectId?: any }) {
  const [data, setData] = useState<PriceRange[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchPriceRange = async () => {
    if (!projectId) return;
    
    try {
      setIsLoading(true);
      const response = await axios.get(`https://api.rezide.in/v1/admin/inventory/project/price-range?id=${projectId}`);
      console.log(response.data)
      if (response.data && response.data.data && response.data.data.price_range) {
        setData(response.data.data.price_range);
      }
    } catch (error) {
      console.error("Error fetching price range:", error);
      setError("Failed to load price data");
    } finally {
      setIsLoading(false);
    }
  };
  useEffect(() => {

    fetchPriceRange();
  }, [projectId]);

  if (error) {
    return (
      <div className="text-center py-8 text-red-500">
        {error}
      </div>
    );
  }

  return (
    <div className="rounded-md border">
      <Table>
        <TableHeader>
          <TableRow className="bg-muted/50">
            <TableHead className="font-semibold">Configuration</TableHead>
            <TableHead className="font-semibold">Area (sqft)</TableHead>
            <TableHead className="font-semibold">Rental Price</TableHead>
            <TableHead className="font-semibold">Sale Price</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {isLoading ? (
            // Loading state with skeletons
            Array.from({ length: 3 }).map((_, index) => (
              <TableRow key={`loading-${index}`}>
                {Array.from({ length: 4 }).map((_, cellIndex) => (
                  <TableCell key={`loading-cell-${cellIndex}`}>
                    <Skeleton className="h-6 w-[100px]" />
                  </TableCell>
                ))}
              </TableRow>
            ))
          ) : data.length > 0 ? (
            data.map((item, index) => {
              const rentalMin = item.rentalMin_search
                ? currencyFormatWithCommas(item.rentalMin_search)
                : "";
              const rentalMax = item.rentalMax_search
                ? currencyFormatWithCommas(item.rentalMax_search)
                : "";
              const saleMin = item.saleMin_search
                ? currencyFormatWithCommas(item.saleMin_search)
                : "";
              const saleMax = item.saleMax_search
                ? currencyFormatWithCommas(item.saleMax_search)
                : "";

              return (
                <TableRow key={index}>
                  <TableCell className="font-medium">{item.name}</TableCell>
                  <TableCell>
                    {item.minArea_search && item.maxArea_search
                      ? `${item.minArea_search} - ${item.maxArea_search}`
                      : "NA"}
                  </TableCell>
                  <TableCell>
                    {rentalMin && rentalMax ? `₹${rentalMin} - ₹${rentalMax}` : "NA"}
                  </TableCell>
                  <TableCell>
                    {saleMin && saleMax ? `₹${saleMin} - ₹${saleMax}` : "NA"}
                  </TableCell>
                </TableRow>
              );
            })
          ) : (
            <TableRow>
              <TableCell colSpan={4} className="text-center">
                No price ranges available
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </div>
  );
}

