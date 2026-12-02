import React from "react";
import Image from "next/image";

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

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { Icon } from "./Icon";

const Compare = () => {
  return (
    <>
      <ScrollArea className="w-[300px] lg:w-full">
        <div className="hidden md:flex">
          <Table className="border">
            <TableHeader>
              <TableRow>
                <TableHead className="w-1/3 p-4"></TableHead>
                <TableHead className="p-4">
                  <div className=" relative">
                    <Image
                      src={"/assets/image/compare-img.png"}
                      width={168}
                      height={94}
                      alt=""
                      priority
                      className="m-auto w-full"
                    />
                    <div className="m-auto my-2 flex items-center justify-center gap-2">
                      <h4 className="text-sm font-semibold text-[#242424]">
                        C 304, Oberoi Splendor
                      </h4>
                    </div>
                    <Icon
                      name="LuHeart"
                      className="z-1 absolute right-4 top-4 h-5 w-5 fill-[#fff]"
                    />
                  </div>
                </TableHead>
                <TableHead className="border p-4">
                  <div className=" relative">
                    <Image
                      src={"/assets/image/compare-img.png"}
                      width={168}
                      height={94}
                      alt=""
                      priority
                      className="m-auto w-full"
                    />
                    <Icon
                      name="LuX"
                      className="absolute -right-1 -top-2 h-6 w-6 rounded-full border border-[#ddd] bg-[#FAFAF9] p-1 text-xs font-medium text-[#FF6161]"
                    />
                    <div className="m-auto my-2 flex items-center justify-center gap-2">
                      <h4 className="text-sm font-semibold text-[#242424]">
                        C 304, Oberoi Splendor
                      </h4>
                    </div>
                    <Icon
                      name="LuHeart"
                      className="z-1 absolute right-4 top-4 h-5 w-5 fill-[#fff]"
                    />
                  </div>
                </TableHead>
                <TableHead className="p-4">
                  <div className="grid items-center justify-center gap-2">
                    <h4 className="text-center text-sm font-semibold text-[#242424]">
                      Select project 2
                    </h4>
                    <Select>
                      <SelectTrigger className="w-[180px]">
                        <SelectValue placeholder="Select Locality" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectGroup>
                          <SelectLabel>Select Locality</SelectLabel>
                          <SelectItem value="None">None</SelectItem>
                        </SelectGroup>
                      </SelectContent>
                    </Select>
                    <Select>
                      <SelectTrigger className="w-[180px]">
                        <SelectValue placeholder="Select Project" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectGroup>
                          <SelectLabel>Select Project</SelectLabel>
                          <SelectItem value="None">None</SelectItem>
                        </SelectGroup>
                      </SelectContent>
                    </Select>
                  </div>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <TableRow>
                <TableCell className="bg-[#FAFAF9] p-4">
                  <div className="flex items-center gap-2">
                    <Image
                      src={"/assets/icons/Developer.svg"}
                      width={20}
                      height={20}
                      alt=""
                      priority
                    />
                    <span className="text-sm font-semibold text-[#242424]">
                      Developer
                    </span>
                  </div>
                </TableCell>
                <TableCell className="p-4">
                  <p className="text-sm text-[#242424]">Oberoi Realty</p>
                </TableCell>
                <TableCell className="border p-4">
                  <p className="text-sm text-[#242424]">Peninsula Land Ltd.</p>
                </TableCell>
                <TableCell className="p-4">
                  <p className="text-sm text-[#242424]">-</p>
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="bg-[#FAFAF9] p-4">
                  <div className="flex items-center gap-2">
                    <Image
                      src={"/assets/icons/Location.svg"}
                      width={20}
                      height={20}
                      alt=""
                      priority
                    />
                    <span className="text-sm font-semibold text-[#242424]">
                      Location
                    </span>
                  </div>
                </TableCell>
                <TableCell className="bg-[#FAFAF9] p-4">
                  <div className="flex items-center gap-2"></div>
                </TableCell>
                <TableCell className="bg-[#FAFAF9] p-4">
                  <div className="flex items-center gap-2"></div>
                </TableCell>
                <TableCell className="bg-[#FAFAF9] p-4">
                  <div className="flex items-center gap-2"></div>
                </TableCell>
              </TableRow>

              <TableRow>
                <TableCell className="bg-[#FAFAF9] p-4">
                  <div className="flex items-center gap-2">
                    <div className=" h-5 w-5"></div>
                    <p className="text-sm text-[#242424]">Region</p>
                  </div>
                </TableCell>
                <TableCell className="p-4">
                  <p className="text-sm text-[#242424]">Andheri</p>
                </TableCell>
                <TableCell className="border p-4">
                  <p className="text-sm text-[#242424]">Andheri</p>
                </TableCell>
                <TableCell className="p-4">
                  <p className="text-sm text-[#242424]">-</p>
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="bg-[#FAFAF9] p-4">
                  <div className="flex items-center gap-2">
                    <div className=" h-5 w-5"></div>
                    <p className="text-sm text-[#242424]">Sub-Region</p>
                  </div>
                </TableCell>
                <TableCell className="p-4">
                  <p className="text-sm text-[#242424]">Jogeshwari</p>
                </TableCell>
                <TableCell className="border p-4">
                  <p className="text-sm text-[#242424]">Andheri West</p>
                </TableCell>
                <TableCell className="p-4">
                  <p className="text-sm text-[#242424]">-</p>
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="bg-[#FAFAF9] p-4">
                  <div className="flex items-center gap-2">
                    <div className=" h-5 w-5"></div>
                    <p className="text-sm text-[#242424]">Locality</p>
                  </div>
                </TableCell>
                <TableCell className="p-4">
                  <p className="text-sm text-[#242424]">JVRL</p>
                </TableCell>
                <TableCell className="border p-4">
                  <p className="text-sm text-[#242424]">Versova</p>
                </TableCell>
                <TableCell className="p-4">
                  <p className="text-sm text-[#242424]">-</p>
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="bg-[#FAFAF9] p-4">
                  <div className="flex items-center gap-2">
                    <Image
                      src={"/assets/icons/Project Type.svg"}
                      width={20}
                      height={20}
                      alt=""
                      priority
                    />
                    <span className="text-sm font-semibold text-[#242424]">
                      Project Type
                    </span>
                  </div>
                </TableCell>
                <TableCell className="p-4">
                  <p className="text-sm text-[#242424]">Gated with amenities</p>
                </TableCell>
                <TableCell className="border p-4">
                  <p className="text-sm text-[#242424]">Gated with amenities</p>
                </TableCell>
                <TableCell className="p-4">
                  <p className="text-sm text-[#242424]">-</p>
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="bg-[#FAFAF9] p-4">
                  <div className="flex items-center gap-2">
                    <Image
                      src={"/assets/icons/Completion Date.svg"}
                      width={20}
                      height={20}
                      alt=""
                      priority
                    />
                    <span className="text-sm font-semibold text-[#242424]">
                      Completion Date
                    </span>
                  </div>
                </TableCell>
                <TableCell className="p-4">
                  <p className="text-sm text-[#242424]">20 March, 2023</p>
                </TableCell>
                <TableCell className="border p-4">
                  <p className="text-sm text-[#242424]">20 October, 2023</p>
                </TableCell>
                <TableCell className="p-4">
                  <p className="text-sm text-[#242424]">-</p>
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="bg-[#FAFAF9] p-4">
                  <div className="flex items-center gap-2">
                    <Image
                      src={"/assets/icons/Age of Project.svg"}
                      width={20}
                      height={20}
                      alt=""
                      priority
                    />
                    <span className="text-sm font-semibold text-[#242424]">
                      Age of Project
                    </span>
                  </div>
                </TableCell>
                <TableCell className="p-4">
                  <p className="text-sm text-[#242424]">10 Months</p>
                </TableCell>
                <TableCell className="border p-4">
                  <p className="text-sm text-[#242424]"> 1 Year, 3 months</p>
                </TableCell>
                <TableCell className="p-4">
                  <p className="text-sm text-[#242424]">-</p>
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="bg-[#FAFAF9] p-4">
                  <div className="flex items-center gap-2">
                    <Image
                      src={"/assets/icons/Plot Area.svg"}
                      width={20}
                      height={20}
                      alt=""
                      priority
                    />
                    <span className="text-sm font-semibold text-[#242424]">
                      Plot Area
                    </span>
                  </div>
                </TableCell>
                <TableCell className="p-4">
                  <p className="text-sm text-[#242424]">1.2 acres</p>
                </TableCell>
                <TableCell className="border p-4">
                  <p className="text-sm text-[#242424]"> 4500 Square Meters</p>
                </TableCell>
                <TableCell className="p-4">
                  <p className="text-sm text-[#242424]">-</p>
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="bg-[#FAFAF9] p-4">
                  <div className="flex items-center gap-2">
                    <Image
                      src={"/assets/icons/No of Towers.svg"}
                      width={20}
                      height={20}
                      alt=""
                      priority
                    />
                    <span className="text-sm font-semibold text-[#242424]">
                      No. of Towers
                    </span>
                  </div>
                </TableCell>
                <TableCell className="p-4">
                  <p className="text-sm text-[#242424]">20</p>
                </TableCell>
                <TableCell className="border p-4">
                  <p className="text-sm text-[#242424]"> 15</p>
                </TableCell>
                <TableCell className="p-4">
                  <p className="text-sm text-[#242424]">-</p>
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="bg-[#FAFAF9] p-4">
                  <div className="flex items-center gap-2">
                    <Image
                      src={"/assets/icons/Total no of Apartments.svg"}
                      width={20}
                      height={20}
                      alt=""
                      priority
                    />
                    <span className="text-sm font-semibold text-[#242424]">
                      Total no. of Apartments
                    </span>
                  </div>
                </TableCell>
                <TableCell className="p-4">
                  <p className="text-sm text-[#242424]">2000</p>
                </TableCell>
                <TableCell className="border p-4">
                  <p className="text-sm text-[#242424]"> 1500</p>
                </TableCell>
                <TableCell className="p-4">
                  <p className="text-sm text-[#242424]">-</p>
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="bg-[#FAFAF9] p-4">
                  <div className="flex items-center gap-2">
                    <Image
                      src={"/assets/icons/Configuration Available.svg"}
                      width={20}
                      height={20}
                      alt=""
                      priority
                    />
                    <span className="text-sm font-semibold text-[#242424]">
                      Configuration Available
                    </span>
                  </div>
                </TableCell>
                <TableCell className="p-4">
                  <ScrollArea className="h-[100px]">
                    <div className="grid grid-cols-3 gap-2">
                      <div className="flex items-center gap-2">
                        <p className="text-sm text-[#242424]">1 BHK</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <p className="text-sm text-[#242424]">2 BHK</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <p className="text-sm text-[#242424]">2.5 BHK</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <p className="text-sm text-[#242424]">3 BHK</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <p className="text-sm text-[#242424]">3.5 BHK</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <p className="text-sm text-[#242424]">4 BHK</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <p className="text-sm text-[#242424]">5 BHK</p>
                      </div>
                    </div>
                  </ScrollArea>
                </TableCell>
                <TableCell className="border p-4">
                  <ScrollArea className="h-[100px]">
                    <div className="grid grid-cols-3 gap-2">
                      <div className="flex items-center gap-2">
                        <p className="text-sm text-[#242424]">1 BHK</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <p className="text-sm text-[#242424]">2 BHK</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <p className="text-sm text-[#242424]">2.5 BHK</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <p className="text-sm text-[#242424]">3 BHK</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <p className="text-sm text-[#242424]">3.5 BHK</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <p className="text-sm text-[#242424]">4 BHK</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <p className="text-sm text-[#242424]">5 BHK</p>
                      </div>
                    </div>
                  </ScrollArea>
                </TableCell>
                <TableCell className="p-4">
                  <p className="text-sm text-[#242424]">-</p>
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="bg-[#FAFAF9] p-4">
                  <div className="flex items-center gap-2">
                    <Image
                      src={"/assets/icons/Project Amenities.svg"}
                      width={20}
                      height={20}
                      alt=""
                      priority
                    />
                    <span className="text-sm font-semibold text-[#242424]">
                      Project Amenities
                    </span>
                  </div>
                </TableCell>
                <TableCell className="p-4">
                  <ScrollArea className="h-[110px]">
                    <div className="grid gap-2">
                      <div className="flex items-center gap-2">
                        <Image
                          src={"/assets/icons/Adult Swimming Pool.svg"}
                          width={20}
                          height={20}
                          alt=""
                          priority
                        />
                        <p className="text-sm  font-normal text-[#242424]">
                          Swimming pool
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <Image
                          src={"/assets/icons/Clubhouse.svg"}
                          width={20}
                          height={20}
                          alt=""
                          priority
                        />
                        <p className="text-sm  font-normal text-[#242424]">
                          Clubhouse
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <Image
                          src={"/assets/icons/Gymnasium.svg"}
                          width={20}
                          height={20}
                          alt=""
                          priority
                        />
                        <p className="text-sm  font-normal text-[#242424]">
                          Gymnasium
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <Image
                          src={"/assets/icons/Indoor Games room.svg"}
                          width={20}
                          height={20}
                          alt=""
                          priority
                        />
                        <p className="text-sm  font-normal text-[#242424]">
                          Indoor games room
                        </p>
                      </div>
                    </div>
                  </ScrollArea>
                </TableCell>
                <TableCell className="border p-4">
                  <ScrollArea className="h-[110px]">
                    <div className="grid gap-2">
                      <div className="flex items-center gap-2">
                        <Image
                          src={"/assets/icons/Adult Swimming Pool.svg"}
                          width={20}
                          height={20}
                          alt=""
                          priority
                        />
                        <p className="text-sm  font-normal text-[#242424]">
                          Swimming pool
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <Image
                          src={"/assets/icons/Clubhouse.svg"}
                          width={20}
                          height={20}
                          alt=""
                          priority
                        />
                        <p className="text-sm  font-normal text-[#242424]">
                          Clubhouse
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <Image
                          src={"/assets/icons/Gymnasium.svg"}
                          width={20}
                          height={20}
                          alt=""
                          priority
                        />
                        <p className="text-sm  font-normal text-[#242424]">
                          Gymnasium
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <Image
                          src={"/assets/icons/Indoor Games room.svg"}
                          width={20}
                          height={20}
                          alt=""
                          priority
                        />
                        <p className="text-sm  font-normal text-[#242424]">
                          Indoor games room
                        </p>
                      </div>
                    </div>
                  </ScrollArea>
                </TableCell>
                <TableCell className="p-4">
                  <p className="text-sm text-[#242424]">-</p>
                </TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </div>
        <div className="flex md:hidden">
          <Table className="border bg-[#fff]">
            <TableHeader>
              <TableRow>
                <TableHead className="p-4">
                  <div className=" relative w-52">
                    <Image
                      src={"/assets/image/compare-img.png"}
                      width={100}
                      height={100}
                      alt=""
                      priority
                      className="m-auto w-full"
                    />
                    <Icon
                      name="LuHeart"
                      className="absolute right-4 top-4 z-10 h-5 w-5 fill-[#fff]"
                    />
                    <div className="m-auto my-2 flex items-center justify-center gap-2">
                      <h4 className="text-sm font-semibold text-[#242424]">
                        C 304, Oberoi Splendor
                      </h4>
                    </div>
                  </div>
                </TableHead>
                <TableHead className=" border p-4">
                  <div className="relative w-52">
                    <Image
                      src={"/assets/image/compare-img.png"}
                      width={100}
                      height={100}
                      alt=""
                      priority
                      className="m-auto w-full"
                    />
                    <Icon
                      name="LuX"
                      className="absolute -right-1 -top-2 h-6 w-6 rounded-full border border-[#ddd] bg-[#FAFAF9] p-1 text-xs font-medium text-[#FF6161]"
                    />
                    <div className="m-auto my-2 flex items-center justify-center gap-2">
                      <h4 className="text-sm font-semibold text-[#242424]">
                        C 304, Oberoi Splendor
                      </h4>
                    </div>
                    <Icon
                      name="LuHeart"
                      className="absolute right-4 top-4 z-10 h-5 w-5 fill-[#fff]"
                    />
                  </div>
                </TableHead>
                <TableHead className="p-4">
                  <div className="grid w-52 items-center gap-3">
                    <h4 className="text-center text-sm font-semibold text-[#242424]">
                      Select project 2
                    </h4>
                    <Select>
                      <SelectTrigger className="w-auto text-xs">
                        <SelectValue placeholder="Select Locality" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectGroup>
                          <SelectLabel>Select Locality</SelectLabel>
                          <SelectItem value="none">None</SelectItem>
                        </SelectGroup>
                      </SelectContent>
                    </Select>
                    <Select>
                      <SelectTrigger className="w-auto text-xs">
                        <SelectValue placeholder="Select Project" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectGroup>
                          <SelectLabel>Select Project</SelectLabel>
                          <SelectItem value="none">None</SelectItem>
                        </SelectGroup>
                      </SelectContent>
                    </Select>
                  </div>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <TableRow>
                <TableCell className="bg-[#FAFAF9] p-4">
                  <div className="flex items-center gap-2">
                    <Image
                      src={"/assets/icons/Developer.svg"}
                      width={20}
                      height={20}
                      alt=""
                      priority
                    />
                    <span className="text-xs font-semibold text-[#242424]">
                      Developer
                    </span>
                  </div>
                </TableCell>
                <TableCell className="bg-[#FAFAF9] p-4">
                  <div className="flex items-center gap-2">
                    <Image
                      src={"/assets/icons/Developer.svg"}
                      width={20}
                      height={20}
                      alt=""
                      priority
                    />
                    <span className="text-xs font-semibold text-[#242424]">
                      Developer
                    </span>
                  </div>
                </TableCell>
                <TableCell className="bg-[#FAFAF9] p-4"></TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="p-4">
                  <p className="text-xs text-[#242424]">Oberoi Realty</p>
                </TableCell>
                <TableCell className="border p-4">
                  <p className="text-xs text-[#242424]">Peninsula Land Ltd.</p>
                </TableCell>
                <TableCell className="p-4">
                  <p className="text-xs text-[#242424]">-</p>
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="bg-[#FAFAF9] p-4">
                  <div className="flex items-center gap-2">
                    <Image
                      src={"/assets/icons/Location.svg"}
                      width={20}
                      height={20}
                      alt=""
                      priority
                    />
                    <span className="text-sm font-semibold text-[#242424]">
                      Location
                    </span>
                  </div>
                </TableCell>
                <TableCell className="bg-[#FAFAF9] p-4">
                  <div className="flex items-center gap-2">
                    <Image
                      src={"/assets/icons/Location.svg"}
                      width={20}
                      height={20}
                      alt=""
                      priority
                    />
                    <span className="text-sm font-semibold text-[#242424]">
                      Location
                    </span>
                  </div>
                </TableCell>
                <TableCell className="bg-[#FAFAF9] p-4"></TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="bg-[#FAFAF9] p-4">
                  <p className="text-xs font-semibold text-[#242424]">Region</p>
                </TableCell>
                <TableCell className=" border bg-[#FAFAF9] p-4">
                  <p className="text-xs font-semibold text-[#242424]">Region</p>
                </TableCell>
                <TableCell className="bg-[#FAFAF9] p-4">
                  <p className="text-xs text-[#242424]">-</p>
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="p-4">
                  <p className="text-xs text-[#242424]">Andheri</p>
                </TableCell>
                <TableCell className="border p-4">
                  <p className="text-xs text-[#242424]">Andheri</p>
                </TableCell>
                <TableCell className="p-4">
                  <p className="text-xs text-[#242424]">-</p>
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell className=" bg-[#FAFAF9] p-4">
                  <p className="text-xs font-semibold text-[#242424]">
                    Sub-Region
                  </p>
                </TableCell>
                <TableCell className="border bg-[#FAFAF9] p-4">
                  <p className="text-xs font-semibold text-[#242424]">
                    Sub-Region
                  </p>
                </TableCell>
                <TableCell className="bg-[#FAFAF9] p-4">
                  <p className="text-xs text-[#242424]">-</p>
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="p-4">
                  <p className="text-xs text-[#242424]">Jogeshwari</p>
                </TableCell>
                <TableCell className="border p-4">
                  <p className="text-xs text-[#242424]">Andheri West</p>
                </TableCell>
                <TableCell className="p-4">
                  <p className="text-xs text-[#242424]">-</p>
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="bg-[#FAFAF9] p-4">
                  <p className="text-xs font-semibold text-[#242424]">
                    Locality
                  </p>
                </TableCell>
                <TableCell className="border bg-[#FAFAF9] p-4">
                  <p className="text-xs font-semibold text-[#242424]">
                    Locality
                  </p>
                </TableCell>
                <TableCell className="bg-[#FAFAF9] p-4">
                  <p className="text-xs text-[#242424]">-</p>
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="p-4">
                  <p className="text-xs text-[#242424]">JVRL</p>
                </TableCell>
                <TableCell className="border p-4">
                  <p className="text-xs text-[#242424]">Versova</p>
                </TableCell>
                <TableCell className="p-4">
                  <p className="text-xs text-[#242424]">-</p>
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="bg-[#FAFAF9] p-4">
                  <div className="flex items-center gap-2">
                    <Image
                      src={"/assets/icons/Project Type.svg"}
                      width={20}
                      height={20}
                      alt=""
                      priority
                    />
                    <span className="text-sm font-semibold text-[#242424]">
                      Project Type
                    </span>
                  </div>
                </TableCell>
                <TableCell className="bg-[#FAFAF9] p-4">
                  <div className="flex items-center gap-2">
                    <Image
                      src={"/assets/icons/Project Type.svg"}
                      width={20}
                      height={20}
                      alt=""
                      priority
                    />
                    <span className="text-sm font-semibold text-[#242424]">
                      Project Type
                    </span>
                  </div>
                </TableCell>
                <TableCell className="bg-[#FAFAF9] p-4"></TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="p-4">
                  <p className="text-xs text-[#242424]">Gated with amenities</p>
                </TableCell>
                <TableCell className="border p-4">
                  <p className="text-xs text-[#242424]">Gated with amenities</p>
                </TableCell>
                <TableCell className="p-4">
                  <p className="text-xs text-[#242424]">-</p>
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="bg-[#FAFAF9] p-4">
                  <div className="flex items-center gap-2">
                    <Image
                      src={"/assets/icons/Completion Date.svg"}
                      width={20}
                      height={20}
                      alt=""
                      priority
                    />
                    <span className="text-sm font-semibold text-[#242424]">
                      Completion Date
                    </span>
                  </div>
                </TableCell>
                <TableCell className="bg-[#FAFAF9] p-4">
                  <div className="flex items-center gap-2">
                    <Image
                      src={"/assets/icons/Completion Date.svg"}
                      width={20}
                      height={20}
                      alt=""
                      priority
                    />
                    <span className="text-sm font-semibold text-[#242424]">
                      Completion Date
                    </span>
                  </div>
                </TableCell>
                <TableCell className="bg-[#FAFAF9] p-4"></TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="p-4">
                  <p className="text-xs text-[#242424]">20 March, 2023</p>
                </TableCell>
                <TableCell className="border p-4">
                  <p className="text-xs text-[#242424]">20 October, 2023</p>
                </TableCell>
                <TableCell className="p-4">
                  <p className="text-xs text-[#242424]">-</p>
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="bg-[#FAFAF9] p-4">
                  <div className="flex items-center gap-2">
                    <Image
                      src={"/assets/icons/Age of Project.svg"}
                      width={20}
                      height={20}
                      alt=""
                      priority
                    />
                    <span className="text-sm font-semibold text-[#242424]">
                      Age of Project
                    </span>
                  </div>
                </TableCell>
                <TableCell className="bg-[#FAFAF9] p-4">
                  <div className="flex items-center gap-2">
                    <Image
                      src={"/assets/icons/Age of Project.svg"}
                      width={20}
                      height={20}
                      alt=""
                      priority
                    />
                    <span className="text-sm font-semibold text-[#242424]">
                      Age of Project
                    </span>
                  </div>
                </TableCell>
                <TableCell className="bg-[#FAFAF9] p-4"></TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="p-4">
                  <p className="text-xs text-[#242424]">10 Months</p>
                </TableCell>
                <TableCell className="border p-4">
                  <p className="text-xs text-[#242424]">1 Year, 3 months</p>
                </TableCell>
                <TableCell className="p-4">
                  <p className="text-xs text-[#242424]">-</p>
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="bg-[#FAFAF9] p-4">
                  <div className="flex items-center gap-2">
                    <Image
                      src={"/assets/icons/Plot Area.svg"}
                      width={20}
                      height={20}
                      alt=""
                      priority
                    />
                    <span className="text-sm font-semibold text-[#242424]">
                      Plot Area
                    </span>
                  </div>
                </TableCell>
                <TableCell className="bg-[#FAFAF9] p-4">
                  <div className="flex items-center gap-2">
                    <Image
                      src={"/assets/icons/Plot Area.svg"}
                      width={20}
                      height={20}
                      alt=""
                      priority
                    />
                    <span className="text-sm font-semibold text-[#242424]">
                      Plot Area
                    </span>
                  </div>
                </TableCell>
                <TableCell className="bg-[#FAFAF9] p-4"></TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="p-4">
                  <p className="text-xs text-[#242424]">1.2 acres</p>
                </TableCell>
                <TableCell className="border p-4">
                  <p className="text-xs text-[#242424]">4500 Square Meters</p>
                </TableCell>
                <TableCell className="p-4">
                  <p className="text-xs text-[#242424]">-</p>
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="bg-[#FAFAF9] p-4">
                  <div className="flex items-center gap-2">
                    <Image
                      src={"/assets/icons/No of Towers.svg"}
                      width={20}
                      height={20}
                      alt=""
                      priority
                    />
                    <span className="text-sm font-semibold text-[#242424]">
                      No. of Towers
                    </span>
                  </div>
                </TableCell>
                <TableCell className="bg-[#FAFAF9] p-4">
                  <div className="flex items-center gap-2">
                    <Image
                      src={"/assets/icons/No of Towers.svg"}
                      width={20}
                      height={20}
                      alt=""
                      priority
                    />
                    <span className="text-sm font-semibold text-[#242424]">
                      No. of Towers
                    </span>
                  </div>
                </TableCell>
                <TableCell className="bg-[#FAFAF9] p-4"></TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="p-4">
                  <p className="text-xs text-[#242424]">20</p>
                </TableCell>
                <TableCell className="border p-4">
                  <p className="text-xs text-[#242424]">15</p>
                </TableCell>
                <TableCell className="p-4">
                  <p className="text-xs text-[#242424]">-</p>
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="bg-[#FAFAF9] p-4">
                  <div className="flex items-center gap-2">
                    <Image
                      src={"/assets/icons/Total no of Apartments.svg"}
                      width={20}
                      height={20}
                      alt=""
                      priority
                    />
                    <span className="text-sm font-semibold text-[#242424]">
                      Total no. of Apartments
                    </span>
                  </div>
                </TableCell>
                <TableCell className="bg-[#FAFAF9] p-4">
                  <div className="flex items-center gap-2">
                    <Image
                      src={"/assets/icons/Total no of Apartments.svg"}
                      width={20}
                      height={20}
                      alt=""
                      priority
                    />
                    <span className="text-sm font-semibold text-[#242424]">
                      Total no. of Apartments
                    </span>
                  </div>
                </TableCell>
                <TableCell className="bg-[#FAFAF9] p-4"></TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="p-4">
                  <p className="text-xs text-[#242424]">2000</p>
                </TableCell>
                <TableCell className="border p-4">
                  <p className="text-xs text-[#242424]">1500</p>
                </TableCell>
                <TableCell className="p-4">
                  <p className="text-xs text-[#242424]">-</p>
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="bg-[#FAFAF9] p-4">
                  <div className="flex items-center gap-2">
                    <Image
                      src={"/assets/icons/Configuration Available.svg"}
                      width={20}
                      height={20}
                      alt=""
                      priority
                    />
                    <span className="text-sm font-semibold text-[#242424]">
                      Configuration Available
                    </span>
                  </div>
                </TableCell>
                <TableCell className="bg-[#FAFAF9] p-4">
                  <div className="flex items-center gap-2">
                    <Image
                      src={"/assets/icons/Configuration Available.svg"}
                      width={20}
                      height={20}
                      alt=""
                      priority
                    />
                    <span className="text-sm font-semibold text-[#242424]">
                      Configuration Available
                    </span>
                  </div>
                </TableCell>
                <TableCell className="bg-[#FAFAF9] p-4"></TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="p-4">
                  <ScrollArea className="h-[100px]">
                    <div className="grid grid-cols-3 gap-2">
                      <div className="flex items-center gap-2">
                        <p className="text-sm text-[#242424]">1 BHK</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <p className="text-sm text-[#242424]">2 BHK</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <p className="text-sm text-[#242424]">2.5 BHK</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <p className="text-sm text-[#242424]">3 BHK</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <p className="text-sm text-[#242424]">3.5 BHK</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <p className="text-sm text-[#242424]">4 BHK</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <p className="text-sm text-[#242424]">5 BHK</p>
                      </div>
                    </div>
                  </ScrollArea>
                </TableCell>
                <TableCell className="border p-4">
                  <ScrollArea className="h-[100px]">
                    <div className="grid grid-cols-3 gap-2">
                      <div className="flex items-center gap-2">
                        <p className="text-sm text-[#242424]">1 BHK</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <p className="text-sm text-[#242424]">2 BHK</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <p className="text-sm text-[#242424]">2.5 BHK</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <p className="text-sm text-[#242424]">3 BHK</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <p className="text-sm text-[#242424]">3.5 BHK</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <p className="text-sm text-[#242424]">4 BHK</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <p className="text-sm text-[#242424]">5 BHK</p>
                      </div>
                    </div>
                  </ScrollArea>
                </TableCell>
                <TableCell className="p-4">
                  <p className="text-xs text-[#242424]">-</p>
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="bg-[#FAFAF9] p-4">
                  <div className="flex items-center gap-2">
                    <Image
                      src={"/assets/icons/Project Amenities.svg"}
                      width={20}
                      height={20}
                      alt=""
                      priority
                    />
                    <span className="text-sm font-semibold text-[#242424]">
                      Project Amenities
                    </span>
                  </div>
                </TableCell>
                <TableCell className="bg-[#FAFAF9] p-4">
                  <div className="flex items-center gap-2">
                    <Image
                      src={"/assets/icons/Project Amenities.svg"}
                      width={20}
                      height={20}
                      alt=""
                      priority
                    />
                    <span className="text-sm font-semibold text-[#242424]">
                      Project Amenities
                    </span>
                  </div>
                </TableCell>
                <TableCell className="bg-[#FAFAF9] p-4"></TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="p-4">
                  <ScrollArea className="h-[110px]">
                    <div className="grid gap-2">
                      <div className="flex items-center gap-2">
                        <Image
                          src={"/assets/icons/Adult Swimming Pool.svg"}
                          width={20}
                          height={20}
                          alt=""
                          priority
                        />
                        <p className="text-sm  font-normal text-[#242424]">
                          Swimming pool
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <Image
                          src={"/assets/icons/Clubhouse.svg"}
                          width={20}
                          height={20}
                          alt=""
                          priority
                        />
                        <p className="text-sm  font-normal text-[#242424]">
                          Clubhouse
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <Image
                          src={"/assets/icons/Gymnasium.svg"}
                          width={20}
                          height={20}
                          alt=""
                          priority
                        />
                        <p className="text-sm  font-normal text-[#242424]">
                          Gymnasium
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <Image
                          src={"/assets/icons/Indoor Games room.svg"}
                          width={20}
                          height={20}
                          alt=""
                          priority
                        />
                        <p className="text-sm  font-normal text-[#242424]">
                          Indoor games room
                        </p>
                      </div>
                    </div>
                  </ScrollArea>
                </TableCell>
                <TableCell className="border p-4">
                  <ScrollArea className="h-[110px]">
                    <div className="grid gap-2">
                      <div className="flex items-center gap-2">
                        <Image
                          src={"/assets/icons/Adult Swimming Pool.svg"}
                          width={20}
                          height={20}
                          alt=""
                          priority
                        />
                        <p className="text-sm  font-normal text-[#242424]">
                          Swimming pool
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <Image
                          src={"/assets/icons/Clubhouse.svg"}
                          width={20}
                          height={20}
                          alt=""
                          priority
                        />
                        <p className="text-sm  font-normal text-[#242424]">
                          Clubhouse
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <Image
                          src={"/assets/icons/Gymnasium.svg"}
                          width={20}
                          height={20}
                          alt=""
                          priority
                        />
                        <p className="text-sm  font-normal text-[#242424]">
                          Gymnasium
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <Image
                          src={"/assets/icons/Indoor Games room.svg"}
                          width={20}
                          height={20}
                          alt=""
                          priority
                        />
                        <p className="text-sm  font-normal text-[#242424]">
                          Indoor games room
                        </p>
                      </div>
                    </div>
                  </ScrollArea>
                </TableCell>
                <TableCell className="p-4">
                  <p className="text-xs text-[#242424]">-</p>
                </TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </div>
        <ScrollBar orientation="horizontal" />
      </ScrollArea>
    </>
  );
};

export default Compare;
