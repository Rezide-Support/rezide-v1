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

export type DrawerMenuProps = {
  children?: React.ReactNode;
  title: string;
  description?: string;
  contentClassName?: string;
  content: () => React.ReactNode;
  footer?: () => React.ReactNode;
  isOpen?:boolean;
  setIsOpen?:any;
};

export const DrawerMenu = ({
  children,
  title,
  description,
  contentClassName,
  content,
  footer,
  isOpen,
  setIsOpen
}: DrawerMenuProps) => {
  return (
    <Drawer open={isOpen} onOpenChange={setIsOpen}>
      {children&&(

      <DrawerTrigger asChild>{children}</DrawerTrigger>
      )}
      <DrawerContent className={cn(contentClassName)}>
        <div className="flex items-center w-full justify-between border-b">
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
