import React from "react";

import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import { Icon } from "./Icon";
import { cn } from "@/lib/utils";

export type DrawerMenuAutoProps = {
  title: string;
  description?: string;
  contentClassName?: string;
  content: () => React.ReactNode;
  footer?: () => React.ReactNode;
  isDrawerOpen: boolean;
  setIsDrawerOpen: React.Dispatch<React.SetStateAction<boolean>>;
};

export const DrawerMenuAuto = ({
  title,
  description,
  contentClassName,
  content,
  footer,
  isDrawerOpen,
  setIsDrawerOpen,
}: DrawerMenuAutoProps) => {
  return (
    <Drawer open={isDrawerOpen} onOpenChange={setIsDrawerOpen}>
      <DrawerContent className={cn(contentClassName)}>
        <div className="flex items-center justify-between border-b">
          <DrawerHeader>
            <DrawerTitle>{title}</DrawerTitle>
            {description && (
              <DrawerDescription>{description}</DrawerDescription>
            )}
          </DrawerHeader>
          <DrawerClose className="p-4">
            <Icon name="LuX" />
          </DrawerClose>
        </div>
        {content()}
        {footer && <DrawerFooter>{footer()}</DrawerFooter>}
      </DrawerContent>
    </Drawer>
  );
};
