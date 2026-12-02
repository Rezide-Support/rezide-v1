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

export const accountLinkItems = [
  {
    list: [
      {
        title: "Profile",
        href: "/dashboard/profile",
        icon: "LuUser",
      },
    ],
  },
  {
    title: "My Searches",
    list: [
      {
        title: "Viewed",
        href: "/dashboard/my-searches/viewed",
        icon: "LuEye",
      },
      {
        title: "Recommended",
        href: "/dashboard/my-searches/recommended",
        icon: "LuMoveDownLeft",
      },
      {
        title: "Shortlisted",
        href: "/dashboard/my-searches/shortlisted",
        icon: "LuHeart",
      },
      {
        title: "Visits",
        href: "/dashboard/my-searches/visits",
        icon: "LuCalendar",
      },
      {
        title: "Offers",
        href: "/dashboard/my-searches/offers",
        icon: "LuTag",
      },
      {
        title: "Rejected",
        href: "/dashboard/my-searches/rejected",
        icon: "LuThumbsDown",
      },
    ],
  },
  {
    title: "My Listings",
    list: [
      {
        title: "Visits",
        href: "/dashboard/my-listings/my-visits",
        icon: "LuCalendar",
      },
      {
        title: "Offers",
        href: "/dashboard/my-listings/my-offers",
        icon: "LuTag",
      },
    ],
  },
  // {
  //   list: [
  //     {
  //       title: "My Documents",
  //       href: "/dashboard/my-documents/ownership",
  //       icon: "LuFileText",
  //     },
  //   ],
  // },
  {
    list: [
      {
        title: "Settings",
        href: "/dashboard/settings",
        icon: "LuSettings",
      },
    ],
  },
  // {
  //   list: [
  //     {
  //       title: "Logout",
  //       href: "#",
  //       icon: "LuLogOut",
  //       onClick: handleLogout,
  //     },
  //   ],
  // },
];

export const AccountList = () => {
  const { replace } = useRouter();
  const dispatch = useAppDispatch();

  const [userLogout] = useLogoutMutation();

  const handleLogout = async () => {
    await userLogout({});
    dispatch(logout());
    // replace("/");
  };

  return (
    <>
      <nav>
        <ul>
          {accountLinkItems.map((item, index) => {
            return (
              <li key={index}>
                {item.title ? (
                  <AccordionElement
                    type="multiple"
                    defaultValue={[
                      item.title.replace(/\s/g, "-").toLowerCase(),
                    ]}
                    items={[
                      {
                        label: item.title,
                        accordionTrigger: {
                          className:
                            "text-base font-semibold text-secondary-foreground hover:no-underline p-4",
                        },
                        content: () => (
                          <ul className="px-4">
                            <li>
                              {item.list.map((link, index) => {
                                return (
                                  <li key={index}>
                                    <AccountLink
                                      href={link.href}
                                      title={link.title}
                                      icon={link.icon as keyof typeof Icon}
                                    />
                                  </li>
                                );
                              })}
                            </li>
                          </ul>
                        ),
                      },
                    ]}
                  />
                ) : (
                  <>
                    <AccountLink
                      href={item.list[0].href}
                      title={item.list[0].title}
                      icon={item.list[0].icon as keyof typeof Icon}
                    />
                    {accountLinkItems.length - 1 > index && <Separator />}
                  </>
                )}
              </li>
            );
          })}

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
