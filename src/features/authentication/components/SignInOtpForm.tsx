"use client";
import React, { useEffect, useState } from "react";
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
  useLoginOTPMutation,
  useSendOTPMutation,
} from "@/lib/slice/api/userApiSlice";
import { toast } from "sonner";
import { Store } from "@reduxjs/toolkit";
import { useRouter } from "next/navigation";
import { useAppDispatch, useAppSelector } from "@/lib/hooks";
import { setCredentials, setPendingDownload } from "@/lib/slice/authSlice";
import { usePathname } from "next/navigation";
import Link from "next/link";

// const SignInFormOtpSchema = z.object({
//   otp_number: z.string().min(4, {
//     message: "Please enter valid otp must be at least 4 characters.",
//   }),
// });

// type SignUpFormOtpValues = z.infer<typeof SignInFormOtpSchema>;

// const defaultValues = {
//   otp_number: "",
// };

interface ResponseWithErrorMessage {
  error?: {
    data?: {
      error?: string;
    };
  };
}

export const SignInOtpForm = () => {
  const [otp, setOtp] = React.useState("");
  const [error, setError] = React.useState<any>("");
  const dispatch = useAppDispatch();
  // const dispatch = useDispatch();
  const { pendingDownload, isAuthenticated } = useAppSelector((state) => state.auth);
  const formData = useAppSelector((state) => state.formData);
  const [isSuccess, setIsSuccess]=useState(false)
  const { replace } = useRouter();
  const pathname = usePathname();
  // const handleChange = (otp: string) => {
  //   setOtp(otp);
  // };

  const handleChange = (otp: string) => {
    setOtp(otp);
    // Validate OTP length (example validation)
    if (otp.length !== 4) {
      setError("Please enter 4 digits OTP");
    } else {
      setError("");
    }
  };

  // const form = useForm<SignUpFormOtpValues>({
  //   resolver: zodResolver(SignInFormOtpSchema),
  //   defaultValues,
  //   mode: "onChange",
  // });

  const [loginOTP] = useLoginOTPMutation();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    // Validate OTP before submission (example validation)
    if (otp.length !== 4) {
      setError("Please enter 4 digits OTP");
    } else {
      try {
        const res = await loginOTP({
          otp,
          phone: formData?.phone,
        });
        if (res) {
          const resWithErrorMessage = res as ResponseWithErrorMessage;
          if (resWithErrorMessage.error) {
            const errorMessage = resWithErrorMessage.error.data?.error;
            setError(errorMessage);
          } else {
            dispatch(setCredentials(res));
            toast.success("Login successfully!");


            if (pathname === "/") {
              replace("/dashboard/profile");
            } else {
              replace(pathname);
              

            }
            // setTimeout(()=>{

              setIsSuccess(true)
            // },1000)
          }
          // setIsSuccess(false)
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

  useEffect(() => {
    if (isAuthenticated && pendingDownload) {
      setTimeout(()=>{

        pendingDownload(); // Execute the function after login
      },2500)
      dispatch(setPendingDownload(null)); // Clear it from Redux
    }
  }, [isAuthenticated, pendingDownload, dispatch]);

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
        <div className="mb-5 px-10">
          <Button type="submit" className="w-full">
            Verify
          </Button>
        </div>
      </form>
    </>
  );
};
