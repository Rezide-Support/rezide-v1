"use client";
import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Separator } from "../ui/separator";
import { ScrollArea } from "../ui/scroll-area";
import Link from "next/link";
import { address } from "@/data/Data";
import { Icon } from "../elements/Icon";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";

interface AddressModalProps {
  className?: string;
  linkName?: string;
  titleName?: string;
  description?: any;
  subTitle?: string;
}

export function AddressModal({
  className,
  linkName,
  titleName,
  description,
  subTitle,
}: AddressModalProps) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant={"link"} className="p-0 text-[#1A73E8]">
          {linkName}
        </Button>
      </DialogTrigger>
      <DialogContent className="h-[600px] sm:max-w-[750px] md:h-auto">
        <ScrollArea>
          <DialogHeader className=" justify-center sm:text-center">
            <DialogTitle>{titleName}</DialogTitle>
            <p className="mb-3 text-sm font-medium text-muted-foreground">
              {subTitle}
            </p>
          </DialogHeader>
          {titleName || subTitle ? (
            <Separator className="my-3 md:my-4" />
          ) : null}
          <div className="flex flex-wrap items-stretch gap-3">
            {description &&
              description.length > 0 &&
              description.map((item: any, index: number) => (
                <Card key={index} className="flex-1">
                  <CardHeader>
                    <CardTitle className="capitalize">
                      {item.address_type || index === 0
                        ? "Registered Address"
                        : "Office Address"}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <address className="text-muted-foreground">
                      {item.line1},
                      <br />
                      {item.line2 ? (
                        <>
                          {item.line2},
                          <br />
                        </>
                      ) : (
                        ""
                      )}
                      {item.city} - {item.pincode}
                    </address>
                  </CardContent>
                </Card>
              ))}
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
}
