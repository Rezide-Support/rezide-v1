"use client";
import React from "react";
import { Icon } from "@/components/elements/Icon";
import { cn } from "@/lib/utils";
import { useScrollDirection } from "@/hooks/useScrollDirection";
import Link from "next/link";
import { DrawerMenu } from "@/components/elements/DrawerMenu";
import { Button } from "@/components/ui/button";
import { CompareCard } from "@/components/elements/CompareCard";
import { AccountList } from "@/components/elements/AccountList";
import { SheetMenu } from "@/components/elements/SheetMenu";
import { ScrollArea } from "@/components/ui/scroll-area";
import { FiltertList } from "@/components/elements/FilterList";
import { useAppDispatch, useAppSelector, useAppStore } from "@/lib/hooks";
import { useRouter } from "next/navigation";

export type SheetSignInProps = {
  children: React.ReactNode;
  content: () => React.ReactNode;
};

const SheetSignIn = ({ children, content }: SheetSignInProps) => {
  const [isSheetOpen, setIsSheetOpen] = React.useState<boolean>(false);

  return (
    <SheetMenu
      isSheetOpen={isSheetOpen}
      setIsSheetOpen={setIsSheetOpen}
      title="Sign In to your Rezide Account"
      mainClassName="p-0 w-full"
      HeaderClassName="fixed top-0 z-10 w-full border-b border-[#D4D4D4] bg-[#fff] p-4"
      contentClassName="w-full h-full p-2"
      FooterClassName="fixed bottom-0 z-10 w-full border-t border-[#D4D4D4] bg-[#fff] p-4"
      content={() => (
        <>
          <ScrollArea className="h-full">{content()}</ScrollArea>
        </>
      )}
    >
      {children}
    </SheetMenu>
  );
};

export default SheetSignIn;
