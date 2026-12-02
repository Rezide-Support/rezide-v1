"use client";
import React, { useState } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import SectionTitle from "@/components/elements/SectionTitle";
import { Button } from "@/components/ui/button";
import Dashboard from "./Dashboard";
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
import { DrawerMenu } from "@/components/elements/DrawerMenu";
import { ChangePassword } from "@/components/elements/ChangePassword";
import { VisuallyHidden } from "@radix-ui/react-visually-hidden";

const formSchema = z.object({
  password: z.string().min(2, {
    message: "New password must be at least 8 characters.",
  }),
  confirm_password: z.string().min(2, {
    message: "please enter password must be valid.",
  }),
});

interface PasswordChangeProps {
  children?: any;
  phone?: any;
}

interface ResponseWithErrorMessage {
  error?: {
    data?: {
      message?: string;
    };
  };
}

const ProfileList = () => {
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
  console.log("shri", user);

  return (
    <>
      <Dashboard>
        <div className="my-5 border border-[#BDBDBD] p-3 lg:my-0 lg:border-none lg:p-0">
          <div className="mt-6 hidden items-center justify-between lg:flex">
            <SectionTitle title="Profile" className="" />
            <Link
              href="/dashboard/profile/form"
              className="font-semibold text-[#0803FF]"
            >
              Edit Profile
            </Link>
          </div>
          <Separator className="my-3 hidden lg:block" />
          <div className="flex justify-center lg:justify-start">
            <Avatar className="h-28 w-28">
              {user?.image ? (
                <>
                  <Image
                    src={`${user && `https://api.rezide.in/v1/admin/file/upload/` + user?.image}`}
                    alt=""
                    fill
                    priority
                  />
                </>
              ) : (
                <AvatarFallback>
                  {user &&
                    `${user?.firstname.charAt(0)}${user?.lastname.charAt(0)}`}
                </AvatarFallback>
              )}
            </Avatar>
          </div>
          <div>
            <form className="my-5">
              <div className="mt-5 grid grid-cols-1 items-center justify-between gap-10 lg:grid-cols-2">
                <div className="border-b border-[#C6C6C6]">
                  <SectionTitle
                    title="First Name"
                    className="mb-2 xl:text-lg"
                  />
                  <div className="flex items-center gap-1">
                    {/* <p className="my-2 text-[#242424]">Mr.</p> */}
                    <p className="my-2 flex-1 text-[#242424]">{`${user ? user?.firstname : userInfo?.data?.firstname}`}</p>
                  </div>
                </div>
                <div className="border-b border-[#C6C6C6]">
                  <SectionTitle
                    title=" Last Name"
                    className="mb-2 xl:text-lg"
                  />
                  <p className="my-2 text-[#242424]">{`${user ? user?.lastname : userInfo?.data?.lastname}`}</p>
                </div>
              </div>
              <div className="mt-5 grid grid-cols-1 items-center justify-between gap-10 lg:grid-cols-2">
                <div className="border-b border-[#C6C6C6]">
                  <SectionTitle
                    title=" Mobile Number"
                    className="mb-2 xl:text-lg"
                  />
                  <p className="my-2 text-[#242424]">{`${user ? user?.phone : userInfo?.data?.phone}`}</p>
                </div>
                <div className="border-b border-[#C6C6C6]">
                  <SectionTitle
                    title=" Secondary Mobile Number"
                    className="mb-2 xl:text-lg"
                  />
                  <p className="my-2 text-[#242424]">{`${user && user?.phone2 ? user?.phone2 : `/`}`}</p>
                </div>
                <div className="border-b border-[#C6C6C6]">
                  <SectionTitle title=" Email ID" className="mb-2 xl:text-lg" />

                  <p className="my-2 text-[#242424]">{`${user && user?.email ? user?.email : "Email ID"}`}</p>
                </div>
                <div className="border-b border-[#C6C6C6]">
                  <SectionTitle
                    title=" Secondary Email ID"
                    className="mb-2 xl:text-lg"
                  />
                  <p className="my-2 text-[#242424]">{`${user && user?.email2 ? user?.email2 : `/`}`}</p>
                </div>
                <div className="">
                  <div className="relative">
                    <div className="hidden lg:flex">
                      <Button type="button" onClick={() => modalOpen()}>
                        Change Password
                      </Button>
                    </div>
                    <div className="flex lg:hidden">
                      <DrawerMenu
                        title="Change Password"
                        contentClassName="max-h-[90vh]"
                        content={() => (
                          <div className="mx-auto w-full max-w-md overflow-auto">
                            <ChangePassword />
                          </div>
                        )}
                      >
                        <Button type="button">Change Password</Button>
                      </DrawerMenu>
                    </div>
                  </div>
                </div>
              </div>
            </form>
          </div>
          <Button asChild className="flex lg:hidden">
            <Link href="/dashboard/profile/form">Edit</Link>
          </Button>
        </div>
      </Dashboard>
      <Dialog open={isOpen}>
        <DialogContent className="h-[600px] sm:max-w-[450px] md:h-auto">
          <VisuallyHidden>
            <DialogTitle />
          </VisuallyHidden>
          <button
            onClick={toggleModal}
            className={`${isOpen ? `z-10 flex` : `-z-10 hidden`} -mr-[13px] -mt-[14px] justify-end bg-[#fff]`}
          >
            <Icon name="LuX" className="h-5 w-5" />
          </button>
          <ScrollArea>
            <Form {...form}>
              <form
                onSubmit={form.handleSubmit(onSubmit)}
                className="space-y-8"
              >
                <DialogHeader className="justify-center sm:text-center">
                  <DialogTitle>Change Password</DialogTitle>
                  {/* <DialogDescription>
                  Please enter the verification code sent to {phone}
                </DialogDescription> */}
                </DialogHeader>
                <Separator className="my-3 md:my-4" />
                <div>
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
                                `${error ? `border-red-600` : ``}`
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
                                <Icon
                                  name={visiblePass ? "LuEyeOff" : "LuEye"}
                                />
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
                                `${error ? `border-red-600` : ``}`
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
                                <Icon
                                  name={visibleCPass ? "LuEyeOff" : "LuEye"}
                                />
                              </Button>
                            </div>
                          </FormControl>

                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                </div>
                <DialogFooter>
                  <Button type="submit" className="w-full">
                    Save Changes
                  </Button>
                </DialogFooter>
              </form>
            </Form>
          </ScrollArea>
        </DialogContent>
      </Dialog>
      <Dialog open={isSuccess}>
        <DialogContent className="h-[200px] sm:max-w-[350px] md:h-[250px]">
          <button
            onClick={toggleModal2}
            className={`${isSuccess ? `z-10 flex` : `-z-10 hidden`} -mr-[13px] -mt-[14px] justify-end bg-[#fff]`}
          >
            <Icon name="LuX" className="h-5 w-5" />
          </button>
          <div className="">
            <div>
              <div className="m-auto flex h-10 w-10 justify-center rounded-full bg-[#68C93B]">
                <Icon
                  name="LuCheck"
                  className="m-auto flex h-8 w-8 items-center justify-center stroke-white"
                />
              </div>
            </div>
            <SectionTitle
              title="Password update successfully!"
              className="mt-5 text-center text-base xl:text-base"
            />
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default ProfileList;
