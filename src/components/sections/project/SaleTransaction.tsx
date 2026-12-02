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
import { currencyFormat } from "@/utils/currencyFormat";
import { DrawerMenu } from "@/components/elements/DrawerMenu";
import { SignInMobile } from "@/features/authentication/SignInMobile";
import { useQueryState } from "nuqs";

interface RentTransactionProps {
  data?: any;
}

interface ParamsData {
  page?: number;
  pageSize?: number;
}

const SaleTransaction = ({ data }: RentTransactionProps) => {
  const [datas, setDatas] = React.useState<any>(null);
  const [isLoading, setIsLoading] = React.useState<boolean>(true);
  const [error, setError] = React.useState<string | null>(null);
  const [units, setUnits] = React.useState<any[]>([]);
  const [modalOpen, setModalOpen] = useQueryState("modal");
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

  const projectID = data;
  const type = "Sale";

  const args = new URLSearchParams();
  args.set("page", `${pageNo}`);
  args.set("pageSize", `${pageSize}`);
  const url = `${args.toString()}`;

  const filterData = {
    projectIds: [projectID],
    transaction_type: type,
  };

  const { data: transactions } = useGetTransactionsQuery({ url, filterData });

  // combine width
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

  return (
    <>
      {/* <ScrollArea className="w-[300px] lg:w-full"> */}
      <Table className="m-auto mt-5 w-full border-collapse overflow-x-auto border border-[#F3F0F0] md:w-full">
        <TableHeader>
          <TableRow className="bg-[#FAFAF9] text-xs lg:text-sm">
            <TableHead className="font-semibold text-[#242424]">
              <div className="flex w-[110px] lg:hidden">Trans. date</div>
              <div className="hidden w-[150px] lg:flex">Transaction date</div>
            </TableHead>
            <TableHead className="text-xs font-semibold text-[#242424] lg:text-sm">
              <div className="flex w-[80px]">Wing</div>
            </TableHead>
            {/* <TableHead className="font-semibold text-[#242424]">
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
              <div className="flex w-[110px] lg:w-[150px] lg:justify-end">
                Value
              </div>
            </TableHead>
            <TableHead className="text-xs font-semibold text-[#242424] lg:text-sm">
              <div className="flex w-[110px] lg:w-[150px] lg:justify-end">
                Rate per sqft.
              </div>
            </TableHead>
            <TableHead className="text-xs font-semibold text-[#242424] lg:text-sm">
              <div className="flex w-[110px] lg:w-[150px] lg:justify-end">
                Ready Reckoner
              </div>
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {userInfo ? (
            transactions &&
            transactions.data &&
            transactions.data.length > 0 ? (
              transactions?.data?.map((item: any, index: number) => {
                const rpsf = item?.transaction_details?.rpsf
                  ? item.transaction_details.rpsf
                  : "N/A";
                const newArea = item?.area?.value ? item?.area?.value : "-";
                const bhk = item?.bhk ? item?.bhk : "-";
                const areaName = item?.area?.name
                  ? ` (${item?.area?.name})`
                  : "";
                const securityDeposit =
                  item?.transaction_details?.security_deposit;
                const sanitizedSecurityDeposit =
                  typeof securityDeposit === "number" ||
                  typeof securityDeposit === "string"
                    ? Number(
                        securityDeposit.toString().replace(/[,\?]/g, "")
                      )
                    : null;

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
                      {/* {configuration && configuration[0]?.bhk
                          ? configuration[0]?.bhk
                          : ``} */}
                      {bhk}
                    </TableCell>
                    <TableCell className="text-xs lg:text-sm">
                      {/* {area ? `${Math.ceil(area)} (${areaLabel})` : `-`} */}
                      {newArea}
                      {areaName}
                    </TableCell>
                    <TableCell className="text-right text-xs lg:text-sm">
                      {item?.transaction_details?.rate_per_month
                        ? `${currencyFormat(item.transaction_details?.rate_per_month?.toString().replace(/[,\?]/g, ""))}/-`
                        : `-`}
                    </TableCell>
                    <TableCell className="text-right text-xs lg:text-sm">
                      {/* {rpf && `${currencyFormat(Math.ceil(rpf))}/-`} */}
                      {rpsf && `₹ ${rpsf}/-`}
                    </TableCell>
                    <TableCell className="text-right text-xs lg:text-sm">
                      {typeof sanitizedSecurityDeposit === "number"
                        ? `${currencyFormat(sanitizedSecurityDeposit)}/-`
                        : `-`}
                    </TableCell>
                  </TableRow>
                );
              })
            ) : (
              <TableRow>
                {/* No data */}
                <TableCell className="border p-4" colSpan={12}>
                  <p className="text-center text-sm text-[#242424]">
                    No sale transactions available
                  </p>
                </TableCell>
              </TableRow>
            )
          ) : (
            TranDummy?.map((item: any, index: number) => {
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
            })
          )}

          {/* Login to view overlay */}
          {!userInfo?.data && (
            <div className="absolute bottom-0 left-0 right-0 top-0 flex items-center justify-center">
              <div className="">
                <Button
                  onClick={() => {
                    setModalOpen("signIn");
                  }}
                >
                  {/* <Link href="?modal=signIn">Login to view </Link> */}
                  Login to view
                </Button>
              </div>
              {/* <div className="block lg:hidden">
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
              </div> */}
            </div>
          )}
        </TableBody>
      </Table>
      {/* <ScrollBar orientation="horizontal" />
      </ScrollArea> */}
    </>
  );
};

export default SaleTransaction;
