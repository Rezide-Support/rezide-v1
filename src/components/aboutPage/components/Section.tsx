import { cn } from "@/lib/utils";
import React from "react";

interface Section {
  className?: string;
  id?: string;
  children?: React.ReactNode;
}

const Section = ({ id, children, className }: Section) => {
  return (
    <section
      className={cn("grid h-dvh justify-center bg-black", className)}
      id={id}
    >
      {/* <section
      className={cn("grid h-auto md:h-auto lg:h-dvh justify-center bg-black", className)}
      id={id}
    > */}
      {children}
    </section>
  );
};

export default Section;
