import React from "react";
import { cn } from "@/lib/utils";
import { Button } from "../ui/button";
import Link from "next/link";
import { Icon } from "./Icon";

interface SectionLinkProps {
  className?: string;
  title?: string;
  href?: string;
}

const SectionLink = ({ className, title, href }: SectionLinkProps) => {
  return (
    <Button
      variant={"link"}
      asChild
      className={cn("px-0 text-[#0803FF]", className)}
    >
      <Link href={href ? href : "#"}>
        {title ? title : null}
        <Icon name="LuArrowRight" className="ml-1 stroke-[#0803FF]" />
      </Link>
    </Button>
  );
};

export default SectionLink;
