import React from "react";
import { Button } from "../ui/button";
import Link from "next/link";
import { Icon } from "./Icon";
import { cn } from "@/lib/utils";

interface SectionButtonProps {
  className?: string;
  title?: string;
  link?: string;
}

const SectionButton = ({ className, title, link }: SectionButtonProps) => {
  return (
    <Button variant={"outline"} asChild className={cn("w-full", className)}>
      <Link href={link ? link : "#"} className="flex justify-center gap-2">
        <span>{title ? title : null}</span>
        <Icon name="LuArrowRight" className="stroke-black" />
      </Link>
    </Button>
  );
};

export default SectionButton;
