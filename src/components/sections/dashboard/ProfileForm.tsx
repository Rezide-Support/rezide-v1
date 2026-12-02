"use client";
import React from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import Link from "next/link";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { cn } from "@/lib/utils";

import { Button } from "@/components/ui/button";
import Dashboard from "./Dashboard";
import SectionTitle from "@/components/elements/SectionTitle";
import { Icon } from "@/components/elements/Icon";
import { useAppSelector, useAppStore } from "@/lib/hooks";
import { useGetSalutationsQuery } from "@/lib/slice/api/repositoryApiSlice";
import { ImageModal } from "@/components/modal/ImageModal";
import {
  useEditUserMutation,
  useGetUserByUserIdQuery,
  useGetUserQuery,
} from "@/lib/slice/api/userApiSlice";
import { toast } from "sonner";
import { PhoneInput } from "@/components/elements/PhoneInput";
import { redirect, useRouter } from "next/navigation";
import { DrawerMenu } from "@/components/elements/DrawerMenu";
import ImageUpload from "@/components/elements/ImageUpload";
import Image from "next/image";

interface ResponseWithErrorMessage {
  error?: {
    data?: {
      message?: string;
    };
  };
}

const formSchema = z.object({
  salutation: z.string(),
  firstname: z.string().min(2, {
    message: "Firstname must be at least 4 characters.",
  }),
  lastname: z.string().min(2, {
    message: "Firstname must be at least 4 characters.",
  }),
  phone: z.string().min(2, {
    message: "phone must be at least 10 characters.",
  }),
  phone2: z.string().or(z.literal("")),
  email: z.string(),
  email2: z.string().or(z.literal("")),
});

