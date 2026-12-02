"use client";
import React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { usePagination } from "@/hooks/usePagination";
import { cn } from "@/lib/utils";

interface PaginationProps {
  className?: string;
  data?: any;
}

export default function Pagination({ className, data }: PaginationProps) {
  const { push } = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const currentPage: number = data?.pageNo;

  const totalItems: any = data?.total;
  const itemsPerPage = data?.pageSize;
  const totalPages = Math.ceil(totalItems / itemsPerPage);

  const params = new URLSearchParams(searchParams.toString());

  if (currentPage === 1) {
    params.delete("page");
    // push(`?${params.toString()}`);
  }

  const paginationRange =
    usePagination(totalItems, itemsPerPage, 1, currentPage) ?? [];

  if (currentPage === 0 || paginationRange.length < 2) {
    return null;
  }

  const onNext = () => {
    console.log("onNext", currentPage);
    params.set("page", `${currentPage + 1}`);
    push(`${pathname}?${params.toString()}`);
  };

  const onPrev = () => {
    params.set("page", `${currentPage - 1}`);
    push(`${pathname}?${params.toString()}`);
  };

  const onPaginationClick = (page: number) => {
    params.set("page", `${page}`);
    push(`${pathname}?${params.toString()}`);
  };

  let lastPage = paginationRange[paginationRange.length - 1];

  return (
    <>
      <div className="page-list flex justify-center">
        {totalItems > itemsPerPage && (
          <div className="flex items-center justify-center">
            <Button
              variant={"ghost"}
              disabled={Number(currentPage) === 1}
              className={cn(
                "text-sm text-primary",
                Number(currentPage) === 1 && "text-primary-foreground"
              )}
              onClick={onPrev}
            >
              Previous
            </Button>
            <ul className="hidden lg:flex">
              {paginationRange!.map((page: any, index: number) => {
                if (page === "...") {
                  return (
                    <li key={index}>
                      <Button variant={"ghost"} disabled={true}>
                        <Link href={`#`}>{page}</Link>
                      </Button>
                    </li>
                  );
                }

                return (
                  <li key={index}>
                    <Button
                      variant={"ghost"}
                      disabled={Number(currentPage) === page}
                      className={cn(
                        "h-8 w-8 rounded-full text-sm font-semibold text-primary disabled:opacity-100",
                        Number(currentPage) === page &&
                          "bg-primary text-primary-foreground"
                      )}
                      onClick={() => onPaginationClick(page)}
                    >
                      {page}
                    </Button>
                  </li>
                );
              })}
            </ul>
            <Button
              variant={"ghost"}
              disabled={Number(currentPage) === lastPage}
              className={cn(
                "text-sm font-semibold text-primary",
                Number(currentPage) === totalPages && "text-primary-foreground"
              )}
              onClick={onNext}
            >
              Next
            </Button>
          </div>
        )}
      </div>
    </>
  );
}
