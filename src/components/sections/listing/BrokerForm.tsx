"use client";
import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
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
import axios from "axios";
import { isFirstDayOfMonth } from "date-fns";
import { toast } from "sonner";

interface BrokerFormProps {
  firstname?: any;
  lastname?: any;
  phone?: any;
  firm_id?: any;
  agentEmail?: any;
  listing_id: any;
  broker_id: any;
}

const BrokerFormSchema = z.object({
  firstname: z.string(),
  lastname: z.string(),
  phone: z.string(),
  agent_email: z.string(),
  interest: z.string().min(2, {
    message: "Please select an enquiry type",
  }),
});

type BrokerFormValues = z.infer<typeof BrokerFormSchema>;

const BrokerForm = ({
  firstname,
  lastname,
  phone,
  agentEmail,
  broker_id,
  listing_id,
  // broker_id
  firm_id,
}: BrokerFormProps) => {
  const defaultValues = {
    firstname: firstname,
    lastname: lastname,
    phone: phone,
    agent_email: agentEmail,
    interest: "",
  };

  const form = useForm<BrokerFormValues>({
    resolver: zodResolver(BrokerFormSchema),
    defaultValues,
    mode: "onChange",
  });

  const onSubmit = async (data: BrokerFormValues) => {
    let { firstname, lastname, phone, interest } = data;
    if (interest == "") {
      toast.error("Please fill all the fields");
      return;
    }
    try {
      const payload = {
        name: firstname + " " + lastname,
        // lname:lastname,
        firm_id: firm_id,
        phone: phone,
        brokerId: broker_id,
        listing_id: listing_id,
        enquiryType: interest,
      };
      const response = await axios.post(
        "https://api.rezide.in/v1/contact/form",
        payload
      );
      console.log(payload);
      if (response.status == 200) {
        toast.success(`${response.data.message}`);
      }
    } catch (error) {
      console.log(error);
    }
    // isFirstDayOfMonth
  };
  return (
    <>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <CardContent className="px-3 pb-3 pt-0">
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
              <FormField
                control={form.control}
                name="agent_email"
                render={({ field }) => (
                  <FormItem>
                    <FormControl>
                      <Input
                        type="hidden"
                        {...field}
                        placeholder="Email Address"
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
                name="interest"
                render={({ field }) => (
                  <FormItem>
                    <FormControl>
                      <Select
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                      >
                        <FormControl>
                          <SelectTrigger className="bg-transaprent flex h-10 w-full flex-1 rounded-md border border-input px-3 py-2 text-sm shadow-none outline-none placeholder:text-muted-foreground focus-within:outline-none focus-within:ring-1 focus-within:ring-ring">
                            <SelectValue placeholder="Select" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectGroup>
                            <SelectLabel>Select option</SelectLabel>
                            <SelectItem value="I'm interested">
                              I&apos;m interested
                            </SelectItem>
                            <SelectItem value="Please contact me">
                              Please contact me
                            </SelectItem>
                            <SelectItem value=" I want to visit the property">
                              I want to visit the property
                            </SelectItem>
                            <SelectItem value="I want to make an offer">
                              I want to make an offer
                            </SelectItem>
                          </SelectGroup>
                        </SelectContent>
                      </Select>
                    </FormControl>
                    <FormMessage className="ml-1" />
                  </FormItem>
                )}
              />
            </div>
          </CardContent>
          <CardFooter className="mt-1 flex items-center justify-center p-3">
            <Button
              type="submit"
              variant="outline"
              className="bg-[#fff] text-xs"
            >
              SUBMIT
            </Button>
          </CardFooter>
        </form>
      </Form>
    </>
  );
};

export default BrokerForm;
