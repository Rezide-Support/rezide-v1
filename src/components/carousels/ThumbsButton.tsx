import Image from "next/image";
import React from "react";

type PropType = {
  selected: boolean;
  index: number;
  image: string;
  onClick: () => void;
};

export const Thumb: React.FC<PropType> = (props) => {
  const { selected, index, image, onClick } = props;

  return (
    <Image
      onClick={onClick}
      src={image}
      width={100}
      height={100}
      className="h-[100px] w-full cursor-pointer object-cover"
      priority
      alt=""
    />
  );
};
