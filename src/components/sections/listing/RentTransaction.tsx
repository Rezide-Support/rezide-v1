import React from "react";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { useGetTransactionsQuery } from "@/lib/slice/api/transactionApiSlice";
import { useSearchParams } from "next/navigation";
import Section from "@/components/elements/Section";
import Pagination from "@/components/elements/Pagination";
import { useAppSelector } from "@/lib/hooks";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { TranDummy } from "@/data/GetData";
import {
  useGetUnitByUnitIDMutation,
  useLazyGetUnitsByIdQuery,
} from "@/lib/slice/api/inventoryApiSlice";
import { DrawerMenu } from "@/components/elements/DrawerMenu";
import { SignInMobile } from "@/features/authentication/SignInMobile";

interface RentTransactionProps {
  data?: any;
  onDataAvailabilityChange?: (hasData: boolean) => void;
}

interface ParamsData {
  page?: number;
  pageSize?: number;
}

const RentTransaction = ({ data, onDataAvailabilityChange }: RentTransactionProps) => {
  const [datas, setDatas] = React.useState<any>(null);
  const [isLoading, setIsLoading] = React.useState<boolean>(true);
  const [error, setError] = React.useState<string | null>(null);
  const [units, setUnits] = React.useState<any[]>([]);
  const params = useSearchParams();
  const { userInfo } = useAppSelector((state) => state.auth);

  const filters: ParamsData = {}; // Add index signature to allow indexing with a string

  Array.from(params.entries()).forEach(([key, value]) => {
    (filters as any)[key] = value.split(",");
  });

  const param = filters as ParamsData;
  //get url data
  const pageNo = Number(param.page ? param.page : 1); //default 1
  const pageSize = Number(param.pageSize ? param.pageSize : 5); //default 9

  const projectID = data?.listing_details?.project?._id;
  const type =
    data.commercial_details?.property_purpose === "rent" ? "Rental" : "Sale";

  const args = new URLSearchParams();
  args.set("page", `${pageNo}`);
  args.set("pageSize", `${pageSize}`);
  const url = `${args.toString()}`;

  const filterData = {
    projectIds: [projectID],
    transaction_type: type,
  };

  const { data: transactions } = useGetTransactionsQuery({ url, filterData });

  const [getUnits] = useGetUnitByUnitIDMutation();

  React.useEffect(() => {
    const fetchData = async () => {
      if (transactions) {
        try {
          const promises = transactions?.data?.map(async (item: any) => {
            const data = await getUnits(item?.property_details?.unit_no?.value);
            return data;
          });

          const transactionData = await Promise.all(promises);
          setUnits(transactionData);
        } catch (error) {
          console.error("Error fetching data:", error);
        }
      }
    };

    fetchData();
  }, [transactions, getUnits]);

  const sanitizeAmount = (
    amount: string | number | null | undefined
  ): number | null => {
    if (amount === null || amount === undefined) {
      return null;
    }

    if (typeof amount === "number") {
      return amount;
    }

    const cleaned = amount.replace(/\?/g, "").replace(/,/g, "");
    const parsed = Number(cleaned);

    return Number.isNaN(parsed) ? null : parsed;
  };

  const formatCurrency = (
    amount: string | number | null | undefined
  ): string => {
    const numericAmount = sanitizeAmount(amount);

    return numericAmount === null
      ? `-`
      : `₹ ${numericAmount.toLocaleString("en-IN")}/-`;
  };

  const hasData = Boolean(transactions?.data && transactions.data.length > 0);

  React.useEffect(() => {
    onDataAvailabilityChange?.(hasData);
  }, [hasData, onDataAvailabilityChange]);

  if (!hasData) {
    return null;
  }

  return (
    <>
      {/* <ScrollArea className="w-[300px] lg:w-full"> */}
      <Table className="m-auto w-full border-collapse overflow-x-auto border border-[#F3F0F0]">
        <TableHeader>
          <TableRow className="bg-[#FAFAF9]">
            <TableHead className="text-xs font-semibold text-[#242424] lg:text-sm">
              <div className="flex w-[110px] lg:hidden">Trans. date</div>
              <div className="hidden w-[150px] lg:flex">Transaction date</div>
            </TableHead>
            <TableHead className="text-xs font-semibold text-[#242424] lg:text-sm">
              <div className="flex w-[110px]">Wing</div>
            </TableHead>
            {/* <TableHead className="w-[100px] font-semibold text-[#242424]">
                Floor
              </TableHead> */}
            <TableHead className="text-xs font-semibold text-[#242424] lg:text-sm">
              <div className="flex w-[90px]">Flat no.</div>
            </TableHead>
            <TableHead className="text-xs font-semibold text-[#242424] lg:text-sm">
              <div className="flex w-[80px] lg:hidden">Config</div>
              <div className="hidden w-[150px] lg:flex">Configuration</div>
            </TableHead>
            <TableHead className="text-xs font-semibold text-[#242424] lg:text-sm">
              <div className="flex w-[110px] lg:hidden">Area (sqft.)</div>
              <div className="hidden w-[110px] lg:flex">Area (in sqft.)</div>
            </TableHead>
            <TableHead className="text-xs font-semibold text-[#242424] lg:text-sm">
              <div className="flex w-[110px] lg:hidden lg:justify-end ">
                S.D.
              </div>
              <div className="hidden w-[150px] lg:flex lg:justify-end ">
                Security Deposit
              </div>
            </TableHead>
            <TableHead className="text-xs font-semibold text-[#242424] lg:text-sm">
              <div className="flex w-[110px] lg:justify-end ">Montly Rent</div>
            </TableHead>
            <TableHead className="text-xs font-semibold text-[#242424] lg:text-sm">
              <div className="flex w-[110px] lg:justify-end ">
                Rate per sqft.
              </div>
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {userInfo
            ? transactions?.data?.map((item: any, index: number) => {

                return (
                  <TableRow key={index}>
                    <TableCell className="p-4 text-xs lg:text-sm">
                      {item?.transaction_details?.transaction_date
                        ? new Date(
                            item?.transaction_details?.transaction_date
                          ).toLocaleDateString("en-US", {
                            day: "2-digit",
                            month: "short",
                            year: "numeric",
                          })
                        : `-`}
                    </TableCell>
                    <TableCell className="text-xs lg:text-sm">
                      {item?.property_details?.tower?.label
                        ? item?.property_details?.tower?.label
                        : `-`}
                    </TableCell>
                    {/* <TableCell>{units[index]?.data?.level}</TableCell> */}
                    <TableCell className="text-xs lg:text-sm">
                      {item?.property_details?.unit_no?.label
                        ? item?.property_details?.unit_no?.label
                        : `-`}
                    </TableCell>
                    <TableCell className="text-xs lg:text-sm">
                                          {item?.bhk?? ``}
                                        </TableCell>
                                        <TableCell className="text-xs lg:text-sm">
                                        {item?.area?.value?? ``} {item?.area?.name?? ``} Area
                                        </TableCell>
                    <TableCell className=" text-xs lg:text-right lg:text-sm">
                      {formatCurrency(
                        item?.transaction_details?.security_deposit
                      )}
                    </TableCell>
                    <TableCell className="text-xs lg:text-right lg:text-sm">
                      {formatCurrency(item?.transaction_details?.rate_per_month)}
                    </TableCell>
                    <TableCell className="text-xs lg:text-right lg:text-sm">
                      {formatCurrency(item?.transaction_details?.rpsf)}
                    </TableCell>
                    
                  </TableRow>
                );
              })
            : TranDummy?.map((item: any, index: number) => {
                return (
                  <TableRow
                    key={index}
                    className={cn(!userInfo?.data && "bg-white blur-sm")}
                  >
                    <TableCell className="p-4">{item?.date}</TableCell>
                    <TableCell>{item?.wing}</TableCell>
                    <TableCell>{item?.floor}</TableCell>
                    <TableCell>{item?.flat}</TableCell>
                    <TableCell>{item?.config}</TableCell>
                    <TableCell>{item?.area}</TableCell>
                    <TableCell>{item?.sd}</TableCell>
                    <TableCell>{item?.rpf}</TableCell>
                  </TableRow>
                );
              })}
          {!userInfo?.data && (
            <div className="absolute bottom-0 left-0 right-0 top-0 flex items-center justify-center">
              <div className="hidden lg:block">
                <Button asChild>
                  <Link href="?modal=signIn">Login to view </Link>
                </Button>
              </div>
              <div className="block lg:hidden">
                <DrawerMenu
                  title="Sign In"
                  contentClassName="max-h-[90vh]"
                  content={() => (
                    <div className="mx-auto w-full max-w-md overflow-auto">
                      <SignInMobile />
                    </div>
                  )}
                >
                  <Button>Login to view</Button>
                </DrawerMenu>
              </div>
            </div>
          )}
        </TableBody>
      </Table>
      {/* <ScrollBar orientation="horizontal" />
      </ScrollArea> */}
    </>
  );
};

export default RentTransaction;
