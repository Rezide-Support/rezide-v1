import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import Image from "next/image";

interface ModalContent {
  children?: React.ReactNode;
  name?: string;
  image?: string;
  linkdin?: string;
  about?: React.ReactElement;
  descption?: React.ReactElement;
}

export function Modal({
  children,
  name,
  image,
  linkdin,
  about,
  descption,
}: ModalContent) {
  const isDesktop = useMediaQuery("(min-width: 992px)");
  function reduceText(text:string, maxLength = 650) {
    if (text.length <= maxLength) {
      return text; // No need to trim
    }
    return text.substring(0, maxLength).trim() + "..."; // Trim and add ellipsis
  }
  return (
    <Dialog>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="h-[600px] w-[378px] min-w-[378px] md:w-[500px] md:min-w-[500px] lg:h-auto lg:w-[900px] lg:min-w-[900px]">
        {/* <ScrollArea className="h-[600px] lg:h-auto"> */}
        <div className="grid grid-cols-1 lg:h-auto lg:grid-cols-2">
          <div className="hidden md:block">
            <figure>
              <Image
                src={`${image}`}
                alt={`${name}`}
                width={500}
                height={500}
                priority
              />
            </figure>
          </div>
          <div className="">
            <h2 className="px-5 text-2xl font-semibold text-black">{name}</h2>
            <p className="mt-2 px-5 text-sm text-muted-foreground">{about}</p>
            <div className="mt-5">
              {/* <p className="mt-2 px-5 text-lg font-medium">About</p> */}
              <Separator className="my-4" />
              <div className="px-5 pb-4">
                <p className="text-sm md:text-base text-muted-foreground">
                  {descption}
                  {/* {isDesktop
                    ? descption
                      ? reduceText(descption)
                      : null
                    : descption
                      ? reduceText(descption, 520)
                      : null} */}
                </p>
              </div>
            </div>
          </div>
        </div>
        {/* </ScrollArea> */}
      </DialogContent>
    </Dialog>
  );
}
