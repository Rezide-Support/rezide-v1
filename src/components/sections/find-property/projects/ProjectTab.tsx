import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { currencyFormatWithCommas } from "@/utils/currencyFormat";
import axios from "axios";
import { useEffect, useState } from "react";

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

export default function PriceTabContent({ projectId }: { projectId?: string }) {
  const [data, setData] = useState<PriceRange[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchPriceRange = async () => {
    try {
      setIsLoading(true);
      const response = await axios.get(`https://api.rezide.in/v1/admin/inventory/project/price-range?id=${projectId}`);
      if (response.data && response.data.data && response.data.data.price_range) {
        setData(response.data.data.price_range);
      }
    } catch (error) {
      console.error('Error fetching price range:', error);
      setError('Failed to load price data');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (projectId) {
      fetchPriceRange();
    }
  }, [projectId]);

  if (isLoading) {
    return (
      <TableRow>
        <TableCell colSpan={3} className="text-center py-8">
          Loading price data...
        </TableCell>
      </TableRow>
    );
  }

  if (error) {
    return (
      <TableRow>
        <TableCell colSpan={3} className="text-center py-8 text-red-500">
          {error}
        </TableCell>
      </TableRow>
    );
  }

  return (
    <Tabs defaultValue="rental" className="w-full relative top-2">
      <TabsList className="grid w-full grid-cols-2 rounded-full bg-white shadow-md border h-12">
        <TabsTrigger 
          value="rental" 
          className="data-[state=active]:bg-black h-9 rounded-full data-[state=active]:text-white"
        >
          Rent Range
        </TabsTrigger>
        <TabsTrigger 
          value="sale" 
          className="data-[state=active]:bg-black h-9 hover:shadow-xl rounded-full data-[state=active]:text-white"
        >
          Sale Range
        </TabsTrigger>
      </TabsList>

      <TabsContent value="rental">
        <Table className="w-full border-collapse overflow-x-auto border border-[#F3F0F0]">
          <TableHeader>
            <TableRow className="bg-[#FAFAF9]">
              <TableHead className="text-xs font-semibold text-[#242424] lg:text-sm">
                Configuration
              </TableHead>
              <TableHead className="text-xs font-semibold text-[#242424] lg:text-sm">
                Area (sqft)
              </TableHead>
              <TableHead className="text-xs font-semibold text-[#242424] lg:text-sm">
                Rental Price
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {data && data.length > 0 ? (
              data.map((item: PriceRange, index: number) => (
                <TableRow key={index} className="bg-white">
                  <TableCell className="text-xs lg:text-sm">
                    {item.name}
                  </TableCell>
                  <TableCell className="text-xs lg:text-sm">
                    {item.minArea_search && item.maxArea_search
                      ? `${item.minArea_search} - ${item.maxArea_search}`
                      : "NA"}
                  </TableCell>
                  <TableCell className="text-xs lg:text-sm">
                    {item.rentalMin_search && item.rentalMax_search
                      ? `₹${currencyFormatWithCommas(item.rentalMin_search)} - ₹${currencyFormatWithCommas(item.rentalMax_search)}`
                      : "NA"}
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={3} className="text-center text-xs lg:text-sm">
                  No rental data available
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TabsContent>

      <TabsContent value="sale">
        <Table className="w-full border-collapse overflow-x-auto border border-[#F3F0F0]">
          <TableHeader>
            <TableRow className="bg-[#FAFAF9]">
              <TableHead className="text-xs font-semibold text-[#242424] lg:text-sm">
                Configuration
              </TableHead>
              <TableHead className="text-xs font-semibold text-[#242424] lg:text-sm">
                Area (sqft)
              </TableHead>
              <TableHead className="text-xs font-semibold text-[#242424] lg:text-sm">
                Sale Price
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {data && data.length > 0 ? (
              data.map((item: PriceRange, index: number) => (
                <TableRow key={index} className="bg-white">
                  <TableCell className="text-xs lg:text-sm">
                    {item.name}
                  </TableCell>
                  <TableCell className="text-xs lg:text-sm">
                    {item.minArea_search && item.maxArea_search
                      ? `${item.minArea_search} - ${item.maxArea_search}`
                      : "NA"}
                  </TableCell>
                  <TableCell className="text-xs lg:text-sm">
                    {item.saleMin_search && item.saleMax_search
                      ? `₹${currencyFormatWithCommas(item.saleMin_search)} - ₹${currencyFormatWithCommas(item.saleMax_search)}`
                      : "NA"}
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={3} className="text-center text-xs lg:text-sm">
                  No sale data available
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TabsContent>
    </Tabs>
  );
}

