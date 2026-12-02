import { Card, CardDescription, CardFooter } from "@/components/ui/card";
import React from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const ClientBox = () => {
  return (
    <Card className="w-full rounded-3xl p-4 md:p-5">
      <CardDescription className="text-base leading-relaxed md:text-lg">
        <p className="">
          Paul delivered beyond our expectations. Not only did they create a
          beautiful and functional product, but he also provided invaluable
          design insights. His passion for design really shows in the final
          result.
        </p>
      </CardDescription>
      <CardFooter className="mt-4 px-0 md:mt-5">
        <div className="grid grid-cols-1 gap-3 md:flex">
          <Avatar className="h-10 w-10 md:h-12 md:w-12">
            <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
            <AvatarFallback>CN</AvatarFallback>
          </Avatar>
          <div>
            <h3 className="text-xl font-semibold">Jake R.</h3>
            <p className="text-base text-muted-foreground">
              Real Estate Broker at BuildStone Realty
            </p>
          </div>
        </div>
      </CardFooter>
    </Card>
  );
};

export default ClientBox;
