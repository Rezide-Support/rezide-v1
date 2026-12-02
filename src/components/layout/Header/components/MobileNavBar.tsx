"use client";
import React from "react";

import {
  Sheet,
  SheetContent,
  SheetClose,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetOverlay,
  SheetPortal,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

import { Icon } from "@/components/elements/Icon";
import { Button } from "@/components/ui/button";
import { Logo } from "./Logo";
import { brokerLink, navLink } from "./NavLink";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { useRouter } from "next/navigation";

export const MobileNavBar = () => {
  const [isOpen, setIsOpen] = React.useState<boolean>(false);
  const router=useRouter()

  const [openSubMenu, setOpenSubMenu] = React.useState<boolean>(false);

  return (
    <>
      <Sheet>
        <SheetTrigger asChild>
          <Button
            variant={"ghost"}
            className="rounded-md border border-border px-2 py-1"
          >
            <Icon name="LuMenu" className="h-6 w-6" />
          </Button>
        </SheetTrigger>

        <SheetContent
          className="mx-2 my-4 rounded-sm bg-primary-foreground p-1"
          side={"top"}
        >
          <div>
            <div className="flex items-center justify-between">
              <Logo />
            </div>

            <ul className="mt-4 px-3">
              {navLink.map((item, index) => (
                <li onClick={()=>{router.push(`${item.path}`)}}  key={index} className="border-b py-3 text-sm uppercase">
                  <a href={item.path} className="w-full">{item.title}</a>
                </li>
              ))}
              <li className="py-3 text-sm uppercase">
                <Link
                  href="https://brokers.rezide.in/"
                  target="_blank"
                  className="mb-2 flex items-center justify-between"
                  onClick={() => setOpenSubMenu(!openSubMenu)}
                >
                  Broker&apos;s Corner
                  {/* <Icon name="LuChevronDown" className="h-4 w-4" /> */}
                </Link>
                {/* <div
                  className={cn(
                    "grid grid-rows-[0fr] transition-[grid-template-rows] duration-200 ease-in-out",
                    openSubMenu && "grid-rows-[1fr]"
                  )}
                >
                  <ul className="m-0 space-y-2 overflow-hidden px-2">
                    {brokerLink.map((item, index) => (
                      <li
                        key={index}
                        className="border-b py-2 text-sm uppercase last:border-b-transparent"
                      >
                        <a href={item.path} target="_blank">
                          {item.title}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div> */}
              </li>
            </ul>
          </div>
        </SheetContent>
      </Sheet>

      {/* <div
        className={cn(
          "bg-primary-foreground border-border absolute left-0 right-0 top-0 z-[999] mx-auto grid w-[calc(100%-0.825rem)] -translate-y-full grid-rows-[0fr] rounded-md border p-2 transition-all duration-200",
          isOpen && "top-3 translate-y-0 grid-rows-[1fr]"
        )}
      >
         <div className="overflow-hidden">
          <div className="flex items-center justify-between">
            <Logo />
            <Button variant={"ghost"} onClick={() => setIsOpen(false)}>
              <Icon name="LuX" />
            </Button>
          </div>

          <ul className="mt-4 px-3">
            {navLink.map((item, index) => (
              <li key={index} className="border-b py-3 text-sm uppercase">
                <a href={item.path}>{item.title}</a>
              </li>
            ))}
            <li className="py-3 text-sm uppercase">
              <a
                href="#"
                className="mb-2 flex items-center justify-between"
                onClick={() => setOpenSubMenu(!openSubMenu)}
              >
                Broker&apos;s Corner
                <Icon name="LuChevronDown" className="h-4 w-4" />
              </a>

              <div
                className={cn(
                  "grid grid-rows-[0fr] transition-[grid-template-rows] duration-200 ease-in-out",
                  openSubMenu && "grid-rows-[1fr]"
                )}
              >
                <ul className="m-0 space-y-2 overflow-hidden px-2">
                  {brokerLink.map((item, index) => (
                    <li
                      key={index}
                      className="border-b py-2 text-sm uppercase last:border-b-transparent"
                    >
                      <a href={item.path}>{item.title}</a>
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          </ul>
        </div>
      </div> */}
    </>
  );
};
