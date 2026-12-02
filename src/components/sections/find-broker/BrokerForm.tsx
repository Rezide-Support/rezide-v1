"use client";
import React from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Input } from "@/components/ui/input";
import { CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form";
import { PhoneInput } from "@/components/elements/PhoneInput";
import { Icon } from "@/components/elements/Icon";
import { toast } from "sonner";

interface BrokerFormProps {
  firstname?: string;
  lastname?: string;
  phone?: string;
  email?: string;
  firmId?: string;
}

const BrokerFormSchema = z.object({
  firstname: z
    .string()
    .trim()
    .min(1, { message: "First name is required" }),
  lastname: z
    .string()
    .trim()
    .optional()
    .or(z.literal("")),
  phone: z
    .string()
    .trim()
    .refine((value) => value.replace(/[^0-9+]/g, "").length >= 8, {
      message: "Please enter a valid phone number",
    }),
  email: z
    .string()
    .trim()
    .email({ message: "Please enter a valid email address" }),
});

type BrokerFormValues = z.infer<typeof BrokerFormSchema>;

type AcknowledgementState = {
  title: string;
  description: string;
};

const BrokerForm = ({
  firstname,
  lastname,
  phone,
  email,
  firmId,
}: BrokerFormProps) => {
  const defaultValues = React.useMemo(
    () => ({
      firstname: firstname ?? "",
      lastname: lastname ?? "",
      phone: phone ?? "",
      email: email ?? "",
    }),
    [firstname, lastname, phone, email]
  );

  const form = useForm<BrokerFormValues>({
    resolver: zodResolver(BrokerFormSchema),
    defaultValues,
    mode: "onChange",
  });

  React.useEffect(() => {
    form.reset(defaultValues);
  }, [defaultValues, form]);

  const [acknowledgement, setAcknowledgement] = React.useState<
    AcknowledgementState | null
  >(null);
  const acknowledgementTimerRef = React.useRef<NodeJS.Timeout | null>(null);

  const showAcknowledgement = (
    values: BrokerFormValues,
    serverMessage?: string
  ) => {
    if (acknowledgementTimerRef.current) {
      clearTimeout(acknowledgementTimerRef.current);
    }

    const fullName = [values.firstname, values.lastname]
      .filter((part): part is string => Boolean(part && part.trim()))
      .join(" ");

    setAcknowledgement({
      title: "Request received",
      description:
        serverMessage ||
        `Thanks${fullName ? `, ${fullName}` : ""}! Our realtor partner will reach out shortly.`,
    });

    acknowledgementTimerRef.current = setTimeout(() => {
      setAcknowledgement(null);
      acknowledgementTimerRef.current = null;
    }, 30_000);
  };

  React.useEffect(() => {
    return () => {
      if (acknowledgementTimerRef.current) {
        clearTimeout(acknowledgementTimerRef.current);
      }
    };
  }, []);

  const onSubmit = async (data: BrokerFormValues) => {
    if (!firmId) {
      toast.error("Unable to identify this realtor firm. Please refresh the page and try again.");
      return;
    }

    const payload = {
      firm_id: firmId,
      fname: data.firstname.trim(),
      lname: data.lastname?.trim() || "",
      mobile: data.phone.replace(/\s+/g, ""),
      email: data.email.trim(),
      enquiryType: "realtor",
    };

    try {
      const response = await fetch(
        "https://api.rezide.in/v1/contact/form/realtor",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(payload),
        }
      );

      let responseBody: any = null;
      try {
        responseBody = await response.json();
      } catch (jsonError) {
        // Ignore JSON parse issues for non-JSON responses
      }

      if (!response.ok) {
        throw new Error(
          responseBody?.message ||
            "We couldn't submit your details right now. Please try again."
        );
      }

      showAcknowledgement(data, responseBody?.message);
      toast.success(responseBody?.message || "Your request has been submitted.");
      form.reset(defaultValues);
    } catch (error) {
      console.error("[BrokerForm] Failed to submit realtor contact form", error);
      toast.error(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again in a moment."
      );
    }
  };

  const { isSubmitting } = form.formState;

  return (
    <>
      <Form {...form}>
        {acknowledgement ? (
          <CardContent
            className="flex flex-col items-center gap-3 p-6 text-center"
            role="status"
            aria-live="polite"
          >
            <span className="rounded-full bg-emerald-50 p-3">
              <Icon name="FaCheckCircle" className="h-8 w-8 text-emerald-600" />
            </span>
            <p className="text-base font-semibold text-emerald-700">
              {acknowledgement.title}
            </p>
            <p className="text-sm text-muted-foreground">
              {acknowledgement.description}
            </p>
          </CardContent>
        ) : (
          <form onSubmit={form.handleSubmit(onSubmit)}>
            <CardContent className="p-3">
              <div className="mt-4">
                <FormField
                  control={form.control}
                  name="firstname"
                  render={({ field }) => (
                    <FormItem>
                      <FormControl>
                        <Input
                          type="text"
                          placeholder="First Name"
                          {...field}
                          className="bg-transaprent flex h-10 w-full flex-1 rounded-md border border-input px-3 py-2 text-sm shadow-none outline-none placeholder:text-muted-foreground focus-within:outline-none focus-within:ring-1 focus-within:ring-ring"
                        />
                      </FormControl>
                      <FormMessage className="ml-1" />
                    </FormItem>
                  )}
                />
              </div>
              <div className="mt-4">
                <FormField
                  control={form.control}
                  name="lastname"
                  render={({ field }) => (
                    <FormItem>
                      <FormControl>
                        <Input
                          type="text"
                          placeholder="Last Name"
                          {...field}
                          className="bg-transaprent flex h-10 w-full flex-1 rounded-md border border-input px-3 py-2 text-sm shadow-none outline-none placeholder:text-muted-foreground focus-within:outline-none focus-within:ring-1 focus-within:ring-ring"
                        />
                      </FormControl>
                      <FormMessage className="ml-1" />
                    </FormItem>
                  )}
                />
              </div>
              <div className="mt-4">
                <FormField
                  control={form.control}
                  name="phone"
                  render={({ field }) => (
                    <FormItem>
                      <FormControl>
                        <PhoneInput
                          value={field.value}
                          onValueChange={field.onChange}
                        />
                      </FormControl>
                      <FormMessage className="ml-1" />
                    </FormItem>
                  )}
                />
              </div>
              <div className="mt-4">
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormControl>
                        <Input
                          type="email"
                          placeholder="Email"
                          {...field}
                          className="bg-transaprent flex h-10 w-full flex-1 rounded-md border border-input px-3 py-2 text-sm shadow-none outline-none placeholder:text-muted-foreground focus-within:outline-none focus-within:ring-1 focus-within:ring-ring"
                        />
                      </FormControl>
                      <FormMessage className="ml-1" />
                    </FormItem>
                  )}
                />
              </div>
            </CardContent>
            <CardFooter className="mt-1 flex flex-col items-center gap-2 p-3">
              <Button
                type="submit"
                className="w-full text-xs"
                disabled={isSubmitting}
                aria-busy={isSubmitting}
              >
                {isSubmitting ? "Sending..." : "Connect with me"}
              </Button>
              <p className="text-center text-[11px] text-muted-foreground">
                By submitting this form you agree to our
                <Link
                  href="/terms-conditions"
                  className="px-1 font-medium text-primary"
                >
                  Terms & Conditions
                </Link>
                and
                <Link href="/privacy-policy" className="px-1 font-medium text-primary">
                  Privacy Policy
                </Link>
                , and consent to being contacted by Rezide and its partner realtors.
              </p>
            </CardFooter>
          </form>
        )}
      </Form>
    </>
  );
};

export default BrokerForm;
