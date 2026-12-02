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
import { SignInForm } from "./components/SignInForm";
import Link from "next/link";

export const SignIn = () => {
  return (
    <Card className="border-0 shadow-none outline-none">
      <CardHeader>
        <CardTitle>Sign In to your Rezide Account </CardTitle>
      </CardHeader>

      <CardContent className="pb-2">
        <SignInForm />
      </CardContent>

      <CardFooter className="justify-center pt-2">
        <p className="text-center text-sm text-muted-foreground">
          Don&apos;t have an account?
          <Link href="?modal=signUp" className="font-medium text-blue-500">
            Sign Up
          </Link>
        </p>
      </CardFooter>
    </Card>
  );
};
