import React from "react";
import { Card, CardContent, CardHeader } from "../ui/card";
import Image from "next/image";

const ResourceCard = () => {
  return (
    <>
      <Card className="overflow-hidden lg:max-w-screen-sm">
        <CardHeader className="p-0">
          <div className="h-[285px] object-cover">
            <Image
              src={"/assets/image/resource-1.png"}
              width={306}
              height={285}
              alt=""
              className="h-full w-full object-cover"
            />
          </div>
        </CardHeader>
        <CardContent className="p-0 px-3 py-3">
          <h3 className="truncate font-semibold">Selecting the right broker</h3>
          <p className="text-xs font-medium text-muted-foreground">
            7 mins read
          </p>
        </CardContent>
      </Card>
    </>
  );
};

export default ResourceCard;
