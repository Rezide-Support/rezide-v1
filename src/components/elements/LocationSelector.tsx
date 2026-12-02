"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import { ChevronDown } from "lucide-react"

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useIsMobile } from "@/hooks/use-mobile"
import { useDispatch, useSelector } from "react-redux"
import { RootState } from "@reduxjs/toolkit/query"
import { setLocation } from "@/lib/slice/locationSlice"

interface Location {
  id: string
  name: string
  image: string
}

const locations: Location[] = [
  {
    id: "Mumbai",
    name: "Mumbai",
    image: "/navbar/mumbai.png",
  },
  {
    id: "Thane",
    name: "Thane",
    image: "/navbar/thane.png",
  },
  {
    id: "Navi Mumbai",
    name: "Navi Mumbai",
    image: "/navbar/navi.png",
  },
]

export function LocationSelector() {
  const dispatch = useDispatch();
  const [value, setValue] = useState("Mumbai");
  const location = useSelector((state: any) => state.location.location);
  const isMobile = useIsMobile();

  useEffect(() => {
    dispatch(setLocation(value));
  }, [value, dispatch]);

  return (
    <Select value={value} onValueChange={setValue}>
    <SelectTrigger className="w-[110px] bg-transparent border-none shadow-none">
      <SelectValue>{locations.find((loc) => loc.id === value)?.name || "Select location"}</SelectValue>
      {/* <ChevronDown className="ml-2 h-4 w-4 opacity-50" /> */}
    </SelectTrigger>
    <SelectContent className="bg-white p-2" align="center">
      <div className="grid  md:grid-cols-3 gap-2 sm:gap-4 ">
        {locations.map((location) => (
          <SelectItem
            key={location.id}
            isVisible={false}
            value={location.id}
            className="flex sm:flex-col items-center shadow w-full h-full justify-center gap-3 sm:gap-2 p-2 rounded-lg cursor-pointer hover:bg-gray-50 data-[state=checked]:bg-gray-100 focus:bg-gray-50"
          >
            <div className={`relative w-10 ${location.id === "Navi Mumbai" ? "left-4" : "left-0"} h-10 sm:w-12 sm:h-12 overflow-hidden rounded-full`}>
              <Image src={location.image} alt={location.name} fill className="object-cover" />
            </div>
            <div>
            <p className="text-xs font-medium text-center text-nowrap">{location.name}</p>

            </div>
          </SelectItem>
        ))}
      </div>
    </SelectContent>
  </Select>
  )
}

