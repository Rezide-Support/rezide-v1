import React from "react";

import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Icon } from "./Icon";
import { cn } from "@/lib/utils";

export type SheetCommonProps = {
  title: string;
  description?: string;
  mainClassName?: string;
  contentClassName?: string;
  HeaderClassName?: string;
  FooterClassName?: string;
  content: () => React.ReactNode;
  isSheetOpen: boolean;
  setIsSheetOpen: React.Dispatch<React.SetStateAction<boolean>>;
};

export const SheetCommon = ({
  title,
  description,
  mainClassName,
  contentClassName,
  HeaderClassName,
  FooterClassName,
  content,
  isSheetOpen,
  setIsSheetOpen,
}: SheetCommonProps) => {
  return (
    <Sheet open={isSheetOpen} onOpenChange={() => setIsSheetOpen(!isSheetOpen)}>
      <SheetContent className={cn("", mainClassName)}>
        <SheetHeader className={cn("", HeaderClassName)}>
          <div className="flex items-center justify-start gap-2">
            <SheetClose>
              <Icon name="LuChevronLeft" className="text-[#0803FF]" />
            </SheetClose>
            <SheetTitle className="text-base">{title}</SheetTitle>
          </div>
        </SheetHeader>
        <div className={cn("mt-20", contentClassName)}>{content()}</div>
      </SheetContent>
    </Sheet>
  );
};
