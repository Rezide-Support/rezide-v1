"use client";
import React from "react";
import Link from "next/link";
import { AccordionElement } from "./AccordionElement";
import { Icon } from "./Icon";
import { cn } from "@/lib/utils";
import { Separator } from "../ui/separator";
import { useLogoutMutation } from "@/lib/slice/api/userApiSlice";
import { logout } from "@/lib/slice/authSlice";
import { useAppDispatch } from "@/lib/hooks";
import { useRouter } from "next/navigation";
import {
  Card,
  CardHeader,
  CardContent,
  CardFooter,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { TabElement } from "./TabElement";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export const AccountTab = () => {
  const { replace } = useRouter();
  const dispatch = useAppDispatch();

  const [userLogout] = useLogoutMutation();

  const handleLogout = async () => {
    await userLogout({});
    dispatch(logout());
    replace("/");
  };

  return (
    <>
      <Tabs defaultValue="seekers">
        <TabsList className="grid w-full grid-cols-2 gap-1 rounded-full border bg-white shadow-lg">
          <TabsTrigger
            value="seekers"
            className="text-sm hover:rounded-full hover:bg-[#eee] hover:text-[#000] hover:shadow-md data-[state=active]:rounded-full data-[state=active]:bg-black data-[state=active]:text-white data-[state=active]:shadow-md"
          >
            Home Seekers
          </TabsTrigger>
          <TabsTrigger
            value="owners"
            className="text-sm hover:rounded-full hover:bg-[#eee] hover:text-[#000] hover:shadow-md data-[state=active]:rounded-full data-[state=active]:bg-black data-[state=active]:text-white data-[state=active]:shadow-md"
          >
            Home Owners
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
                      className="flex items-center gap-x-2 p-4 text-sm text-secondary-foreground hover:bg-secondary"
                    >
                      <Icon name="LuEye" className="" /> Viewed
                    </Link>
                  </li>
                  <li>
                    <Separator />
                    <Link
                      href={"/dashboard/my-searches/recommended"}
                      className="flex items-center gap-x-2 p-4 text-sm text-secondary-foreground hover:bg-secondary"
                    >
                      <Icon name="LuMoveDownLeft" className="" /> Recommended
                    </Link>
                  </li>
                  <li>
                    <Separator />
                    <Link
                      href={"/dashboard/my-searches/shortlisted"}
                      className="flex items-center gap-x-2 p-4 text-sm text-secondary-foreground hover:bg-secondary"
                    >
                      <Icon name="LuHeart" className="" /> Shortlisted
                    </Link>
                  </li>
                  <li>
                    <Separator />
                    <Link
                      href={"/dashboard/my-searches/visits"}
                      className="flex items-center gap-x-2 p-4 text-sm text-secondary-foreground hover:bg-secondary"
                    >
                      <Icon name="LuCalendar" className="" /> Visits
                    </Link>
                  </li>
                  <li>
                    <Separator />
                    <Link
                      href={"/dashboard/my-searches/offers"}
                      className="flex items-center gap-x-2 p-4 text-sm text-secondary-foreground hover:bg-secondary"
                    >
                      <Icon name="LuTag" className="" /> Offers
                    </Link>
                  </li>
                  <li>
                    <Separator />
                    <Link
                      href={"/dashboard/my-searches/rejected"}
                      className="flex items-center gap-x-2 p-4 text-sm text-secondary-foreground hover:bg-secondary"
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
                      className="flex items-center gap-x-2 p-4 text-sm text-secondary-foreground hover:bg-secondary"
                    >
                      <Icon name="LuCalendar" className="" /> Visits
                    </Link>
                  </li>
                  <li>
                    <Separator />
                    <Link
                      href={"/dashboard/my-listings/my-offers"}
                      className="flex items-center gap-x-2 p-4 text-sm text-secondary-foreground hover:bg-secondary"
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
          <li>
            <Separator />
            <Link
              href={"/dashboard/profile"}
              className="flex items-center gap-x-2 p-4 text-sm text-secondary-foreground hover:bg-secondary"
            >
              <Icon name="LuUser" className="" /> Profile
            </Link>
          </li>
          {/* My Documents nav temporarily disabled on Feb 4 2026 */}
          {/* <li>
            <Separator />
            <Link
              href={"/dashboard/my-documents/ownership"}
              className="flex items-center gap-x-2 p-4 text-sm text-secondary-foreground hover:bg-secondary"
            >
              <Icon name="LuFileText" className="" /> My Documents
            </Link>
          </li> */}
          <li>
            <Separator />
            <Link
              href={"/dashboard/settings"}
              className="flex items-center gap-x-2 p-4 text-sm text-secondary-foreground hover:bg-secondary"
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
      {/* <TabElement
        className="grid w-full grid-cols-2 gap-1 rounded-full border bg-white shadow-lg"
        defaultValue="tab-home-seekers"
        tabs={[
          {
            label: "Home Seekers",
            tabTrigger: {
              className:
                "text-xs hover:rounded-full hover:bg-[#eee] hover:text-[#000] hover:shadow-md data-[state=active]:rounded-full data-[state=active]:bg-black data-[state=active]:text-white data-[state=active]:shadow-md",
            },
            content: () => (
              <Card className="rounded-none border-0 bg-inherit p-0 shadow-none">
                <CardContent className="p-0">
                  <nav>
                    <ul>
                      <li>
                        <Link
                          href={"/dashboard/my-searches/viewed"}
                          className="flex items-center gap-x-2 p-4 text-sm text-secondary-foreground hover:bg-secondary"
                        >
                          <Icon name="LuEye" className="" /> Viewed
                        </Link>
                      </li>
                      <li>
                        <Separator />
                        <Link
                          href={"/dashboard/my-searches/recommended"}
                          className="flex items-center gap-x-2 p-4 text-sm text-secondary-foreground hover:bg-secondary"
                        >
                          <Icon name="LuMoveDownLeft" className="" />{" "}
                          Recommended
                        </Link>
                      </li>
                      <li>
                        <Separator />
                        <Link
                          href={"/dashboard/my-searches/shortlisted"}
                          className="flex items-center gap-x-2 p-4 text-sm text-secondary-foreground hover:bg-secondary"
                        >
                          <Icon name="LuHeart" className="" /> Shortlisted
                        </Link>
                      </li>
                      <li>
                        <Separator />
                        <Link
                          href={"/dashboard/my-searches/visits"}
                          className="flex items-center gap-x-2 p-4 text-sm text-secondary-foreground hover:bg-secondary"
                        >
                          <Icon name="LuCalendar" className="" /> Visits
                        </Link>
                      </li>
                      <li>
                        <Separator />
                        <Link
                          href={"/dashboard/my-searches/offers"}
                          className="flex items-center gap-x-2 p-4 text-sm text-secondary-foreground hover:bg-secondary"
                        >
                          <Icon name="LuTag" className="" /> Offers
                        </Link>
                      </li>
                      <li>
                        <Separator />
                        <Link
                          href={"/dashboard/my-searches/rejected"}
                          className="flex items-center gap-x-2 p-4 text-sm text-secondary-foreground hover:bg-secondary"
                        >
                          <Icon name="LuThumbsDown" className="" /> Rejected
                        </Link>
                      </li>
                    </ul>
                  </nav>
                </CardContent>
              </Card>
            ),
          },
          {
            label: "Home Owners",
            tabTrigger: {
              className:
                "text-xs hover:rounded-full hover:bg-[#eee] hover:text-[#000] hover:shadow-md data-[state=active]:rounded-full data-[state=active]:bg-black data-[state=active]:text-white data-[state=active]:shadow-md",
            },
            content: () => (
              <Card className="rounded-none border-0 bg-inherit p-0 shadow-none">
                <CardContent className="p-0">
                  <nav>
                    <ul>
                      <li>
                        <Link
                          href={"/dashboard/my-listings/my-visits"}
                          className="flex items-center gap-x-2 p-4 text-sm text-secondary-foreground hover:bg-secondary"
                        >
                          <Icon name="LuCalendar" className="" /> Visits
                        </Link>
                      </li>
                      <li>
                        <Separator />
                        <Link
                          href={"/dashboard/my-listings/my-offers"}
                          className="flex items-center gap-x-2 p-4 text-sm text-secondary-foreground hover:bg-secondary"
                        >
                          <Icon name="LuTag" className="" />
                          Offers
                        </Link>
                      </li>
                    </ul>
                  </nav>
                </CardContent>
              </Card>
            ),
          },
        ]}
      /> */}
      {/*<nav>
        <ul>
          <li>
            <Separator />
            <Link
              href={"/dashboard/profile"}
              className="flex items-center gap-x-2 p-4 text-sm text-secondary-foreground hover:bg-secondary"
            >
              <Icon name="LuUser" className="" /> Profile
            </Link>
          </li>
          <li>
            <Separator />
            <Link
              href={"/dashboard/my-documents/ownership"}
              className="flex items-center gap-x-2 p-4 text-sm text-secondary-foreground hover:bg-secondary"
            >
              <Icon name="LuFileText" className="" /> My Documents
            </Link>
          </li>
          <li>
            <Separator />
            <Link
              href={"/dashboard/settings"}
              className="flex items-center gap-x-2 p-4 text-sm text-secondary-foreground hover:bg-secondary"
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
      </nav> */}
    </>
  );
};

export const AccountLink = ({
  className,
  href,
  icon: LinkIcon,
  title,
  iconClassName,
  onClick,
}: {
  className?: string;
  href: string;
  icon?: keyof typeof Icon;
  title: string;
  iconClassName?: string;
  onClick?: () => void;
}) => {
  return (
    <Link
      href={href}
      className={cn(
        "flex items-center gap-x-2 p-4 text-sm text-secondary-foreground hover:bg-secondary",
        className
      )}
      onClick={onClick}
    >
      {!!LinkIcon && (
        <Icon
          name={LinkIcon}
          className={cn("text-secondary-foreground", iconClassName)}
        />
      )}
      {title}
    </Link>
  );
};
