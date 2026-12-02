"use client";
import React, { useEffect } from "react";
import { Provider } from "react-redux";
import { useRouter, usePathname, useSearchParams } from "next/navigation";
import { useAppStore, useAppSelector } from "@/lib/hooks";

import { Dialog, DialogContent } from "@/components/ui/dialog";
import { SignIn } from "@/features/authentication/SignIn";
import { onClose, onOpen } from "@/lib/slice/userAuthSlice";
import { SignUp } from "@/features/authentication/SignUp";
import { SignUpOtp } from "@/features/authentication/SignUpOtp";
import { SignInOtp } from "@/features/authentication/SignInOtp";
import { useIsMobile } from "@/hooks/use-mobile";
import { Sheet, SheetContent } from "../ui/sheet";
import { Drawer, DrawerClose, DrawerContent, DrawerHeader, DrawerTitle } from "../ui/drawer";
import { Icon } from "../elements/Icon";
// import { DrawerMenu } from "../elements/DrawerMenu";

export const AuthModal = () => {
  const store = useAppStore();
  const { isOpen } = useAppSelector((state) => state.userAuth);
  const searchParams = useSearchParams();
  const { replace, push } = useRouter();
  const pathname = usePathname();
  const isMobile = useIsMobile();

  const params = new URLSearchParams(searchParams.toString());
  const isSignIn = params.get("modal") === "signIn";
  const isSignUp = params.get("modal") === "signUp";
  const isSignUpOtp = params.get("modal") === "signUpOtp";
  const isSignInOtp = params.get("modal") === "signInOtp";

  React.useEffect(() => {
    if (isSignIn) {
      store.dispatch(onOpen());
    }

    if (isSignUp) {
      store.dispatch(onOpen());
    }

    if (isSignUpOtp) {
      store.dispatch(onOpen());
    }

    if (isSignInOtp) {
      store.dispatch(onOpen());
    }
  }, [isSignIn, isSignUp, isSignUpOtp, isSignInOtp, store]);
  useEffect(() => {
    
    console.log('isOpen auth modal',isOpen);
  },[isOpen])
  return (
    <>
      {(isSignIn || isSignUp || isSignUpOtp || isSignInOtp) && (
        isOpen&&(
          
          <>
          {isMobile ? (
            <>
            <Drawer
           
            open={isOpen}
            onOpenChange={() => {
              store.dispatch(onClose());
              replace(pathname);
            }}
            >
              <DrawerContent 
            onCloseAutoFocus={()=>{
            if(pathname==='/compare'){
              push('/')
            }}}
            >
              <div className="flex items-center w-full justify-between border-b">
          <DrawerHeader>
            {/* <DrawerTitle>Sign In</DrawerTitle> */}
           {/* <DrawerDescription>Sign in to your account to continue</DrawerDescription> */}

            {/* )} */}
          </DrawerHeader>
          <DrawerClose className="p-4">
            <Icon name="LuX" />
          </DrawerClose>
        </div>
              {isSignIn && <SignIn />}
            {isSignUp && (
              <Provider store={store}>
                <SignUp />
              </Provider>
            )}
            {isSignUpOtp && (
              <Provider store={store}>
                <SignUpOtp />
              </Provider>
            )}
            {isSignInOtp && <SignInOtp />}
              </DrawerContent>
            </Drawer>
            </>
          ) : (

            <>
            <Dialog
          open={isOpen}

          onOpenChange={() => {
            store.dispatch(onClose());
            replace(pathname);
          }}
        >
          <DialogContent onCloseAutoFocus={()=>{
            if(pathname==='/compare'){
              push('/')
            }

          }}>
            {isSignIn && <SignIn />}
            {isSignUp && (
              <Provider store={store}>
                <SignUp />
              </Provider>
            )}
            {isSignUpOtp && (
              <Provider store={store}>
                <SignUpOtp />
              </Provider>
            )}
            {isSignInOtp && <SignInOtp />}
          </DialogContent>
        </Dialog>

            </>
            
          )}
        
        </>
        )
      )}
    </>
  );
};
