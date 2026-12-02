'use client'

import React from "react"
import { useForm, SubmitHandler } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { toast } from "sonner"
import { useDispatch } from "react-redux"

import { PhoneInput } from "@/components/elements/PhoneInput"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form"
import {
  Select,
  SelectTrigger,
  SelectContent,
  SelectItem,
  SelectValue,
} from "@/components/ui/select"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Icon } from "@/components/elements/Icon"
import { cn } from "@/lib/utils"
import { useSendOTPMutation } from "@/lib/slice/api/userApiSlice"
import { updateFormData } from "@/lib/slice/signUpSlice"
import { useAppDispatch, useAppSelector } from "@/lib/hooks"
import { useGetSalutationsQuery } from "@/lib/slice/api/repositoryApiSlice"

const SignUpFormSchema = z.object({
  user_role: z.string(),
  user_group: z.string(),
  salutation: z.string(),
  firstname: z
    .string()
    .min(2, { message: "First name must be at least 2 characters" }),
  lastname: z
    .string()
    .min(2, { message: "Last name must be at least 2 characters" }),
  email: z.string().email("Please enter a valid email"),
  mobile: z.string().min(1, "Please enter a valid mobile number"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  confirm_password: z.string().min(6, "Please confirm your password"),
}).refine((data) => data.password === data.confirm_password, {
  message: "Passwords don't match",
  path: ["confirm_password"],
})

type SignUpFormValues = z.infer<typeof SignUpFormSchema>

const defaultValues: SignUpFormValues = {
  user_role: "customer",
  user_group: "64b263414a6652391296cb74",
  salutation: "",
  firstname: "",
  lastname: "",
  email: "",
  mobile: "",
  password: "",
  confirm_password: "",
}

export const SignUpForm = () => {
  const { replace } = useRouter()
  const [visiblePass, setVisiblePass] = React.useState(false)
  const [visibleCPass, setVisibleCPass] = React.useState(false)
  const dispatch = useAppDispatch()

  const { data: getSalutations } = useGetSalutationsQuery({})

  const salutation = getSalutations?.data ?? []

  const form = useForm<SignUpFormValues>({
    resolver: zodResolver(SignUpFormSchema),
    defaultValues,
    mode: "onChange",
  })

  const [sendOTP] = useSendOTPMutation()

  const onSubmit: SubmitHandler<SignUpFormValues> = async (data) => {
    console.log(data);
    const { confirm_password, mobile, ...rest } = data
    const phone = mobile.replace(/\+/g, "")

    try {
      const res = await sendOTP(phone)
      if ('data' in res) {
        toast.success("OTP Sent!")
        dispatch(updateFormData({ phone, ...rest }))
        form.reset()
        replace("?modal=signUpOtp")
      }
    } catch (error) {
      console.error(error)
      toast.error("Failed to send OTP")
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <FormField
          control={form.control}
          name="salutation"
          render={({ field }) => (
            <FormItem>
              <FormControl>
                <Select
                  onValueChange={field.onChange}
                  defaultValue={field.value}
                >
                  <FormControl>
                    <SelectTrigger className="bg-transparent flex h-10 w-full flex-1 rounded-md border border-input px-3 py-2 text-sm shadow-none outline-none placeholder:text-muted-foreground focus-within:outline-none focus-within:ring-1 focus-within:ring-ring">
                      <SelectValue placeholder="Select" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {salutation.map((item: any, index: number) => (
                      <SelectItem key={index} value={`${item._id}`}>
                        {item.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </FormControl>
              <FormMessage className="ml-1" />
            </FormItem>
          )}
        />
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
                  className="bg-transparent flex h-10 w-full flex-1 rounded-md border border-input px-3 py-2 text-sm shadow-none outline-none placeholder:text-muted-foreground focus-within:outline-none focus-within:ring-1 focus-within:ring-ring"
                />
              </FormControl>
              <FormMessage className="ml-1" />
            </FormItem>
          )}
        />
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
                  className="bg-transparent flex h-10 w-full flex-1 rounded-md border border-input px-3 py-2 text-sm shadow-none outline-none placeholder:text-muted-foreground focus-within:outline-none focus-within:ring-1 focus-within:ring-ring"
                />
              </FormControl>
              <FormMessage className="ml-1" />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="mobile"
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
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormControl>
                <Input
                  type="email"
                  placeholder="Email"
                  {...field}
                  className="bg-transparent flex h-10 w-full flex-1 rounded-md border border-input px-3 py-2 text-sm shadow-none outline-none placeholder:text-muted-foreground focus-within:outline-none focus-within:ring-1 focus-within:ring-ring"
                />
              </FormControl>
              <FormMessage className="ml-1" />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="password"
          render={({ field }) => (
            <FormItem>
              <FormControl>
                <div className="flex flex-wrap items-center rounded-md border border-input focus-within:outline-none focus-within:ring-1 focus-within:ring-ring">
                  <Input
                    type={visiblePass ? "text" : "password"}
                    {...field}
                    placeholder="Enter password"
                    className="flex h-10 w-full flex-1 rounded-md border-none bg-transparent px-3 py-2 text-sm outline-none placeholder:text-muted-foreground focus-visible:ring-0 disabled:cursor-not-allowed disabled:opacity-50"
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    className="hover:bg-transparent hover:text-secondary-foreground focus:outline-none focus:ring-0 focus:ring-ring disabled:pointer-events-none disabled:opacity-50"
                    onClick={() => setVisiblePass(!visiblePass)}
                  >
                    <Icon name={visiblePass ? "LuEyeOff" : "LuEye"} />
                  </Button>
                </div>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="confirm_password"
          render={({ field }) => (
            <FormItem>
              <FormControl>
                <div className="flex flex-wrap items-center rounded-md border border-input focus-within:outline-none focus-within:ring-1 focus-within:ring-ring">
                  <Input
                    type={visibleCPass ? "text" : "password"}
                    {...field}
                    placeholder="Confirm password"
                    className="flex h-10 w-full flex-1 rounded-md border-none bg-transparent px-3 py-2 text-sm outline-none placeholder:text-muted-foreground focus-visible:ring-0 disabled:cursor-not-allowed disabled:opacity-50"
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    className="hover:bg-transparent hover:text-secondary-foreground focus:outline-none focus:ring-0 focus:ring-ring disabled:pointer-events-none disabled:opacity-50"
                    onClick={() => setVisibleCPass(!visibleCPass)}
                  >
                    <Icon name={visibleCPass ? "LuEyeOff" : "LuEye"} />
                  </Button>
                </div>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit" className="w-full">
          Next
        </Button>
      </form>
    </Form>
  )
}

