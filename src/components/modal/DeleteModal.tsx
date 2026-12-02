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
import { Card, CardContent, CardFooter, CardHeader } from "../ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { AddressModal } from "./AddressModal";
import { address } from "@/data/Data";
import { Icon } from "../elements/Icon";
import { Badge } from "../ui/badge";

export function DeleteModal() {
  return (
    <Dialog>
      <DialogTrigger asChild>Modal</DialogTrigger>
      <DialogContent className="h-[600px] sm:max-w-[350px] md:h-auto">
        Otp
      </DialogContent>
    </Dialog>
  );
}
