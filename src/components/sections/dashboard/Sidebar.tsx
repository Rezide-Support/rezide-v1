"use client";
import React from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { MdOutlineLocalOffer } from "react-icons/md";
import SectionTitle from "@/components/elements/SectionTitle";
import { Icon } from "@/components/elements/Icon";
import {
  accountLinkItems,
  AccountLink,
  AccountList,
} from "@/components/elements/AccountList";
import { AccordionElement } from "@/components/elements/AccordionElement";
import { AccountTab } from "@/components/elements/AccountTab";

const Sidebar = () => {
  const path = usePathname();
  return (
    <>
      <div className=" hidden h-[100%] w-[25%] border border-[#EAEAEA] pt-2 lg:block">
        <AccountTab />
        {/* <nav>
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
          </ul>
        </nav> */}
      </div>
    </>
  );
};

export default Sidebar;
