import React from "react";
import Dashboard from "./Dashboard";
// import SectionTitle from "@/components/elements/SectionTitle";
// import { Button } from "@/components/ui/button";
// import Link from "next/link";
// import { Separator } from "@/components/ui/separator";
// import {
//   Form,
//   FormControl,
//   FormField,
//   FormItem,
//   FormMessage,
// } from "@/components/ui/form";
// import {
//   Select,
//   SelectTrigger,
//   SelectContent,
//   SelectItem,
//   SelectValue,
// } from "@/components/ui/select";
// import {
//   Table,
//   TableCell,
//   TableBody,
//   TableHead,
//   TableHeader,
//   TableRow,
//   TableFooter,
// } from "@/components/ui/table";
// import {
//   DropdownMenu,
//   DropdownMenuContent,
//   DropdownMenuGroup,
//   DropdownMenuItem,
//   DropdownMenuLabel,
//   DropdownMenuSeparator,
//   DropdownMenuTrigger,
// } from "@/components/ui/dropdown-menu";
// import { Icon } from "@/components/elements/Icon";
import ComingSoon from "../coming-soon/ComingSoon";

/* const Personal = () => {
  return (
    <Dashboard>
      <div className="my-4 flex items-center justify-between lg:my-2">
        <SectionTitle title="My Documents" />
        <Button asChild className="hidden lg:flex">
          <Link href={"#"}>Upload Document</Link>
        </Button>
        <Button variant={"link"} className="flex lg:hidden" asChild>
          <Link href={"#"} className="text-[#0803ff]">
            <Icon name="LuCirclePlus" className="mr-1 stroke-[#0803ff]" />
            Upload
          </Link>
        </Button>
      </div>
      <Separator className="my-2" />
      <div className="mb-2 grid gap-4 lg:flex lg:justify-between">
        <div className="w-full lg:w-1/4">
          <label htmlFor="" className="text-sm font-semibold">
            My documents
          </label>
          <Select>
            <SelectTrigger className="bg-transaprent mt-1 flex h-10 flex-1 rounded-md border border-input px-3 py-2 text-sm shadow-none outline-none placeholder:text-muted-foreground focus-within:outline-none focus-within:ring-1 focus-within:ring-ring">
              <SelectValue placeholder="Select" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="1">My documents</SelectItem>
              <SelectItem value="2">Shared with me</SelectItem>
              <SelectItem value="3">Archived</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="w-full lg:w-1/2 ">
          <label htmlFor="" className="text-sm font-semibold">
            View only
          </label>
          <div className="bg-transaprent mt-1 flex h-10 items-center justify-between rounded-md border border-input px-3 py-2 text-sm shadow-none outline-none placeholder:text-muted-foreground focus-within:outline-none focus-within:ring-1 focus-within:ring-ring">
            <Link
              href={"/dashboard/my-documents/ownership"}
              className="w-full border-r text-center text-xs lg:w-1/3 lg:text-sm"
            >
              Ownership
            </Link>
            <Link
              href={"/dashboard/my-documents/transactional"}
              className="w-full border-r text-center text-xs lg:w-1/3 lg:text-sm"
            >
              Transactional
            </Link>
            <Link
              href={"/dashboard/my-documents/personal"}
              className="w-full text-center text-xs lg:w-1/3 lg:text-sm"
            >
              Personal
            </Link>
          </div>
        </div>
        <div className="w-full lg:w-1/4">
          <label htmlFor="" className="text-sm font-semibold">
            Filter by person
          </label>
          <Select>
            <SelectTrigger className="bg-transaprent mt-1 flex h-10 flex-1 rounded-md border border-input px-3 py-2 text-sm shadow-none outline-none placeholder:text-muted-foreground focus-within:outline-none focus-within:ring-1 focus-within:ring-ring">
              <SelectValue placeholder="Select" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="1">Akhil</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
      <div>
        <Table className="hidden w-[1000px] lg:table">
          <TableHeader>
            <TableRow className="border border-[#F3F0F0] bg-[#F3F0F0] text-sm font-semibold text-[#242424]">
              <TableHead className="w-[200px] border border-[#ddd] py-4 text-sm font-semibold text-[#242424]">
                Document Title
              </TableHead>
              <TableHead className="w-[150px] border border-[#ddd] py-4 text-sm font-semibold text-[#242424]">
                Type
              </TableHead>
              <TableHead className="w-[150px] border border-[#ddd] py-4 text-sm font-semibold text-[#242424]">
                Associated With
              </TableHead>
              <TableHead className="w-[150px] border border-[#ddd] py-4 text-sm font-semibold text-[#242424]">
                Uploaded By
              </TableHead>
              <TableHead className="w-[120px] border border-[#ddd] py-4 text-right text-sm font-semibold text-[#242424]">
                Action
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <TableRow className="border border-[#F3F0F0]">
              <TableCell className="border border-[#F3F0F0] py-4">
                CESPA-TOWER A-4002-Mahanagar Gas.pdf
              </TableCell>
              <TableCell className="border border-[#F3F0F0] py-4">
                MGL
              </TableCell>
              <TableCell className="border border-[#F3F0F0] py-4">
                self
              </TableCell>
              <TableCell className="border border-[#F3F0F0] py-4">
                Popaya Technolgies
                <br />
                <span className="text-xs text-[#6D6D6D]">19/05/2023</span>
              </TableCell>
              <TableCell className=" border border-[#F3F0F0] text-right">
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" className="border-none">
                      <Icon name="LuEllipsis" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent className="w-56">
                    <DropdownMenuLabel className="text-xs">
                      VISIT ACTION
                    </DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <DropdownMenuGroup>
                      <DropdownMenuItem className="text-xs">
                        <Link href="/" className="flex items-center gap-2">
                          <span>View document</span>
                        </Link>
                      </DropdownMenuItem>
                      <DropdownMenuItem className="text-xs">
                        <Link href="/" className="flex items-center gap-2">
                          <span>Download document</span>
                        </Link>
                      </DropdownMenuItem>
                      <DropdownMenuItem className="text-xs">
                        <Link href="/" className="flex items-center gap-2">
                          <span>Share/Unshare</span>
                        </Link>
                      </DropdownMenuItem>
                      <DropdownMenuItem className="text-xs">
                        <Link href="/" className="flex items-center gap-2">
                          <span>Delete document</span>
                        </Link>
                      </DropdownMenuItem>
                    </DropdownMenuGroup>
                  </DropdownMenuContent>
                </DropdownMenu>
              </TableCell>
            </TableRow>
          </TableBody>
        </Table>
        <Table className="my-4 block w-full lg:hidden">
          <TableHeader>
            <TableRow className="border border-[#F3F0F0] bg-[#F3F0F0] text-sm font-semibold text-[#242424]">
              <TableHead className="border border-[#ddd] py-4 text-sm font-semibold text-[#242424]">
                <div className="flex">
                  <span className="text-xs">
                    CESPA-TOWER A-4002-Mahanagar Gas.pdf
                  </span>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" className="border-none">
                        <Icon name="LuEllipsis" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent className="w-56">
                      <DropdownMenuLabel className="text-xs">
                        VISIT ACTION
                      </DropdownMenuLabel>
                      <DropdownMenuSeparator />
                      <DropdownMenuGroup>
                        <DropdownMenuItem className="text-xs">
                          <Link href="/" className="flex items-center gap-2">
                            <span>View document</span>
                          </Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem className="text-xs">
                          <Link href="/" className="flex items-center gap-2">
                            <span>Download document</span>
                          </Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem className="text-xs">
                          <Link href="/" className="flex items-center gap-2">
                            <span>Share/Unshare</span>
                          </Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem className="text-xs">
                          <Link href="/" className="flex items-center gap-2">
                            <span>Delete document</span>
                          </Link>
                        </DropdownMenuItem>
                      </DropdownMenuGroup>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <TableRow className="border border-[#F3F0F0]">
              <TableCell className="border border-[#F3F0F0] py-4">
                <div className="bg-[#f2f2f2] p-2 text-xs">
                  <strong>Document Type: </strong> MGL
                </div>
              </TableCell>
            </TableRow>
          </TableBody>
          <TableFooter>
            <TableRow>
              <TableCell className="text-xs">
                <strong>Uploaded by : </strong>Popaya Technolgies 19 May 23
              </TableCell>
            </TableRow>
          </TableFooter>
        </Table>
      </div>
    </Dashboard>
  );
}; */

const Personal = () => {
  return (
    <Dashboard>
      {/* Feb 4 2026: Temporarily hiding Personal documents experience */}
      <ComingSoon />
    </Dashboard>
  );
};

export default Personal;
