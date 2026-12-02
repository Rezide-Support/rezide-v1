import React from "react";
import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";

export const Logo = ({className}:{className?:string}) => {
  return (
    <Link
      href="/"
    className={cn("relative h-10 w-full max-w-[128px] overflow-hidden", className)}
    >
      <Image
        src="/rezide-logo.png"
        alt="Logo"
        sizes="100vw"
        fill
        className="h-full w-full object-contain"
        priority
      />
    </Link>
  );
};
