"use client";
import React from "react";
import { NavBar } from "./components/NavBar";
import { Logo } from "./components/Logo";
import { Separator } from "@/components/ui/separator";
import { BrokersCorner } from "./components/BrokersCorner";
import { NavActions } from "./components/NavActions";
import Link from "next/link";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import Image from "next/image";
import { LocationSelector } from "@/components/elements/LocationSelector";
import { usePathname } from "next/navigation";
import { useAppSelector } from "@/lib/hooks";

const options = [
  { value: "Mumbai",image: "/navbar/mumbai.png", label: "Mumbai" },
  { value: "Thane",image: "/navbar/thane.png", label: "Thane" },
  { value: "Navi Mumbai",image: "/navbar/navi-mumbai.png", label: "Navi Mumbai" },
];

export const HeaderOne = () => {

  const pathname = usePathname();
  const filters=useAppSelector((state)=>state.filterData)
  console.log("nav filter", filters)

const getTextHeader = (text?: string) => {
  const t = (text ?? "").toLowerCase();

  if (t.includes("projects")) {
    return (
      <div className="font-semibold text-xl">
        Projects {filters.total_result!==0?(<>({filters.total_result})</>):(<></>)} 
      </div>
    );
  }

  if (t.includes("find-property")) {
    return (
      <div className="font-semibold text-xl">
        Properties
      </div>
    );
  }

  // Default fallback
  return null;
};


  // console.log("header", getTextHeader(pathname))
  return (
    <div id="header" className="sticky top-0 z-30 bg-secondary  py-3 shadow-sm">
      <div className="container mx-auto flex items-center justify-between px-2 lg:px-8">
        {/* <div className="block sm:hidden"> */}

      {getTextHeader(pathname)==null? (<Logo className="block sm:hidden"/>):<div className="lg:hidden">{getTextHeader(pathname)}</div> } 
        {/* </div> */}
        {/* <div className="hidden lg:block w-fit h-full"> */}
          <Logo className="hidden lg:block"/>
        {/* </div> */}
        

        <div className="hidden items-center space-x-4 lg:flex">
          {pathname==="/v2"&&(
            <>
            {/* <LocationSelector /> */}
            <Separator orientation="vertical" className="h-4" />
            </>
          )}
          
        
          <NavBar />
          <Separator orientation="vertical" className="h-4" />
          <BrokersCorner />
         {/* <Link href={'/'}>BROKER CORNER</Link> */}
        </div>

        <div>
          <NavActions />
        </div>
      </div>
    </div>
  );
};

export default HeaderOne;
