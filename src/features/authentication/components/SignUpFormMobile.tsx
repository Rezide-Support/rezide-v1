"use client";
import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import Link from "next/link";
// import {
//   usePhoneInput,
//   CountryIso2,
//   defaultCountries,
//   parseCountry,
//   FlagImage,
//   CountryData,
//   PhoneInput,
// } from "react-international-phone";

import { PhoneInput } from "@/components/elements/PhoneInput";

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectTrigger,
  SelectContent,
  SelectItem,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { validatePhone } from "@/utils/validatePhone";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/elements/Icon";
import { cn } from "@/lib/utils";
import { useSendOTPMutation } from "@/lib/slice/api/userApiSlice";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { updateFormData } from "@/lib/slice/signUpSlice";
import { useDispatch } from "react-redux";
import { useAppDispatch, useAppSelector } from "@/lib/hooks";
import { useGetSalutationsQuery } from "@/lib/slice/api/repositoryApiSlice";
import { SheetCommon } from "@/components/elements/SheetCommon";
import { ScrollArea } from "@/components/ui/scroll-area";
import { DrawerMenuAuto } from "@/components/elements/DrawerMenuAuto";
import { SignUpOtpForm } from "./SignUpOtpForm";

const SignUpFormMobileSchema = z.object({
  user_role: z.string(),
  user_group: z.string(),
  salutation: z.string(),
  firstname: z
    .string()
    .min(2, { message: "First name must be at least 2 characters" }),
  lastname: z
    .string()
    .min(2, { message: "Last name must be at least 2 characters" }),
  email: z.string().min(1, "Please enter a valid email"),
  mobile: z.string().min(1, "Please enter a valid email"),
  password: z.string().min(1, "Please enter a valid password"),
  confirm_password: z.string().min(1, "Please enter a valid password"),
});

type SignUpFormMobileValues = z.infer<typeof SignUpFormMobileSchema>;

const defaultValues = {
  user_role: "customer",
  user_group: "64b263414a6652391296cb74",
  salutation: "",
  firstname: "",
  lastname: "",
  email: "",
  mobile: "",
  password: "",
};

