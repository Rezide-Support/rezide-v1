import { Card, CardFooter, CardHeader } from "@/components/ui/card";
import React from "react";

interface CoreIdea {
  title?: string;
  desc?: React.ReactElement;
  descDesktop?: React.ReactElement;
}
const CoreIdea = ({ title, desc, descDesktop }: CoreIdea) => {
  return (
    <Card className="w-full">
      <CardHeader className="text-center text-sm md:text-base font-semibold text-black  md:text-left p-3 md:p-6">
        {title}
      </CardHeader>
      <CardFooter className="flex text-black lg:hidden text-sm text-center">
        <p>{desc}</p>
      </CardFooter>
      <CardFooter className="hidden text-black lg:flex">
        <p>{descDesktop}</p>
      </CardFooter>
    </Card>
  );
};

export default CoreIdea;
