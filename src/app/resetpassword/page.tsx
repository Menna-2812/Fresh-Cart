"use client"

import { useForm } from "react-hook-form"
import { Form, FormField, FormItem, FormLabel, FormControl, FormMessage } from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { toast } from "sonner"
import { useRouter } from "next/navigation"
import { resetPasswordAction } from "@/AuthActions/resetPasswordAction"
import { useEffect } from "react"

type FormType = { email: string; newPassword: string }


export default function ResetPasswordPage() {

  useEffect(() => {
    document.title = "Reset Password"
  }, [])
  
  const router = useRouter()
  const form = useForm<FormType>({ defaultValues: { email: "", newPassword: "" } })

  async function handleSubmit(values: FormType) {
    try {
      await resetPasswordAction(values.email, values.newPassword)
      toast.success("Password reset successfully")
      router.push("/login")
    } catch (error) {
      toast.error(error.message)
    }
  }

  return (
    <div className="mx-auto my-12 w-full md:w-1/2">
      <h1 className="text-3xl font-bold text-center mb-5">Reset Password</h1>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-6">
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Email</FormLabel>
                <FormControl><Input {...field} type="email" placeholder="Enter your email" /></FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="newPassword"
            render={({ field }) => (
              <FormItem>
                <FormLabel>New Password</FormLabel>
                <FormControl><Input {...field} type="password" placeholder="Enter new password" /></FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <Button className="w-full" type="submit">Reset Password</Button>
        </form>
      </Form>
    </div>
  )
}
