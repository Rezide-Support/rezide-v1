import React from "react";
import { cn } from "@/lib/utils";
import SectionTitle from "@/components/elements/SectionTitle";
import SectionSubTitle from "@/components/elements/SectionSubTitle";
import SectionLink from "@/components/elements/SectionLink";
import SectionButton from "@/components/elements/SectionButton";

interface SectionProps {
  className?: string;
  children?: React.ReactNode;
  content?: () => React.ReactNode;
  footer?: () => React.ReactNode;
  isPadding?:boolean
}

const Section = ({ className, children, content, footer, isPadding }: SectionProps) => {
  return (
    <section className={cn("", className)}>
      <div className={`container mx-auto ${isPadding?'px-0':'px-2'} md:px-8`}>
        {content && content()}
        {children}
        {footer && footer()}
      </div>
    </section>
  );
};

export default Section;
