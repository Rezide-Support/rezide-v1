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
import Link from "next/link";
import { SignUpForm } from "./components/SignUpForm";
import SheetSignIn from "@/components/elements/SheetSignIn";
import { SignInMobile } from "./SignInMobile";
import { SignUpFormMobile } from "./components/SignUpFormMobile";
import { DrawerMenu } from "@/components/elements/DrawerMenu";

export const SignUpMobile = () => {
  return (
    <Card className="border-0 shadow-none outline-none">
      {/* <CardHeader>
        <CardTitle>Sign up to your Rezide account here!</CardTitle>
      </CardHeader> */}

      <CardContent className="mt-20 pb-2">
        <SignUpFormMobile />
      </CardContent>

      <CardFooter className="justify-center pt-2">
        <p className="text-center text-sm text-muted-foreground">
          Already have an account?{" "}
          <DrawerMenu
            title="Sign In"
            contentClassName="max-h-[90vh]"
            content={() => (
              <div className="mx-auto w-full max-w-md overflow-auto">
                <SignInMobile />
              </div>
            )}
          >
            <Link href="#" className="font-medium text-blue-500">
              Sign In
            </Link>
          </DrawerMenu>
          {/* <SheetSignIn
            content={() => (
              <>
                <Suspense>
                  <SignInMobile />
                </Suspense>
              </>
            )}
          >
            <Link href="#" className="font-medium text-blue-500">
              Sign In
            </Link>
          </SheetSignIn> */}
        </p>
      </CardFooter>
    </Card>
  );
};
