"use client";
import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form";
import { Button } from "@/components/ui/button";
import OtpInput from "react-otp-input";
import {
  useAddCustomerMutation,
  useAddUserMutation,
  useSendOTPMutation,
  useVerifyOTPMutation,
} from "@/lib/slice/api/userApiSlice";
import { toast } from "sonner";
import { Store } from "@reduxjs/toolkit";
import { useRouter } from "next/navigation";
import { useAppDispatch, useAppSelector } from "@/lib/hooks";
import Link from "next/link";
import { onClose } from "@/lib/slice/userAuthSlice";

interface ResponseWithErrorMessage {
  error?: {
    data?: {
      error?: string;
      message?: string;
    };
  };
}

export const SignUpOtpForm = () => {
  const [otp, setOtp] = React.useState("");
  const [error, setError] = React.useState<any>("");
  const dispatch = useAppDispatch();
  const formData = useAppSelector((state) => state.formData);
  const { replace } = useRouter();

  const handleChange = (otp: string) => {
    setOtp(otp);
    // Validate OTP length (example validation)
    if (otp.length !== 4) {
      setError("Please enter 4 digits OTP");
    } else {
      setError("");
    }
  };

  const [verifyOTP] = useVerifyOTPMutation();
  // const [addUser] = useAddUserMutation();

  const [addUser] = useAddCustomerMutation();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (otp.length !== 4) {
      setError("Please enter 4 digits OTP");
    } else {
      try {
        const res = await verifyOTP({ code: otp, phone: formData?.phone });
        if (res) {
          const resWithErrorMessage = res as ResponseWithErrorMessage;
          if (resWithErrorMessage.error) {
            const errorMessage = resWithErrorMessage.error.data?.error;
            toast.error(errorMessage);
            setError(errorMessage);

          } else {
              dispatch(onClose())

            console.log(formData);
            const add = await addUser(formData);
            const resWithErrorMessage = add as ResponseWithErrorMessage;
            if (resWithErrorMessage.error) {
              const errorMessage = resWithErrorMessage.error.data?.error;
              toast.error(resWithErrorMessage?.error?.data?.message);
              setError(errorMessage);
            } else {
              console.log('closing')

              toast.success(
                "🎉 Your account has been created successfully. Please log in to continue.",
                { duration: 8000 } // show toast for 8 seconds
              );
              replace("/");
            }
          }
        }
      } catch (error) {
        console.log(error);
      }
    }
  };

  const [resendOTP] = useSendOTPMutation();

  const phoneNumber = formData?.phone ? formData?.phone : null;

  const resendOTPMobile = async () => {
    try {
      const res = await resendOTP(phoneNumber);
      if (res) {
        const resWithErrorMessage = res as ResponseWithErrorMessage;
        if (resWithErrorMessage.error) {
          const errorMessage = resWithErrorMessage.error.data?.error;
          setError(errorMessage);
        } else {
          toast.success("OTP sent successfully!");
        }
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <>
      <p className="mt-10 text-center text-sm font-normal text-[#6D6D6D]">
        We have send OTP on <b>{formData?.phone ? formData?.phone : ``}</b>
      </p>
      <p className="text-center text-sm font-normal text-[#6D6D6D]">
        Please enter OTP to proceed with Rezide
      </p>
      <form onSubmit={handleSubmit} className="">
        <div className="mt-2 flex justify-center">
          <OtpInput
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
        <div className="mr-11 flex justify-end">
          <Button
            type="button"
            variant={"link"}
            className="text-center text-sm font-normal text-[#6D6D6D]"
            onClick={resendOTPMobile}
          >
            Resend OTP
          </Button>
        </div>
        {error && (
          <p
            id=":r1r:-form-item-message"
            className="text-center text-[0.8rem] font-medium text-destructive"
          >
            {error}
          </p>
        )}
        <div className="px-10 pb-5">
          <Button type="submit" className="w-full">
            Verify
          </Button>
        </div>
      </form>
    </>
  );
};
