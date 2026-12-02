"use client";
import React from "react";
import Link from "next/link";
import { Icon } from "./Icon";
import { Separator } from "../ui/separator";
import { useLogoutMutation } from "@/lib/slice/api/userApiSlice";
import { logout } from "@/lib/slice/authSlice";
import { useAppDispatch } from "@/lib/hooks";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { resetCompare } from "@/lib/slice/compareSlice";
import { cn } from "@/lib/utils";

export const AccountTab = () => {
  const { replace } = useRouter();
  const dispatch = useAppDispatch();

  const [userLogout] = useLogoutMutation();

  const handleLogout = async () => {
    await userLogout({});
    dispatch(logout());
    dispatch(resetCompare());
    // replace("/");
  };

  const path = usePathname();

  const tabActive =
    path === "/dashboard/my-listings/my-visits" ||
    path === "/dashboard/my-listings/my-offers"
      ? "owners"
      : "seekers";

  return (
    <>
      <Tabs defaultValue={tabActive}>
        <TabsList className="grid h-11 w-full grid-cols-2 gap-1 rounded-full border bg-white shadow-sm">
          <TabsTrigger
            value="seekers"
            className="text-sm hover:rounded-full hover:bg-[#eee] hover:text-[#000] hover:shadow-md data-[state=active]:rounded-full data-[state=active]:bg-black data-[state=active]:text-white data-[state=active]:shadow-md"
          >
            Home Seeker
          </TabsTrigger>
          <TabsTrigger
            value="owners"
            className="text-sm hover:rounded-full hover:bg-[#eee] hover:text-[#000] hover:shadow-md data-[state=active]:rounded-full data-[state=active]:bg-black data-[state=active]:text-white data-[state=active]:shadow-md"
          >
            Home Owner
          </TabsTrigger>
        </TabsList>
        <TabsContent value="seekers">
          <Card className="rounded-none border-0 bg-inherit p-0 shadow-none">
            <CardContent className="p-0">
              <nav>
                <ul>
                  <li>
                    <Link
                      href={"/dashboard/my-searches/viewed"}
                      className={cn(
                        "flex items-center gap-x-2 p-4 text-sm text-secondary-foreground hover:bg-secondary",
                        path === "/dashboard/my-searches/viewed"
                          ? `bg-secondary`
                          : ``
                      )}
                    >
                      <Icon name="LuEye" className="" /> Viewed
                    </Link>
                  </li>
                  <li>
                    <Separator />
                    <Link
                      href={"/dashboard/my-searches/recommended"}
                      className={cn(
                        "flex items-center gap-x-2 p-4 text-sm text-secondary-foreground hover:bg-secondary",
                        path === "/dashboard/my-searches/recommended"
                          ? `bg-secondary`
                          : ``
                      )}
                    >
                      <Icon name="LuShare2" className="" /> Shared
                    </Link>
                  </li>
                  <li>
                    <Separator />
                    <Link
                      href={"/dashboard/my-searches/shortlisted"}
                      className={cn(
                        "flex items-center gap-x-2 p-4 text-sm text-secondary-foreground hover:bg-secondary",
                        path === "/dashboard/my-searches/shortlisted"
                          ? `bg-secondary`
                          : ``
                      )}
                    >
                      <Icon name="LuHeart" className="" /> Shortlisted
                    </Link>
                  </li>
                  <li>
                    <Separator />
                    <Link
                      href={"/dashboard/my-searches/visits"}
                      className={cn(
                        "flex items-center gap-x-2 p-4 text-sm text-secondary-foreground hover:bg-secondary",
                        path === "/dashboard/my-searches/visits"
                          ? `bg-secondary`
                          : ``
                      )}
                    >
                      <Icon name="LuCalendar" className="" /> Visits
                    </Link>
                  </li>
                  <li>
                    <Separator />
                    <Link
                      href={"/dashboard/my-searches/offers"}
                      className={cn(
                        "flex items-center gap-x-2 p-4 text-sm text-secondary-foreground hover:bg-secondary",
                        path === "/dashboard/my-searches/offers"
                          ? `bg-secondary`
                          : ``
                      )}
                    >
                      <Icon name="LuTag" className="" /> Offers
                    </Link>
                  </li>
                  <li>
                    <Separator />
                    <Link
                      href={"/dashboard/my-searches/rejected"}
                      className={cn(
                        "flex items-center gap-x-2 p-4 text-sm text-secondary-foreground hover:bg-secondary",
                        path === "/dashboard/my-searches/rejected"
                          ? `bg-secondary`
                          : ``
                      )}
                    >
                      <Icon name="LuThumbsDown" className="" /> Rejected
                    </Link>
                  </li>
                </ul>
              </nav>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="owners">
          <Card className="rounded-none border-0 bg-inherit p-0 shadow-none">
            <CardContent className="p-0">
              <nav>
                <ul>
                  <li>
                    <Link
                      href={"/dashboard/my-listings/my-visits"}
                      className={cn(
                        "flex items-center gap-x-2 p-4 text-sm text-secondary-foreground hover:bg-secondary",
                        path === "/dashboard/my-listings/my-visits"
                          ? `bg-secondary`
                          : ``
                      )}
                    >
                      <Icon name="LuCalendar" className="" /> Visits
                    </Link>
                  </li>
                  <li>
                    <Separator />
                    <Link
                      href={"/dashboard/my-listings/my-offers"}
                      className={cn(
                        "flex items-center gap-x-2 p-4 text-sm text-secondary-foreground hover:bg-secondary",
                        path === "/dashboard/my-listings/my-offers"
                          ? `bg-secondary`
                          : ``
                      )}
                    >
                      <Icon name="LuTag" className="" />
                      Offers
                    </Link>
                  </li>
                </ul>
              </nav>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
      <nav>
        <ul>
          {/* My Documents nav temporarily disabled on Feb 4 2026 */}
          {/**
           * <li>
           *   <Separator />
           *   <Link
           *     href={"/dashboard/my-documents/ownership"}
           *     className={cn(
           *       "flex items-center gap-x-2 p-4 text-sm text-secondary-foreground hover:bg-secondary",
           *       path === "/dashboard/my-documents/ownership"
           *         ? `bg-secondary`
           *         : ``
           *     )}
           *   >
           *     <Icon name="LuFileText" className="" /> My Documents
           *   </Link>
           * </li>
           */}
          <li>
            <Separator />
            <Link
              href={"/dashboard/profile"}
              className={cn(
                "flex items-center gap-x-2 p-4 text-sm text-secondary-foreground hover:bg-secondary",
                path === "/dashboard/profile" ? `bg-secondary` : ``
              )}
            >
              <Icon name="LuUser" className="" /> Profile
            </Link>
          </li>
          <li>
            <Separator />
            <Link
              href={"/dashboard/settings"}
              className={cn(
                "flex items-center gap-x-2 p-4 text-sm text-secondary-foreground hover:bg-secondary",
                path === "/dashboard/settings" ? `bg-secondary` : ``
              )}
            >
              <Icon name="LuSettings" className="" /> Settings
            </Link>
          </li>
          <li>
            <Separator />
            <Link
              href={"#"}
              onClick={handleLogout}
              className="flex items-center gap-x-2 p-4 text-sm text-secondary-foreground hover:bg-secondary"
            >
              <Icon name="LuLogOut" className="" /> Logout
            </Link>
          </li>
        </ul>
      </nav>
    </>
  );
};
