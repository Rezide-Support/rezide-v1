"use client";
import React from "react";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { ScrollArea } from "../ui/scroll-area";
import { Card } from "../ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { Icon } from "../elements/Icon";
import { Input } from "../ui/input";
import ImageUploadForm from "../elements/ImageUploadForm";
import Image from "next/image";
import { useEditUserMutation } from "@/lib/slice/api/userApiSlice";
import { toast } from "sonner";
import { useAppSelector } from "@/lib/hooks";
import { useRouter } from "next/navigation";

interface ImageModalProps {
  data?: any;
}

interface ResponseWithErrorMessage {
  error?: {
    data?: {
      message?: string;
    };
  };
}

export function ImageModal({ data }: ImageModalProps) {
  const [selectedFiles, setSelectedFiles] = React.useState<File[]>([]);
  const { userInfo } = useAppSelector((state) => state.auth);
  const user_id = userInfo?.data?.id;
  const router = useRouter();

  const handleFileChange = async (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const files = event.target.files?.[0];

    const formData = new FormData();
    if (files) {
      formData.append("files", files);
    }

    try {
      const response = await fetch(
        "https://api.rezide.in/v1/admin/file/upload/files/mobile",
        {
          method: "POST",
          body: formData,
        }
      );
      if (response.ok) {
        const result = await response.json();
        const key = result[0]?.Key?.replace("projects/", "");
        try {
          const res = await editUser({
            id: user_id,
            image: key,
          });
          if (res) {
            const resWithErrorMessage = res as ResponseWithErrorMessage;
            if (resWithErrorMessage.error) {
              const errorMessage = resWithErrorMessage.error.data?.message;
              toast.success(errorMessage);
            } else {
              toast.success("Update successfully!");
              window.location.reload();
              // router.replace("/dashboard/profile/form");
            }
          }
        } catch (error) {
          console.log(error);
        }
      } else {
        console.error("Error uploading file");
      }
    } catch (error) {
      console.error("Error uploading file:", error);
    }
  };

  const [editUser] = useEditUserMutation();
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Avatar className="relative h-28 w-28 cursor-pointer">
          {data?.image ? (
            <>
              <Image
                src={`${data && `https://api.rezide.in/v1/admin/file/upload/` + data?.image}`}
                alt=""
                fill
                priority
              />
            </>
          ) : (
            <AvatarFallback>
              {data &&
                `${data?.firstname.charAt(0)}${data?.lastname.charAt(0)}`}
            </AvatarFallback>
          )}

          <div className=" z-1 absolute bottom-2 right-4 rounded-full border border-[#EAEAEA] bg-[#EAEAEA] p-2">
            <Icon name="LuCamera" />
          </div>
        </Avatar>
      </DialogTrigger>
      <DialogContent className="h-[600px] sm:max-w-[350px] md:h-auto">
        <ScrollArea>
          <div className="p-5">
            <Card className="p-4">
              <div className="grid items-end justify-center gap-4">
                <Avatar className="relative m-auto h-28 w-28">
                  {data?.image ? (
                    <>
                      <Image
                        src={`${data && `https://api.rezide.in/v1/admin/file/upload/` + data?.image}`}
                        alt=""
                        fill
                        priority
                      />
                    </>
                  ) : (
                    <AvatarFallback>
                      {data &&
                        `${data?.firstname.charAt(0)}${data?.lastname.charAt(0)}`}
                    </AvatarFallback>
                  )}
                </Avatar>
                <div>
                  <Input
                    type="file"
                    accept="image/*"
                    onChange={handleFileChange}
                  />
                </div>
              </div>
            </Card>
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
}
