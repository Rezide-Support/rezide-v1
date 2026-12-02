import React, { Children } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import Image from "next/image";
import { FaTimesCircle } from "react-icons/fa";
import { Button } from "../ui/button";

interface LightBoxProps {
  children?: any;
  image?: any;
}

const LightBox = ({ children, image }: LightBoxProps) => {
  return (
    <Dialog>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="h-[500px] rounded-xl border-none bg-transparent p-0 lg:max-w-[900px]">
        <button type="button" className="absolute right-3 top-3">
          <FaTimesCircle className="h-6 w-6 fill-white" />
        </button>
        <div className="grid">
          <Image
            src={`${image}`}
            alt=""
            width={900}
            height={500}
            className=" h-[500px] w-full rounded-xl bg-secondary object-cover"
            priority
          />
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default LightBox;
