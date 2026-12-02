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

export type SheetMenuProps = {
  children?: React.ReactNode;
  title: string;
  description?: string;
  mainClassName?: string;
  contentClassName?: string;
  HeaderClassName?: string;
  FooterClassName?: string;
  content: () => React.ReactNode;
  footer?: () => React.ReactNode;
  isSheetOpen: boolean;
  setIsSheetOpen: React.Dispatch<React.SetStateAction<boolean>>;
};

export const SheetMenu = ({
  children,
  title,
  description,
  mainClassName,
  contentClassName,
  HeaderClassName,
  FooterClassName,
  content,
  footer,
  isSheetOpen,
  setIsSheetOpen,
}: SheetMenuProps) => {
  return (
    <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
      <SheetTrigger asChild>{children}</SheetTrigger>
      <SheetContent className={cn("", mainClassName)}>
        <SheetHeader className={cn("", HeaderClassName)}>
          <div className="flex items-center justify-start gap-2">
            <SheetClose>
              <Icon name="LuChevronLeft" className="text-[#0803FF]" />
            </SheetClose>
            <SheetTitle className="text-base">{title}</SheetTitle>
          </div>
        </SheetHeader>
        <div className={cn("", contentClassName)}>{content()}</div>
        {footer && (
          <SheetFooter className={cn("", FooterClassName)}>
            {footer()}
          </SheetFooter>
        )}
      </SheetContent>
    </Sheet>
  );
};
