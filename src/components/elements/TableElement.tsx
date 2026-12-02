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
import { ScrollArea } from "../ui/scroll-area";

export type TableElementProps = {
  head: {
    content: () => React.ReactNode;
  }[];
};

const TableElement = () => {
  return (
    <ScrollArea className="w-[300px] lg:w-full">
      <Table className="">
        <TableHeader>
          <TableRow className="">
            <TableHead className=""></TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow>
            <TableCell className=""></TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </ScrollArea>
  );
};

export default TableElement;
