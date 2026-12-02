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
import CarouselLightBox from "../carousels/CarouselLightBox";
import { FaTimesCircle } from "react-icons/fa";

interface LightBoxProps {
  children?: any;
  imageOne?: any;
  imageTwo?: any;
  imageThree?: any;
}

const LightBoxSlider = ({
  children,
  imageOne,
  imageTwo,
  imageThree,
}: LightBoxProps) => {
  const data = [imageOne, imageTwo, imageThree];
  const [open, setOpen] = React.useState(false);
  return (
    <Dialog open={open} onOpenChange={() => setOpen(!open)}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="h-[500px] rounded-xl border-none bg-transparent p-0 lg:max-w-[900px]">
        <button
          type="button"
          onClick={() => setOpen(false)}
          className="pointer-events-auto absolute right-3 top-3 z-10 inline-flex h-8 w-8 items-center justify-center rounded-full"
        >
          <FaTimesCircle className="h-6 w-6 rounded-full bg-black fill-white" />
        </button>
        <div className="grid">
          <CarouselLightBox data={data} />
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default LightBoxSlider;
