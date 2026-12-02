"use client";
import React, { useState } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import SectionTitle from "@/components/elements/SectionTitle";
import { Button } from "@/components/ui/button";
import { useAppSelector, useAppStore } from "@/lib/hooks";
import { useGetUserByUserIdQuery } from "@/lib/slice/api/userApiSlice";
import { PasswordChange } from "@/components/modal/PasswordChange";
import { useRouter } from "next/navigation";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Calendar } from "@/components/ui/calendar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { useEditUserMutation } from "@/lib/slice/api/userApiSlice";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { Router } from "next/router";
import { Icon } from "@/components/elements/Icon";
import { ScrollArea } from "@/components/ui/scroll-area";
import Link from "next/link";
import Image from "next/image";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

const formSchema = z.object({
  password: z.string().min(2, {
    message: "New password must be at least 8 characters.",
  }),
  confirm_password: z.string().min(2, {
    message: "please enter password must be valid.",
  }),
});

interface ResponseWithErrorMessage {
  error?: {
    data?: {
      message?: string;
    };
  };
}

export const ChangePassword = () => {
  const router = useRouter();
  const store = useAppStore();
  const [isOpen, setIsOpen] = React.useState<boolean>(false);
  const [isSuccess, setIsSuccess] = React.useState<boolean>(false);
  const { userInfo } = useAppSelector((state) => state.auth);
  const [visiblePass, setVisiblePass] = React.useState(false);
  const [visibleCPass, setVisibleCPass] = React.useState(false);
  const [error, setError] = React.useState<any>("");

  const { data: user, refetch } = useGetUserByUserIdQuery(userInfo?.data?.id, {
    skip: !userInfo?.data?.id,
    refetchOnMountOrArgChange: true,
  });

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      password: "",
      confirm_password: "",
    },
  });

  const toggleModal = () => {
    setIsOpen(!isOpen);
  };
  const toggleModal2 = () => {
    setIsSuccess(!isSuccess);
  };

  const modalOpen = () => {
    setIsOpen(!isOpen);
  };

  const [editUser] = useEditUserMutation();
  // 2. Define a submit handler.
  const onSubmit: any = async (values: z.infer<typeof formSchema>) => {
    setError("");
    let { password, confirm_password } = values;
    const user_id = userInfo?.data?.id;

    if (password === confirm_password) {
      try {
        const res = await editUser({
          id: user_id,
          password,
        });
        if (res) {
          const resWithErrorMessage = res as ResponseWithErrorMessage;
          if (resWithErrorMessage.error) {
            const errorMessage = resWithErrorMessage.error.data?.message;
            toast.success(errorMessage);
            setError(errorMessage);
          } else {
            toast.success("Update successfully!");
            form.reset();
            setIsOpen(false);
            setIsSuccess(!isSuccess);
          }
        }
      } catch (error) {
        console.log(error);
      }
    } else {
      toast.success("Error : Passwword & Confirm password not match!");
      setError("Error : Passwword & Confirm password not match!");
    }
  };
  return (
    <div className={cn("mt-5 p-4")}>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
          <div className="my-5 grid grid-cols-1 items-center justify-between gap-4">
            <FormField
              control={form.control}
              name="password"
              render={({ field }) => (
                <FormItem>
                  <FormControl>
                    <div
                      className={cn(
                        "flex flex-wrap items-center rounded-md border border-input focus-within:outline-none focus-within:ring-1 focus-within:ring-ring",
                        `${error ? ` border-red-600` : ``}`
                      )}
                    >
                      <Input
                        type={visiblePass ? "text" : "password"}
                        {...field}
                        placeholder="Enter new password"
                        className={cn(
                          "flex h-10 w-full flex-1 rounded-md border-none bg-transparent px-3 py-2 text-sm outline-none placeholder:text-muted-foreground focus-visible:ring-0 disabled:cursor-not-allowed disabled:opacity-50"
                        )}
                      />

                      <Button
                        type="button"
                        variant={"ghost"}
                        className="hover:bg-transparent hover:text-secondary-foreground focus:outline-none focus:ring-0 focus:ring-ring disabled:pointer-events-none disabled:opacity-50"
                        onClick={() => setVisiblePass(!visiblePass)}
                      >
                        <Icon name={visiblePass ? "LuEyeOff" : "LuEye"} />
                      </Button>
                    </div>
                  </FormControl>

                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="confirm_password"
              render={({ field }) => (
                <FormItem>
                  <FormControl>
                    <div
                      className={cn(
                        "flex flex-wrap items-center rounded-md border border-input focus-within:outline-none focus-within:ring-1 focus-within:ring-ring",
                        `${error ? ` border-red-600` : ``}`
                      )}
                    >
                      <Input
                        type={visibleCPass ? "text" : "password"}
                        {...field}
                        placeholder="Enter confirm password"
                        className="flex h-10 w-full flex-1 rounded-md border-none bg-transparent px-3 py-2 text-sm outline-none placeholder:text-muted-foreground focus-visible:ring-0 disabled:cursor-not-allowed disabled:opacity-50"
                      />

                      <Button
                        type="button"
                        variant={"ghost"}
                        className="hover:bg-transparent hover:text-secondary-foreground focus:outline-none focus:ring-0 focus:ring-ring disabled:pointer-events-none disabled:opacity-50"
                        onClick={() => setVisibleCPass(!visibleCPass)}
                      >
                        <Icon name={visibleCPass ? "LuEyeOff" : "LuEye"} />
                      </Button>
                    </div>
                  </FormControl>

                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" className="w-full">
              Save Changes
            </Button>
          </div>
        </form>
      </Form>
    </div>
  );
};
