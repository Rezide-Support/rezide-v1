import React from "react";
import { cn } from "@/lib/utils";

interface SectionSubTitleProps {
  className?: string;
  title?: string;
}

const SectionSubTitle = ({ className, title }: SectionSubTitleProps) => {
  return (
    <p className={cn("text-sm font-normal text-[#6A6A6A]", className)}>
      {title ? title : null}
    </p>
  );
};

export default SectionSubTitle;
