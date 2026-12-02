"use client";
import React from "react";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export type AccordionElementProps = {
  style?: any;
  items: {
    label: string;
    content: () => React.ReactNode;
    AccordionTrigger?: Omit<
      React.ComponentPropsWithoutRef<typeof AccordionTrigger>,
      "value"
    >;
    AccordionContent?: Omit<
      React.ComponentPropsWithoutRef<typeof AccordionContent>,
      "value"
    >;
    [key: string]: any;
  }[];
} & React.ComponentProps<typeof Accordion>;

export const AccordionElement = ({
  style,
  items,
  ...AccordionProps
}: AccordionElementProps) => {
  return (
    <Accordion {...AccordionProps}>
      {items.map((item, index) => (
        <AccordionItem
          key={index}
          value={item.label.replace(/\s/g, "-").toLowerCase()}
        >
          <AccordionTrigger
            {...item.accordionTrigger}
            style={{ color: `${style}` }}
          >
            {item.label}
          </AccordionTrigger>
          <AccordionContent {...item.accordionContent}>
            {item.content()}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
};
