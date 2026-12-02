"use client";
import React, { Suspense } from "react";
import { Icon } from "@/components/elements/Icon";
import { cn } from "@/lib/utils";
import { useScrollDirection } from "@/hooks/useScrollDirection";
import Link from "next/link";
import { DrawerMenu } from "@/components/elements/DrawerMenu";
import { Button } from "@/components/ui/button";
import { CompareCard } from "@/components/elements/CompareCard";
import { AccountList } from "@/components/elements/AccountList";
import { SheetMenu } from "@/components/elements/SheetMenu";
import { ScrollArea } from "@/components/ui/scroll-area";
import { FiltertList } from "@/components/elements/FilterList";
import { useAppDispatch, useAppSelector, useAppStore } from "@/lib/hooks";
import { useRouter } from "next/navigation";
import SheetFilter from "@/components/elements/SheetFilter";
import { SignInForm } from "@/features/authentication/components/SignInForm";
import SheetSignIn from "@/components/elements/SheetSignIn";
import { SignIn } from "@/features/authentication/SignIn";
import { SignInMobile } from "@/features/authentication/SignInMobile";
import RequestVisit from "@/components/elements/RequestVisit";
import StickyNav from "@/components/sections/listing-option/StickyNav";
import { FiltertListAll } from "@/components/elements/FilterListAll";

export const MobileBottomNavListing = () => {
  const scrollDirection = useScrollDirection();
  const store = useAppStore();
  const { userInfo } = useAppSelector((state) => state.auth);
  const listings = useAppSelector((state) => state.compare?.listings);
  const projects = useAppSelector((state) => state.compare?.projects);
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  const compareCount = listings?.length + projects?.length;
  const showUserCompare = mounted && !!userInfo;
  const showCompareBadge = showUserCompare && compareCount > 0;

  return (
    <div
      className={cn(
        "fixed bottom-0 grid w-full translate-y-0 bg-secondary shadow-sm transition-all duration-200 ease-in-out lg:hidden"
      )}
    >
      <StickyNav />
      <div className="grid w-full grid-cols-5 gap-2 px-1 py-2.5">
        <Link
          href="/"
          className="flex flex-col items-center justify-center gap-y-1 px-1"
        >
          <Icon name="LuHouse" className="h-6 w-6 text-secondary-foreground" />
          <span className="text-xs text-secondary-foreground">Home</span>
        </Link>
        {/* <SheetFilter
          active="rent"
          content={() => (
            <>
              <Suspense>
                <FiltertListAll />
              </Suspense>
            </>
          )}
        >
          <Link
            href="#"
            className="flex flex-col items-center justify-center gap-y-1 px-1"
          >
            <Icon
              name="LuSearch"
              className="h-6 w-6 text-secondary-foreground"
            />
            <span className="text-xs text-secondary-foreground">Search</span>
          </Link>
        </SheetFilter> */}
         <div>
        <Link
            href="/projects/all"
            className="flex flex-col items-center justify-center gap-y-1 px-1"
          >
            <Icon
              name="LuBuilding"
              className="h-6 w-6 text-secondary-foreground"
            />
            <span className="text-xs text-secondary-foreground">Projects</span>
          </Link>
        </div>
        <div>
        <Link
            href="/find-property/sale"
            className="flex flex-col items-center justify-center gap-y-1 px-1"
          >
            <Icon
              name="MdApartment"
              className="h-6 w-6 text-secondary-foreground"
            />
            <span className="text-xs text-secondary-foreground">Properties</span>
          </Link>
        </div>


        {showUserCompare ? (
          <DrawerMenu
            content={() => (
              <div className="p-2">
                <CompareCard listings={listings} projects={projects} />
              </div>
            )}
            title="Compare"
            footer={() => (
              <Button asChild>
                <Link
                  href="/compare"
                  className={cn(
                    "flex items-center justify-center",
                    !compareCount &&
                      "pointer-events-none cursor-not-allowed bg-primary/50"
                  )}
                  target="_blank"
                >
                  Compare
                </Link>
              </Button>
            )}
          >
            <Link
              href="#"
              className="relative flex flex-col items-center justify-center gap-y-1 px-1"
            >
              <Icon
                name="LuScale"
                className="h-6 w-6 text-secondary-foreground"
              />
              {showCompareBadge ? (
                <span className="absolute -top-2 right-3 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-xs text-primary-foreground">
                  {compareCount}
                </span>
              ) : null}
              <span className="text-xs text-secondary-foreground">Compare</span>
            </Link>
          </DrawerMenu>
        ) : (
          <DrawerMenu
            title="Sign In"
            contentClassName="max-h-[90vh]"
            content={() => (
              <div className="mx-auto w-full max-w-md overflow-auto">
                <SignInMobile />
              </div>
            )}
          >
            <Link
              href="#"
              className="flex flex-col items-center justify-center gap-y-1 px-1"
            >
              <Icon
                name="LuScale"
                className="h-6 w-6 text-secondary-foreground"
              />
              <span className="text-xs text-secondary-foreground">Compare</span>
            </Link>
          </DrawerMenu>
        )}
        {userInfo ? (
          <DrawerMenu
            title="Account"
            contentClassName="max-h-[90vh]"
            content={() => (
              <div className="mx-auto w-full max-w-md overflow-auto">
                <AccountList />
              </div>
            )}
          >
            <Link
              href="#"
              className="flex flex-col items-center justify-center gap-y-1 px-1"
            >
              <Icon
                name="LuUser"
                className="h-6 w-6 text-secondary-foreground"
              />
              <span className="text-xs text-secondary-foreground">Account</span>
            </Link>
          </DrawerMenu>
        ) : (
          <>
            <DrawerMenu
              title="Sign In"
              contentClassName="max-h-[90vh]"
              content={() => (
                <div className="mx-auto w-full max-w-md overflow-auto">
                  <SignInMobile />
                </div>
              )}
            >
              <Link
                href="#"
                className="flex flex-col items-center justify-center gap-y-1 px-1"
              >
                <Icon
                  name="LuUser"
                  className="h-6 w-6 text-secondary-foreground"
                />
                <span className="text-xs text-secondary-foreground">
                  Account
                </span>
              </Link>
            </DrawerMenu>
          </>
        )}
      </div>
      {/* <div className="mt-2 grid w-full grid-cols-2 gap-2">
        <Button variant={"outline"} asChild>
          <Link
            href="#"
            className="flex flex-col items-center justify-center gap-y-1 px-1 text-xs"
          >
            Make an offer
          </Link>
        </Button>
        <DrawerMenu
          title="Request Visit"
          contentClassName="max-h-[90vh]"
          content={() => (
            <div className="mx-auto w-full max-w-md overflow-auto">
              <RequestVisit />
            </div>
          )}
        >
          <Button asChild>
            <Link
              href="#"
              className="flex flex-col items-center justify-center gap-y-1 px-1 text-xs"
            >
              Request Visit
            </Link>
          </Button>
        </DrawerMenu>
      </div> */}
    </div>
  );
};
