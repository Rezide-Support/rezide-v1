import { Card } from "@/components/ui/card";
import React from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Icon } from "@/components/elements/Icon";

interface TeamBox {
  name?: string;
  image?: string;
  linkdin?: string;
  about?: React.ReactElement;
  descption?: React.ReactElement;
  onClick?: () => void; // Add onClick prop
}

const TeamBox = ({ name, image, linkdin, about, descption, onClick }: TeamBox) => {
  return (
    <Card className="relative h-[300px] rounded-3xl border border-gray-300 shadow-2xl bg-[#333333]">
      <figure>
        <Image
          src={`${image}`}
          width={200}
          height={299}
          alt={`${name}`}
          className="h-[299px] w-full rounded-3xl object-cover object-top"
          priority
        />
      </figure>
      <div className="absolute right-4 top-4 ">
        <Button
          variant={"outline"}
          className="group h-12 border-none bg-[#333333] p-2 text-base font-semibold text-white shadow-none"
          asChild
        >
          <Link
            href={`${linkdin ? linkdin : ""}`}
            className="p-4 text-base text-muted-foreground"
            target={`${linkdin ? "_blank" : "_self"}`}
            onClick={(e) => e.stopPropagation()} // Prevent navigation when clicking LinkedIn
          >
            <Icon name="LuLinkedin" className="group-hover:stroke-black h-5 w-5 stroke-white" />
          </Link>
        </Button>
      </div>
      <div className="absolute bottom-4 left-4 ">
        <Button
          variant={"outline"}
          className="h-10 border-none bg-[#333333] p-2 text-base font-semibold text-white shadow-none cursor-pointer"
          onClick={onClick} // Use the onClick prop instead of Modal
        >
          {name}
        </Button>
      </div>
    </Card>
  );
};

export default TeamBox;