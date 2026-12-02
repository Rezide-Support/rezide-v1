"use client";
import React from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { Separator } from "../ui/separator";
import { ScrollArea } from "../ui/scroll-area";
import Link from "next/link";
import { Card } from "../ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { rents } from "@/data/Data";
import { Icon } from "../elements/Icon";
import SectionTitle from "../elements/SectionTitle";
import { CarouselListingAgent } from "../carousels/CarouselListingAgent";
import { useGetBrokerQuery } from "@/lib/slice/api/listingApiSlice";
import Image from "next/image";
import copy from "clipboard-copy";

interface ShareModalProps {
  photos?: any;
  name?: string;
  id?: string;
  bhk?: string;
  children?: any;
  fullUrl?: any;
  price?: any;
}

export function ShareModal({
  photos,
  name,
  id,
  bhk,
  children,
  fullUrl,
  price,
}: ShareModalProps) {
  const [isCopied, setIsCopied] = React.useState(false);
  const [imageLoaded, setImageLoaded] = React.useState(false);

  const handleCopyClick = async () => {
    try {
      await copy(fullUrl);
      setIsCopied(true);
      // Reset isCopied after some time (e.g., 3 seconds)
      setTimeout(() => {
        setIsCopied(false);
      }, 5000); // 3000 milliseconds = 3 seconds
    } catch (error) {
      console.error("Failed to copy:", error);
    }
  };

  const image = photos
    ? `https://api.rezide.in/v1/admin/file/upload/${photos?.url}`
    : "/assets/image/empty.gif";

  const handleImageLoad = () => {
    setImageLoaded(true);
  };
  return (
    <Dialog>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="h-[600px] bg-[#F3F0F0] sm:max-w-[550px] md:h-auto">
        <SectionTitle title="Share this property" />
        <div className="flex h-[180px] items-center gap-4">
          <div>
            {imageLoaded ? (
              <Image
                src={image}
                alt=""
                height={180}
                width={180}
                priority
                className="h-[180px] rounded-xl object-cover"
                onLoad={handleImageLoad}
              />
            ) : (
              <Image
                src={`/assets/image/empty.gif`}
                alt=""
                height={180}
                width={180}
                priority
                className="h-[180px] rounded-xl object-cover"
                onLoad={handleImageLoad}
              />
            )}
          </div>
          <div>
            <h4 className="text-base text-muted-foreground">
              {name ? name : ``}
            </h4>
            <h4 className="text-base text-muted-foreground">
              {bhk ? bhk : ``}
            </h4>
            <h4 className="text-base text-muted-foreground">
              {price ? price : ``}
            </h4>
          </div>
        </div>
        <div className="mt-5 flex gap-2">
          <div className="w-full">
            <Button
              variant="outline"
              className="flex w-full gap-2 bg-[#fff] text-xs"
              onClick={handleCopyClick}
            >
              <Icon name="LuCopy" />
              <span> {isCopied ? "Copied!" : "Copy Link"}</span>
            </Button>
          </div>
          <div className="w-full">
            <Button
              asChild
              variant="outline"
              className=" flex w-full gap-2 bg-[#fff] text-xs"
            >
              <Link
                href={`mailto:?subject=${encodeURIComponent(`Share Property - ${name}`)}&body=${encodeURIComponent(`${fullUrl}`)}`}
                className="flex gap-2"
              >
                <Icon name="LuMessageSquare" />
                <span>Email</span>
              </Link>
            </Button>
          </div>
          <div className="w-full">
            <Button
              asChild
              variant="outline"
              className=" flex w-full gap-2 bg-[#fff] text-xs"
            >
              {/* <Link
                href={`https://wa.me/?text=${fullUrl}`}
                className="flex gap-2"
                target="_blank"
              >
                <Icon name="FaWhatsapp" />
                <span>Whatsapp</span>
              </Link> */}
              <Link
                href={`https://web.whatsapp.com/send?text=${fullUrl}`}
                className="flex gap-2"
                target="_blank"
              >
                <Icon name="FaWhatsapp" />
                <span>Whatsapp</span>
              </Link>
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
