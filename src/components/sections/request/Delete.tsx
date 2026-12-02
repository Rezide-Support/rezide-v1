"use client";
import React, { useState } from "react";
import Section from "@/components/elements/Section";
import SectionTitle from "@/components/elements/SectionTitle";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  useDeleteUsersMutation,
  useSendOTPMutation,
  useVerifyOTPMutation,
} from "@/lib/slice/api/userApiSlice";
import OTPInput from "react-otp-input";
import { Icon } from "@/components/elements/Icon";
import { PhoneInput } from "@/components/elements/PhoneInput";

const formSchema = z.object({
  name: z.string().min(2, {
    message: "Name must be at least 2 characters.",
  }),
  email: z.string().min(2, {
    message: "Please enter valid email address.",
  }),
  mobile: z.string().min(1, "Please enter a valid mobile number"),
  type: z.string().optional(),
  firm_name: z.string(),
});

interface Message {
  data?: {
    message?: string;
    otp?: number;
  };
}

interface Error {
  error?: {
    data?: {
      error?: string;
    };
  };
}

const Delete = () => {
  const [submitData, setSubmitData] = React.useState<any>({});
  const [type, setType] = React.useState("user");
  const [otp, setOtp] = React.useState("");
  const [error, setError] = React.useState<any>("");
  const [show, setShow] = React.useState(false);
  const [isOpen, setIsOpen] = React.useState<boolean>(false);
  const [isSuccess, setIsSuccess] = React.useState<boolean>(false);
  const toggleModal = () => {
    setIsOpen(!isOpen);
  };
  const toggleModal2 = () => {
    setIsSuccess(!isSuccess);
  };

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      mobile: "",
      type: "",
      firm_name: "",
    },
    mode: "onChange",
  });

  const handleChange = (otp: string) => {
    setOtp(otp);
    // Validate OTP length (example validation)
    if (otp.length !== 4) {
      setError("Please enter 4 digits OTP");
    } else {
      setError("");
    }
  };

  const [deleteUser] = useDeleteUsersMutation();
  const [sendOTP] = useSendOTPMutation();
  const [verifyOTP] = useVerifyOTPMutation();
  // 2. Define a submit handler.
  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    const { name, mobile, email, firm_name } = values;

    const submitData = {
      name: name,
      mobile: mobile,
      email: email,
      type: type,
      firm_name: firm_name,
    };

    if (submitData) {
      setSubmitData(submitData);
    }

    const res = await sendOTP(values?.mobile);
    if (res) {
      const resWithErrorMessage = res as Message;
      if (resWithErrorMessage.data) {
        const errorMessage = resWithErrorMessage.data?.otp;
        if (errorMessage) {
          setIsOpen(!isOpen);
        }
      }
    }
    // const res = await deleteUser(values);
  };

  const OTPSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    // Validate OTP before submission (example validation)
    if (otp.length !== 4) {
      setError("Please enter 4 digits OTP");
    } else {
      try {
        const res = await verifyOTP(otp);
        if (res) {
          const resWithErrorMessage = res as Error;
          if (resWithErrorMessage.error) {
            const errorMessage = resWithErrorMessage.error.data?.error;
            setError(errorMessage);
          } else {
            setIsOpen(false);
            setIsSuccess(!isSuccess);
            const res = await deleteUser(submitData);
            form.reset();
          }
        }
      } catch (error) {
        console.log(error);
      }
    }
  };
  return (
    <div className="px-2">
      <Section className="my-10">
        <SectionTitle
          title="Account Deletion Request"
          className="mb-10 text-center text-xl"
        />
        <div>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              <Card className="m-auto w-full lg:w-[350px]">
                <CardContent className="grid grid-cols-1 gap-2 p-6">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Name</FormLabel>
                        <FormControl>
                          <Input placeholder="Enter name" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="mobile"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Mobile</FormLabel>
                        <FormControl>
                          <PhoneInput
                            onValueChange={field.onChange}
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  {/* <FormField
                    control={form.control}
                    name="mobile"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Mobile</FormLabel>
                        <FormControl>
                          <Input placeholder="Enter mobile number" {...field} />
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
                        <FormLabel>Email</FormLabel>
                        <FormControl>
                          <Input
                            type="email"
                            placeholder="Enter email ID"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="type"
                    defaultValue={type}
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Type</FormLabel>
                        <FormControl>
                          <Select
                            onValueChange={(value: string) => {
                              setType(value);
                            }}
                          >
                            <SelectTrigger>
                              <SelectValue placeholder="Select" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="user">User</SelectItem>
                              <SelectItem value="broker">Broker</SelectItem>
                            </SelectContent>
                          </Select>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  {type === "broker" && (
                    <FormField
                      control={form.control}
                      name="firm_name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Firm name</FormLabel>
                          <FormControl>
                            <Input placeholder="Enter firm name" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  )}
                </CardContent>
                <CardFooter className="flex">
                  <Button type="submit" className="w-full">
                    Submit
                  </Button>
                </CardFooter>
              </Card>
            </form>
          </Form>
        </div>
      </Section>
      <Dialog open={isOpen}>
        <DialogContent className="h-[300px] sm:max-w-[350px] md:h-auto">
          <button
            onClick={toggleModal}
            className={`${isOpen ? `z-10 flex` : `-z-10 hidden`} -mr-[13px] -mt-[14px]  justify-end bg-[#fff]`}
          >
            <Icon name="LuX" className="h-5 w-5" />
          </button>
          <h3 className="text-center text-sm font-semibold text-[#000000]">
            Verify details
          </h3>
          <p className="text-center text-sm font-normal text-[#6D6D6D]">
            OTP has been sent to : <b>{`${submitData.mobile}`}</b>
          </p>
          <form onSubmit={OTPSubmit} className="space-y-4">
            <div className="mt-2 flex justify-center">
              <OTPInput
                value={otp}
                onChange={handleChange}
                numInputs={4}
                renderSeparator={<span className="mr-3"></span>}
                renderInput={(props) => (
                  <input
                    {...props}
                    className="border border-[#D6DBE3] text-center font-semibold text-[#000000]"
                    style={{
                      width: "50px",
                      height: "50px",
                    }}
                  />
                )}
              />
            </div>
            {error && (
              <p
                id=":r1r:-form-item-message"
                className="text-center text-[0.8rem] font-medium text-destructive"
              >
                {error}
              </p>
            )}
            <Button type="submit" className="w-full">
              Verify
            </Button>
          </form>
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
              title="Request successfully submited!"
              className="mt-5 text-center text-base xl:text-base"
            />
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Delete;
