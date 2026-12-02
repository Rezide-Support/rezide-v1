"use client";
import React, { Suspense } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import {
  usePhoneInput,
  CountryIso2,
  defaultCountries,
  parseCountry,
  FlagImage,
  CountryData,
} from "react-international-phone";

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
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { validatePhone } from "@/utils/validatePhone";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/elements/Icon";
import { cn } from "@/lib/utils";
import { validateEmail } from "@/utils/validateEmail";
import {
  useLoginMutation,
  useSendMobileOTPMutation,
  useSendOTPMutation,
} from "@/lib/slice/api/userApiSlice";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { updateFormData } from "@/lib/slice/signUpSlice";
import { useDispatch } from "react-redux";
import { useAppDispatch, useAppSelector } from "@/lib/hooks";
import { setCredentials } from "@/lib/slice/authSlice";
import { usePathname } from "next/navigation";
import SheetSignInOTP from "@/components/elements/SheetSignInOTP";
import { SignInMobile } from "../SignInMobile";
import { SheetCommon } from "@/components/elements/SheetCommon";
import { ScrollArea } from "@/components/ui/scroll-area";
import { DrawerMenuAuto } from "@/components/elements/DrawerMenuAuto";
import { SignInOtpForm } from "./SignInOtpForm";

type SignInFormMobileProps = {
  email: string;
  password?: string;
};

const defaultValues: SignInFormMobileProps = {
  email: "",
  password: "",
};

interface ResponseWithErrorMessage {
  error?: {
    data?: {
      message?: string;
    };
  };
}

export const SignInFormMobile = () => {
  const [value, setValue] = React.useState("");
  const [dialCode, setDialCode] = React.useState(() => void 0);
  const [code, setCode] = React.useState("");
  const [visible, setVisible] = React.useState(false);
  const [error, setError] = React.useState<any>("");
  const { replace } = useRouter();
  const dispatch = useAppDispatch();
  const formData = useAppSelector((state) => state.formData);
  const pathname = usePathname();
  const [isDrawerOpen, setIsDrawerOpen] = React.useState<boolean>(false);

  // var code = dialCode && dialCode !== undefined ? dialCode : 91;

  const form = useForm<SignInFormMobileProps>({
    defaultValues,
    mode: "onChange",
  });

  const { phone, country, setCountry } = usePhoneInput({
    defaultCountry: "in",
    countries: defaultCountries,
    disableDialCodeAndPrefix: true,
    preferredCountries: ["in"],
  });

  React.useEffect(() => {
    setCode(country.dialCode);
  }, [country]);

  const emailValue = form.watch("email");
  const watchPassword = form.watch("password");
  const passwordValue =
    watchPassword && watchPassword?.length > 7 ? watchPassword : "";
  const isNumber = /^\d+$/.test(emailValue);

  const isValidEmail = validateEmail(emailValue);

  const [login] = useLoginMutation();
  const [sendMobileOTP] = useSendMobileOTPMutation();

  const onSubmit = async (data: SignInFormMobileProps) => {
    let { email, ...rest } = data;
    var phone = code + data.email;

    if (email != "" && data.password != "") {
      try {
        const res = await login(data);
        if (res) {
          const resWithErrorMessage = res as ResponseWithErrorMessage;
          if (resWithErrorMessage.error) {
            const errorMessage = resWithErrorMessage.error.data?.message;
            setError(errorMessage);
          } else {
            dispatch(setCredentials(res));
            toast.success("Login successfully!");
            form.reset();
            if (pathname === "/") {
              replace("/dashboard/profile");
            } else {
              replace(pathname);
            }
          }
        }
      } catch (error) {
        console.log(error);
      }
    } else {
      try {
        const res = await sendMobileOTP(phone);
        if (res) {
          const resWithErrorMessage = res as ResponseWithErrorMessage;
          if (resWithErrorMessage.error) {
            const errorMessage = resWithErrorMessage.error.data?.message;
            setError(errorMessage);
          } else {
            dispatch(updateFormData({ phone }));
            toast.success("OTP Sent!");
            form.reset();
            setIsDrawerOpen(true);
          }
        }
      } catch (error) {
        console.log(error);
      }
    }

    if (isNumber && emailValue.length > 5) {
      email = `${phone}${email}`;
    } else {
      email = email;
    }

    const payload = {
      email,
      ...rest,
    };
  };

  React.useEffect(() => {
    if (
      (isNumber && watchPassword && watchPassword?.length > 0) ||
      ((emailValue.length <= 4 || !isValidEmail) &&
        watchPassword &&
        watchPassword?.length > 0)
    ) {
      form.setValue("password", "");
    }

    if (!isNumber && emailValue.length > 4) {
      setCountry("in");
    }

    if (emailValue.length === 0) {
      setCountry("in");
    }
  }, [isNumber, isValidEmail, watchPassword, emailValue, setCountry, form]);

  return (
    <>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          <FormField
            control={form.control}
            name="email"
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
                          "flex w-auto max-w-0 items-center rounded-none border-r border-transparent border-r-input px-0 shadow-none transition-all duration-200 focus-visible:ring-0",
                          isNumber &&
                            emailValue.length > 4 &&
                            "max-w-[7rem] px-3"
                        )}
                        type="button"
                      >
                        <FlagImage
                          iso2={country.iso2}
                          className="mr-2 h-5 w-5"
                        />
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
                      placeholder="Enter email address or mobile number"
                      value={emailValue as string}
                      // autoFocus={emailValue.length > 0 ? true : false}
                      className="flex h-10 w-full flex-1 rounded-md border-none bg-transparent px-3 py-2 text-sm outline-none placeholder:text-muted-foreground focus-visible:ring-0 disabled:cursor-not-allowed disabled:opacity-50"
                    />
                  </div>
                </FormControl>

                <FormMessage />
              </FormItem>
            )}
          />

          {isValidEmail && !isNumber && (
            <FormField
              control={form.control}
              name="password"
              render={({ field }) => (
                <FormItem>
                  <FormControl>
                    <div className="flex flex-wrap items-center rounded-md border border-input focus-within:outline-none focus-within:ring-1 focus-within:ring-ring">
                      <Input
                        type={visible ? "text" : "password"}
                        {...field}
                        placeholder="Enter password"
                        className="flex h-10 w-full flex-1 rounded-md border-none bg-transparent px-3 py-2 text-sm outline-none placeholder:text-muted-foreground focus-visible:ring-0 disabled:cursor-not-allowed disabled:opacity-50"
                      />

                      <Button
                        type="button"
                        variant={"ghost"}
                        className="hover:bg-transparent hover:text-secondary-foreground focus:outline-none focus:ring-0 focus:ring-ring disabled:pointer-events-none disabled:opacity-50"
                        onClick={() => setVisible(!visible)}
                      >
                        <Icon name={visible ? "LuEyeOff" : "LuEye"} />
                      </Button>
                    </div>
                  </FormControl>

                  <FormMessage />
                </FormItem>
              )}
            />
          )}
          {error && (
            <p
              id=":r1r:-form-item-message"
              className="text-center text-[0.8rem] font-medium text-destructive"
            >
              {error}
            </p>
          )}
          <Button
            type="submit"
            className="w-full uppercase"
            disabled={
              (isNumber && emailValue.length > 4) ||
              (isValidEmail && passwordValue !== "")
                ? false
                : true
            }
          >
            {isNumber && emailValue.length > 4
              ? "Send OTP"
              : isValidEmail && passwordValue !== ""
                ? "Sign In"
                : "Continue"}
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
            <SignInOtpForm />
          </div>
        )}
      />
    </>
  );
};
