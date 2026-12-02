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
import { SignUpForm } from "./components/SignUpForm";

export const SignUp = () => {
  return (
    <Card className="border-0 shadow-none outline-none">
      <CardHeader>
        <CardTitle>Sign up to your Rezide account here!</CardTitle>
      </CardHeader>

      <CardContent className="pb-2">
        <SignUpForm />
        <div className="mt-2 flex items-center justify-center text-center">
          <p className="w-10/12 text-xs text-muted-foreground">
            By clicking on Sign-up, you agree to our{" "}
            <a href="/terms-conditions" className="font-medium text-blue-500">
              Terms of Use
            </a>{" "}
            and have read our{" "}
            <a href="/privacy-policy" className="font-medium text-blue-500">
              Privacy Policy
            </a>
            .
          </p>
        </div>
      </CardContent>

      <CardFooter className="justify-center pt-2">
        <p className="text-center text-sm text-muted-foreground">
          Already have an account?{" "}
          <Link href="?modal=signIn" className="font-medium text-blue-500">
            Sign In
          </Link>
        </p>
      </CardFooter>
    </Card>
  );
};
