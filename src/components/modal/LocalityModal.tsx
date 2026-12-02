"use client";
import React from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Separator } from "../ui/separator";
import { ScrollArea } from "../ui/scroll-area";
import Link from "next/link";
import { useIsMobile } from "@/hooks/use-mobile";
import { DrawerMenu } from "../elements/DrawerMenu";

interface LocalityModalProps {
  className?: string;
  linkName?: string;
  titleName?: string;
  description?: string;
}

export function LocalityModal({
  className,
  linkName,
  titleName,
  description,
}: LocalityModalProps) {
  const isMobile=useIsMobile()
  return (
<>
{isMobile?(<>
<DrawerMenu
title={titleName||''}
content={()=>
<div className="p-4">
  <p className="mb-3 text-sm font-medium text-muted-foreground">
  {description}
</p>
</div>
}
>
<Button asChild variant={"outline"} className="rounded-lg ">
          <Link
            href="#"
            className="w-28 text-xs font-normal md:text-sm"
          >
            Read More
          </Link>
        </Button>
</DrawerMenu>

</>):(<>

    <Dialog>
      <DialogTrigger asChild>
        <Button asChild variant={"outline"} className="rounded-lg ">
          <Link
            href="#"
            className="w-28 text-xs font-normal md:text-sm"
          >
            Read More
          </Link>
        </Button>
      </DialogTrigger>
      <DialogContent className="h-[600px] sm:max-w-[750px] md:h-auto">
        <ScrollArea>
          <DialogHeader className=" justify-center sm:text-center">
            <DialogTitle>{titleName}</DialogTitle>
          </DialogHeader>
          <Separator className="my-3 md:my-4" />
          <div className="">
            <p className="mb-3 text-sm font-medium text-muted-foreground">
              {description}
            </p>
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
</>)}
</>
  );
}
