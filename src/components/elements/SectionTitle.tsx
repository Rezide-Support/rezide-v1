import React, { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SectionTitleProps {
  className?: string;
  title?: ReactNode; // <-- allow JSX too
}

const SectionTitle = ({ className, title }: SectionTitleProps) => {
  return (
    <div>
      <h2
        className={cn(
          "text-base font-semibold text-[#000] lg:text-xl xl:text-2xl",
          className
        )}
      >
        {title}
      </h2>
    </div>
  );
};

export default SectionTitle;
