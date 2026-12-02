"use client";
import React from "react";
import Link from "next/link";

import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/elements/Icon";
import { CompareCard } from "@/components/elements/CompareCard";
import { useAppSelector } from "@/lib/hooks";
import { cn } from "@/lib/utils";

export const CompareAction = () => {
  const { userInfo } = useAppSelector((state) => state.auth);
  const listings = useAppSelector((state) => state.compare?.listings);
  const projects = useAppSelector((state) => state.compare?.projects);
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  const compareCount = (listings?.length || 0) + (projects?.length || 0);
  const buttonClassName = cn(
    "relative rounded-full border border-primary px-2.5 py-1 text-primary"
  );
  const iconClassName = cn("h-4 w-4");

  return (
    <HoverCard openDelay={100}>
      <HoverCardTrigger asChild>
        <Button variant="ghost" className={buttonClassName}>
          <Icon name="LuScale" className={iconClassName} />
          {mounted && userInfo && compareCount > 0 ? (
            <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-xs text-primary-foreground">
              {compareCount}
            </span>
          ) : null}
        </Button>
      </HoverCardTrigger>
      {mounted && userInfo && (
        <HoverCardContent align="end" className="rounded-md" asChild>
          <div className="w-80">
            
            <CompareCard
              listings={listings}
              projects={projects}
              compareCount={compareCount}
            />
          </div>
        </HoverCardContent>
      )}
    </HoverCard>
  );
};
