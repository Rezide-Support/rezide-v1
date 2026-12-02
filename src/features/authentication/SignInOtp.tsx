"use client";
import React from "react";

import {
  Card,
  CardHeader,
  CardContent,
  CardFooter,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import Link from "next/link";
import { SignInOtpForm } from "./components/SignInOtpForm";
import { useDispatch } from "react-redux";
import { useAppSelector } from "@/lib/hooks";

export const SignInOtp = () => {
 

  return (
    <Card className="border-0 shadow-none outline-none">
      <CardHeader>
        <CardTitle className="text-center">OTP Verification</CardTitle>
      </CardHeader>

      <CardContent className="pb-2">
        <SignInOtpForm />
      </CardContent>
    </Card>
  );
};