const ProfileForm = () => {
  const [error, setError] = React.useState<any>("");
  const { replace } = useRouter();
  const router = useRouter();
  const store = useAppStore();
  const { userInfo } = useAppSelector((state) => state.auth);

  const { data: salutations } = useGetSalutationsQuery({});

  const { data: user, refetch } = useGetUserByUserIdQuery(userInfo?.data?.id, {
    refetchOnMountOrArgChange: true,
  });

  // React.useEffect(() => refetch, []);

  const salutation = user?.salutation ? user?.salutation : "";
  const firstname = user?.firstname ? user?.firstname : "";
  const lastname = user?.lastname ? user?.lastname : "";
  const email = user?.email ? user?.email : "";
  const phone = user?.phone ? user?.phone : "";
  const email2 = user?.email2 ? user?.email2 : "";
  const phone2 = user?.phone2 ? user?.phone2 : "";

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      salutation: salutation,
      firstname: firstname,
      lastname: lastname,
      email: email,
      phone: phone,
      email2: email2,
      phone2: phone2,
    },
  });

  const [editUser] = useEditUserMutation();
  // 2. Define a submit handler.
  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    let { salutation, firstname, lastname, email, phone, email2, phone2 } =
      values;
    const user_id = userInfo?.data?.id;
    const Removephone = phone.replace(/\+/g, "");
    const Removephone2 = phone2.replace(/\+/g, "");
    try {
      const res = await editUser({
        id: user_id,
        salutation,
        firstname,
        lastname,
        email,
        phone: Removephone,
        email2,
        phone2: Removephone2,
      });
      if (res) {
        const resWithErrorMessage = res as ResponseWithErrorMessage;
        if (resWithErrorMessage.error) {
          const errorMessage = resWithErrorMessage.error.data?.message;
          toast.success(errorMessage);
        } else {
          toast.success("Update successfully!");
          form.reset();
          router.replace("/dashboard/profile");
        }
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <Dashboard>
      <div className="my-5 border border-[#BDBDBD] p-3 lg:my-0 lg:border-none lg:p-0">
        <div className="mt-6 hidden items-center justify-between lg:flex">
          <SectionTitle title="Profile" className="" />
        </div>
        <Separator className="my-3 hidden lg:block" />
        <div className="hidden justify-center lg:flex lg:justify-start">
          <ImageModal data={user} />
        </div>
        <div className="flex justify-center lg:hidden lg:justify-start">
          <DrawerMenu
            title="User Image Upload"
            contentClassName="max-h-[90vh]"
            content={() => (
              <div className="mx-auto w-full max-w-md overflow-auto">
                <ImageUpload data={user} />
              </div>
            )}
          >
            <Avatar className="relative h-28 w-28 cursor-pointer">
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

              <div className="z-1 absolute bottom-2 right-4 rounded-full border border-[#EAEAEA] bg-[#EAEAEA] p-2">
                <Icon name="LuCamera" />
              </div>
            </Avatar>
          </DrawerMenu>
        </div>
        <div>
          {error && (
            <p
              id=":r1r:-form-item-message"
              className="text-center text-[0.8rem] font-medium text-destructive"
            >
              {error}
            </p>
          )}
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)}>
              <div className="my-5 grid grid-cols-1 items-center justify-between gap-8 lg:grid-cols-2">
                <div className="flex items-end">
                  <div>
                    <FormField
                      control={form.control}
                      name="salutation"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>First Name</FormLabel>
                          <Select
                            onValueChange={field.onChange}
                            defaultValue={field.value}
                          >
                            <SelectTrigger className="bg-transaprent flex h-10 w-[100px] flex-1 rounded-md border border-input p-[10px] px-3 py-2 text-sm shadow-none outline-none placeholder:text-muted-foreground focus-within:outline-none focus-within:ring-1 focus-within:ring-ring">
                              <SelectValue placeholder="salutation" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectGroup>
                                {salutations !== undefined &&
                                  salutations.data.length > 0 &&
                                  salutations.data.map(
                                    (item: any, index: number) => {
                                      return (
                                        <SelectItem
                                          key={index}
                                          value={item?._id}
                                        >
                                          {item?.name}
                                        </SelectItem>
                                      );
                                    }
                                  )}
                              </SelectGroup>
                            </SelectContent>
                          </Select>
                          <FormDescription></FormDescription>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                  <div className="flex-1">
                    <FormField
                      control={form.control}
                      name="firstname"
                      render={({ field }) => (
                        <FormItem>
                          <FormControl>
                            <Input
                              type="text"
                              placeholder="Please enter firstname"
                              {...field}
                              className="bg-transaprent flex h-10 w-full flex-1 rounded-md border border-input p-2 px-3 py-2 text-sm shadow-none outline-none placeholder:text-muted-foreground focus-within:outline-none focus-within:ring-1 focus-within:ring-ring"
                            />
                          </FormControl>
                          <FormDescription></FormDescription>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                </div>
                <FormField
                  control={form.control}
                  name="lastname"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Last Name</FormLabel>
                      <FormControl>
                        <Input
                          type="text"
                          placeholder="Please enter lastname"
                          {...field}
                          className="bg-transaprent flex h-10 w-full flex-1 rounded-md border border-input p-2 px-3 py-2 text-sm shadow-none outline-none placeholder:text-muted-foreground focus-within:outline-none focus-within:ring-1 focus-within:ring-ring"
                        />
                      </FormControl>
                      <FormDescription></FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="phone"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Mobile Number</FormLabel>
                      <FormControl>
                        <PhoneInput
                          value={field.value}
                          onValueChange={field.onChange}
                        />
                      </FormControl>
                      <FormDescription></FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="phone2"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Secondary Mobile Number</FormLabel>
                      <FormControl>
                        <PhoneInput
                          value={field.value}
                          onValueChange={field.onChange}
                        />
                      </FormControl>
                      <FormDescription></FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Email ID</FormLabel>
                      <FormControl>
                        <Input
                          type="email"
                          placeholder="Please enter email id"
                          {...field}
                          className="bg-transaprent flex h-10 w-full flex-1 rounded-md border border-input p-2 px-3 py-2 text-sm shadow-none outline-none placeholder:text-muted-foreground focus-within:outline-none focus-within:ring-1 focus-within:ring-ring"
                        />
                      </FormControl>
                      <FormDescription></FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="email2"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Secondary Email ID</FormLabel>
                      <FormControl>
                        <Input
                          type="email"
                          placeholder="Please enter secondary email id"
                          {...field}
                          className="bg-transaprent flex h-10 w-full flex-1 rounded-md border border-input p-2 px-3 py-2 text-sm shadow-none outline-none placeholder:text-muted-foreground focus-within:outline-none focus-within:ring-1 focus-within:ring-ring"
                        />
                      </FormControl>
                      <FormDescription></FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <div className="flex items-center justify-start gap-8">
                <Button type="reset" variant="outline" className="w-full">
                  Cancel
                </Button>
                <Button type="submit" className="w-full">
                  Save
                </Button>
              </div>
            </form>
          </Form>
        </div>
      </div>
    </Dashboard>
  );
};

export default ProfileForm;