export const SignUpFormMobile = () => {
  const { replace } = useRouter();
  const [value, setValue] = React.useState("");
  const [dialCode, setDialCode] = React.useState(() => void 0);
  const [visiblePass, setVisiblePass] = React.useState(false);
  const [visibleCPass, setVisibleCPass] = React.useState(false);
  const dispatch = useAppDispatch();
  const formData = useAppSelector((state) => state.formData);
  const [isDrawerOpen, setIsDrawerOpen] = React.useState<boolean>(false);

  const { data: getSalutations } = useGetSalutationsQuery({});

  const salutation = getSalutations !== undefined ? getSalutations?.data : "";

  const form = useForm<SignUpFormMobileValues>({
    resolver: zodResolver(SignUpFormMobileSchema),
    defaultValues,
    mode: "onChange",
  });

  const [sendOTP] = useSendOTPMutation();

  const onSubmit = async (data: SignUpFormMobileValues) => {
    let { confirm_password, mobile, ...rest } = data;
    const phone = mobile.replace(/\+/g, "");

    try {
      const res = await sendOTP(phone);
      if (res) {
        if ("data" in res) {
        }
        toast.success("OTP Sent!");
        dispatch(updateFormData({ phone, ...rest }));
        form.reset();
        setIsDrawerOpen(true);
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          <FormField
            control={form.control}
            name="salutation"
            render={({ field }) => (
              <FormItem>
                <FormControl>
                  <Select
                    onValueChange={field.onChange}
                    defaultValue={field.value}
                  >
                    <FormControl>
                      <SelectTrigger className="bg-transaprent flex h-10 w-full flex-1 rounded-md border border-input px-3 py-2 text-sm shadow-none outline-none placeholder:text-muted-foreground focus-within:outline-none focus-within:ring-1 focus-within:ring-ring">
                        <SelectValue placeholder="Select" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {salutation &&
                        salutation.length > 0 &&
                        salutation.map((item: any, index: number) => (
                          <SelectItem key={index} value={`${item._id}`}>
                            {item.name}
                          </SelectItem>
                        ))}
                    </SelectContent>
                  </Select>
                </FormControl>
                <FormMessage className="ml-1" />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="firstname"
            render={({ field }) => (
              <FormItem>
                <FormControl>
                  <Input
                    type="text"
                    placeholder="First Name"
                    {...field}
                    className="bg-transaprent flex h-10 w-full flex-1 rounded-md border border-input px-3 py-2 text-sm shadow-none outline-none placeholder:text-muted-foreground focus-within:outline-none focus-within:ring-1 focus-within:ring-ring"
                  />
                </FormControl>
                <FormMessage className="ml-1" />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="lastname"
            render={({ field }) => (
              <FormItem>
                <FormControl>
                  <Input
                    type="text"
                    placeholder="Last Name"
                    {...field}
                    className="bg-transaprent flex h-10 w-full flex-1 rounded-md border border-input px-3 py-2 text-sm shadow-none outline-none placeholder:text-muted-foreground focus-within:outline-none focus-within:ring-1 focus-within:ring-ring"
                  />
                </FormControl>
                <FormMessage className="ml-1" />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="mobile"
            render={({ field }) => (
              <FormItem>
                <FormControl>
                  <PhoneInput
                    value={field.value}
                    onValueChange={field.onChange}
                  />
                </FormControl>
                <FormMessage className="ml-1" />
              </FormItem>
            )}
          />
          {/* <FormField
          control={form.control}
          name="phone"
          render={({ field }) => (
            <FormItem>
              <FormControl>
                <div
                  className={cn(
                    "flex flex-wrap items-center rounded-md border border-input focus-within:outline-none focus-within:ring-1 focus-within:ring-ring"
                  )}
                >
                  <Select
                    onValueChange={(value: string) => {
                      setCountry(value as CountryIso2);
                    }}
                    defaultValue={country.iso2}
                    value={country.iso2}
                  >
                    <SelectTrigger
                      tabIndex={-1}
                      className={cn(
                        "flex w-auto max-w-[7rem] items-center rounded-none border-r border-transparent border-r-input px-3 shadow-none transition-all duration-200 focus-visible:ring-0"
                      )}
                      type="button"
                    >
                      <FlagImage iso2={country.iso2} className="mr-2 h-5 w-5" />
                      <span>{country.dialCode}</span>
                    </SelectTrigger>
                    <SelectContent>
                      {defaultCountries.map((c) => {
                        const country = parseCountry(c);
                        return (
                          <SelectItem key={country.iso2} value={country.iso2}>
                            <div className="flex items-center gap-2">
                              <FlagImage
                                iso2={country.iso2}
                                className="h-5 w-5"
                              />
                              <span>{country.name}</span>
                              <span>{country.dialCode}</span>
                            </div>
                          </SelectItem>
                        );
                      })}
                    </SelectContent>
                  </Select>

                  <Input
                    type="text"
                    {...field}
                    placeholder="Enter mobile number"
                    className="flex h-10 w-full flex-1 rounded-md border-none bg-transparent px-3 py-2 text-sm outline-none placeholder:text-muted-foreground focus-visible:ring-0 disabled:cursor-not-allowed disabled:opacity-50"
                  />
                </div>
              </FormControl>

              <FormMessage />
            </FormItem>
          )}
        /> */}
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormControl>
                  <Input
                    type="email"
                    placeholder="Email"
                    {...field}
                    className="bg-transaprent flex h-10 w-full flex-1 rounded-md border border-input px-3 py-2 text-sm shadow-none outline-none placeholder:text-muted-foreground focus-within:outline-none focus-within:ring-1 focus-within:ring-ring"
                  />
                </FormControl>
                <FormMessage className="ml-1" />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="password"
            render={({ field }) => (
              <FormItem>
                <FormControl>
                  <div className="flex flex-wrap items-center rounded-md border border-input focus-within:outline-none focus-within:ring-1 focus-within:ring-ring">
                    <Input
                      type={visiblePass ? "text" : "password"}
                      {...field}
                      placeholder="Enter password"
                      className="flex h-10 w-full flex-1 rounded-md border-none bg-transparent px-3 py-2 text-sm outline-none placeholder:text-muted-foreground focus-visible:ring-0 disabled:cursor-not-allowed disabled:opacity-50"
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
                  <div className="flex flex-wrap items-center rounded-md border border-input focus-within:outline-none focus-within:ring-1 focus-within:ring-ring">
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
            Next
          </Button>
        </form>
      </Form>
      <DrawerMenuAuto
        isDrawerOpen={isDrawerOpen}
        setIsDrawerOpen={setIsDrawerOpen}
        title="OTP Verification"
        contentClassName="max-h-[90vh]"
        content={() => (
          <div className="mx-auto w-full max-w-md overflow-auto">
            <SignUpOtpForm />
          </div>
        )}
      />
    </>
  );
};
