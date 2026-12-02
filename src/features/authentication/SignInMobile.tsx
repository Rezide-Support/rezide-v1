"use client";
import React, { Suspense } from "react";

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
import SheetSignUp from "@/components/elements/SheetSignUp";
import { SignUpMobile } from "./SignUpMobile";
import { SignInFormMobile } from "./components/SignInFormMobile";
import { DrawerMenu } from "@/components/elements/DrawerMenu";

export const SignInMobile = () => {
  return (
    <Card className="border-0 shadow-none outline-none">
      {/* <CardHeader>
        <CardTitle>Sign In to your Rezide Account</CardTitle>
      </CardHeader> */}

      <CardContent className="mt-20 pb-2">
        <SignInFormMobile />
      </CardContent>

      <CardFooter className="justify-center pt-2">
        <p className="text-center text-sm text-muted-foreground">
          Don&apos;t have an account?
          <DrawerMenu
            title="Sign up"
            contentClassName="max-h-[90vh]"
            content={() => (
              <div className="mx-auto w-full max-w-md overflow-auto">
                <SignUpMobile />
              </div>
            )}
          >
            <Link href="#" className="font-medium text-blue-500">
              Sign Up
            </Link>
          </DrawerMenu>
          {/* <SheetSignUp
            content={() => (
              <>
                <Suspense>
                  <SignUpMobile />
                </Suspense>
              </>
            )}
          >
            <Link href="#" className="font-medium text-blue-500">
              Sign Up
            </Link>
          </SheetSignUp> */}
        </p>
      </CardFooter>
    </Card>
  );
};
