"use client";
import React, { Suspense, useEffect, useState } from "react";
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
import { usePathname, useRouter } from "next/navigation";
import SheetFilter from "@/components/elements/SheetFilter";
import { SignInForm } from "@/features/authentication/components/SignInForm";
import SheetSignIn from "@/components/elements/SheetSignIn";
import { SignIn } from "@/features/authentication/SignIn";
import { SignInMobile } from "@/features/authentication/SignInMobile";
import { FiltertListAll } from "@/components/elements/FilterListAll";
import { useSelector } from "react-redux";
import { useDispatch } from "react-redux";
import { setisFocused } from "@/lib/slice/activeSlice";
import { RootState } from "@/lib/store";
import { FiltertListProjects } from "@/components/elements/FilterListProjects";

export const MobileBottomNav = () => {
  const scrollDirection = useScrollDirection();
  const store = useAppStore();
  const dispatch = useDispatch();
  const [focused, setFocused]=useState(false)
  const [mounted, setMounted] = useState(false);
  const { userInfo } = useAppSelector((state) => state.auth);
  const listings = useAppSelector((state) => state.compare?.listings);
  const projects = useAppSelector((state) => state.compare?.projects);
  const activeTab = useSelector((state: RootState) => state.activeTab.activeTab);
  const pathname=usePathname();

  

  //console.log('activeTab',activeTab)

  const compareCount = listings?.length + projects?.length;

  useEffect(() => {
    setMounted(true);
  }, []);

  const showUserCompare = mounted && !!userInfo;
  const showCompareBadge = showUserCompare && compareCount > 0;

  useEffect(() => {
    dispatch(setisFocused(focused));
  }, [focused, dispatch]);

  return (
    <div
      className={cn(
        "fixed bottom-0 z-30 border-t border-gray-300 grid w-full translate-y-full grid-cols-5 bg-secondary px-1 py-2.5 shadow-sm transition-all duration-200 ease-in-out lg:hidden",
        scrollDirection === "up" && "translate-y-0"
      )}
    >
      <Link
        href="/"
        className={cn("flex flex-col items-center justify-center gap-y-1 px-1", pathname === '/' ? 'font-bold' : '')}
      >
        <Icon name="LuHouse" className={cn("h-6 w-6 ", pathname === '/' ? 'text-secondary-foreground' : '' )} />
        <span className="text-xs text-secondary-foreground">Home</span>
      </Link>
      {/* {pathname==='/find-property/buildings'||pathname==='/find-property/locality'?(
        <>
        <div onClick={()=>{setFocused(true)}} className="flex flex-col items-center justify-center gap-y-1 px-1">
        <Icon name="LuSearch" className="h-6 w-6 text-secondary-foreground" />
        <span className="text-xs text-secondary-foreground">Search</span>
        </div>
        </>
      ):(
        <>
        
      <SheetFilter
        active="rent"
        content={() => (
          <>
            <Suspense>
              {pathname.includes('/projects/')?(
                <>
                <FiltertListProjects/>
                </>
              ):(
                <>
              <FiltertListAll />
                </>
              )}
            </Suspense>
          </>
        )}
      >
        <Link
          href="#"
          className="flex flex-col items-center justify-center gap-y-1 px-1"
        >
          <Icon name="LuSearch" className="h-6 w-6 text-secondary-foreground" />
          <span className="text-xs text-secondary-foreground">Search</span>
        </Link>
      </SheetFilter>
        </>
      )} */}
      <div>
        <Link
            href="/projects/all"
            className={cn("flex flex-col items-center justify-center gap-y-1 px-1", pathname.includes('/projects/')||pathname.includes('/project') ? 'font-bold' : '')}
          >
            <Icon
              name="LuBuilding"
              className={cn("h-6 w-6 ", pathname.includes('/projects/')||pathname.includes('/project') ? 'text-secondary-foreground' : '')}
            />
            <span className="text-xs text-secondary-foreground">Projects</span>
          </Link>
        </div>
        <div>
        <Link
            href="/find-property/sale"
            className={cn("flex flex-col items-center justify-center gap-y-1 px-1", pathname.includes('find-property') ? 'font-bold' : '')}
          >
            <Icon
              name="MdApartment"
               className={cn("h-6 w-6 ", pathname.includes('find-property') ? 'text-secondary-foreground' : '')}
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
              className="h-6 w-6 "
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
              className="h-6 w-6 "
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
            <Icon name="LuUser" className="h-6 w-6 text-secondary-foreground" />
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
                className="h-6 w-6 "
              />
              <span className="text-xs text-secondary-foreground">Account</span>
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
          </SheetSignIn> */}
          {/* <Link
          href="?modal=signIn"
          className="flex flex-col items-center justify-center gap-y-1 px-1"
        >
          <Icon
            name="LuUser"
            className="h-6 w-6 text-secondary-foreground"
          />
          <span className="text-xs text-secondary-foreground">Account</span>
            </Link> */}
        </>
      )}
    </div>
  );
};
