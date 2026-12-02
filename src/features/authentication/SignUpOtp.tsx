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
import { SignUpOtpForm } from "./components/SignUpOtpForm";

export const SignUpOtp = () => {
  return (
    <Card className="border-0 shadow-none outline-none">
      <CardHeader>
        <CardTitle className="text-center">OTP Verification</CardTitle>
      </CardHeader>

      <CardContent className="pb-2">
        <SignUpOtpForm />
      </CardContent>
    </Card>
  );
};
