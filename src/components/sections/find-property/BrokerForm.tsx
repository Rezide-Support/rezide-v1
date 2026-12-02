"use client";
import React, { useCallback, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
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
import { CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form";
import { PhoneInput } from "@/components/elements/PhoneInput";
import { useGetBrokerQuery } from "@/lib/slice/api/listingApiSlice";
import axios from "axios";
import OTPInput from "react-otp-input";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { CountdownTimer } from "./countdown";
import { toast, Toaster } from "sonner";

interface BrokerFormProps {
  firstname?: any;
  lastname?: any;
  phone?: any;
  data?: any;
  listingName?: any;
  isCall?: boolean;
  message?: string;
  isOpen?: boolean;
  setIsOpen?: any;
}

const BrokerFormSchema = z.object({
  firstname: z.string(),
  lastname: z.string(),
  phone: z.string(),
  agent_email: z.string(),
  interest: z.string(),
  // listingName: z.string(),
});

type BrokerFormValues = z.infer<typeof BrokerFormSchema>;

const BrokerForm = ({
  firstname,
  lastname,
  phone,
  data,
  listingName,
  isCall,
  message,
  isOpen,
  setIsOpen,
}: BrokerFormProps) => {
  const { data: getBroker } = useGetBrokerQuery(data?.broker_id);

  console.log(data);

  const broker = getBroker !== undefined ? getBroker : "";

  const [showOTP, setShowOTP] = useState(false);
  const [otp, setOtp] = useState("");
  const [canResend, setCanResend] = useState(false);
  const [whatsappUpdates, setWhatsappUpdates] = useState(true);

  const agentEmail =
    broker && broker.agent !== null && broker.agent !== undefined
      ? `${broker?.agent?.email}`
      : `${broker?.manager?.email}`;

  const defaultValues = {
    firstname: firstname ? firstname : "",
    lastname: lastname ? lastname : "",
    phone: phone ? phone : "",
    agent_email: agentEmail,
    interest: "",
  };

  const form = useForm<BrokerFormValues>({
    resolver: zodResolver(BrokerFormSchema),
    defaultValues,
    mode: "onChange",
  });

  const onSubmit = async (formData: BrokerFormValues) => {
    const phone = formData?.phone.replace("+", "");
    console.log({
      title: "📱 Contact Us",
      name: `${formData.firstname} ${formData.lastname}`,
      phone: formData.phone,
      enquiryType: formData.interest,
      brokerId: data?.broker_id,
      type: "6672c0daa1e62d4d3942fbdc",
      listingName: listingName,
    });
    try {
      const response = await axios.get(
        `https://api.rezide.in/v1/admin/user/user/send/sms/otp/${phone}`
      );
      const responseData = await response.data;
      console.log(data);
      if (response.status === 200) {
        toast.success("OTP sent successfully", {
          style: { backgroundColor: "#d4f9d4", color: "#0d5f0d" },
          duration: 5000,
        });
        setShowOTP(true);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const handleOTPVerify = async () => {
    const formData = form.getValues();
    const phone = formData?.phone.replace("+", "");
    console.log(phone);
    console.log({
      title: "📱 Contact Us",
      name: `${formData.firstname} ${formData.lastname}`,
      phone: formData.phone,
      enquiryType: formData.interest,
      brokerId: data?.broker_id,
      type: "6672c0daa1e62d4d3942fbdc",
      property: listingName,
    });

    try {
      console.log(data.phone);
      const otpResponse = await axios.get(
        `https://api.rezide.in/v1/admin/user/user/verify/sms/${otp}?phone=${phone}`
      );
      if (otpResponse.status === 200) {
        const response = await axios.post(
          "https://api.rezide.in/v1/contact/form",
          {
            title: "📱 Contact Us",
            name: `${formData.firstname} ${formData.lastname}`,
            phone: formData.phone,
            property: listingName,
            enquiryType: formData.interest,
            brokerId: data?.broker_id,
            type: "6672c0daa1e62d4d3942fbdc",
          }
        );

        console.log(response);

        setShowOTP(false);
        console.log("Form submitted successfully");
        if (response.status == 200) {
          toast.success(
            `Thank you for contacting us. Our agent, ${data?.fname} ${data?.lname}, will reach out to you shortly.`,
            {
              style: { backgroundColor: "#d4f9d4", color: "#0d5f0d" },
              duration: 5000,
            }
          );
          setIsOpen(false);
        }
        console.log("data?.full_mobile_no", data?.full_mobile_no);
        if (isCall && response.status == 200) {
          window.location.href = `tel:${data?.full_mobile_no}`;
        } else if (message) {
          window.location.href = `https://wa.me/${data?.full_mobile_no}?text=${message}`; // WhatsApp link format
        }
      }
    } catch (error) {
      console.log(error);
    }
  };

  const handleResendOTP = useCallback(async () => {
    if (!canResend) return;

    const phone = form.getValues("phone");
    try {
      await axios.get(
        `https://api.rezide.in/v1/admin/user/user/send/sms/otp/${phone}`
      );
      setCanResend(false);
    } catch (error) {
      console.error(error);
    }
  }, [canResend, form]);

  return (
    <>
      {!showOTP ? (
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)}>
            <CardContent className="px-3 pb-3 pt-0">
              <div className="mt-4">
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
              </div>
              <div className="mt-4">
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
              </div>
              <div className="mt-4">
                <FormField
                  control={form.control}
                  name="phone"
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
                <FormField
                  control={form.control}
                  name="agent_email"
                  render={({ field }) => (
                    <FormItem>
                      <FormControl>
                        <Input
                          type="hidden"
                          {...field}
                          placeholder="Email Address"
                          className="bg-transaprent flex h-10 w-full flex-1 rounded-md border border-input px-3 py-2 text-sm shadow-none outline-none placeholder:text-muted-foreground focus-within:outline-none focus-within:ring-1 focus-within:ring-ring"
                        />
                      </FormControl>
                      <FormMessage className="ml-1" />
                    </FormItem>
                  )}
                />
              </div>
              <div className="mt-4">
                <FormField
                  control={form.control}
                  name="interest"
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
                            <SelectGroup>
                              <SelectLabel>Select option</SelectLabel>
                              <SelectItem value="I'm interested">
                                I&apos;m interested
                              </SelectItem>
                              <SelectItem value="Please contact me">
                                Please contact me
                              </SelectItem>
                              <SelectItem value=" I want to visit the property">
                                I want to visit the property
                              </SelectItem>
                              <SelectItem value="I want to make an offer">
                                I want to make an offer
                              </SelectItem>
                            </SelectGroup>
                          </SelectContent>
                        </Select>
                      </FormControl>
                      <FormMessage className="ml-1" />
                    </FormItem>
                  )}
                />
              </div>
            </CardContent>
            <CardFooter className="mt-1 flex items-center justify-center p-3">
              <Button
                type="submit"
                variant="outline"
                className="bg-[#fff] text-xs"
              >
                SUBMIT
              </Button>
            </CardFooter>
          </form>
        </Form>
      ) : (
        <div className="flex flex-col items-center space-y-4">
          <p className="text-center text-sm text-gray-600">
            We have sent you message with 4 digit verification code (OTP) on
            <br />
            {form.getValues("phone")}{" "}
            <button
              onClick={() => setShowOTP(false)}
              className="text-primary hover:underline"
            >
              Change
            </button>
          </p>

          <OTPInput
            value={otp}
            onChange={setOtp}
            numInputs={4}
            renderSeparator={<span className="w-2"></span>}
            renderInput={(props) => (
              <Input {...props} className="!h-10 !w-10 text-center" />
            )}
          />

          <div className="flex items-center space-x-2">
            <Switch
              id="whatsapp"
              checked={whatsappUpdates}
              onCheckedChange={setWhatsappUpdates}
            />
            <Label htmlFor="whatsapp" className="text-sm">
              Enable updates through WhatsApp
            </Label>
          </div>
          <Button onClick={handleOTPVerify} className="w-full">
            Confirm OTP
          </Button>

          <div className="text-center text-sm">
            <span className="text-gray-600">Did not receive the code? </span>
            {canResend ? (
              <button
                onClick={handleResendOTP}
                className="text-primary hover:underline"
              >
                Resend OTP
              </button>
            ) : (
              <span className="text-gray-400">
                Resend OTP in{" "}
                <CountdownTimer
                  initialSeconds={20}
                  onComplete={() => setCanResend(true)}
                />
              </span>
            )}
          </div>
        </div>
      )}
    </>
  );
};

export default BrokerForm;
