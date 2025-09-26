"use client"

import { useEffect } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { Form, FormField, FormItem, FormLabel, FormControl, FormMessage } from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { toast } from "sonner"
import { useRouter } from "next/navigation"
import { resetPasswordAction } from "@/AuthActions/resetPasswordAction"

// ✅ Schema Validation
const resetPasswordSchema = z.object({
  email: z.string().email("Invalid email address"),
  newPassword: z.string().min(6, "Password must be at least 6 characters"),
})

type ResetPasswordFormType = z.infer<typeof resetPasswordSchema>

export default function ResetPasswordPage() {
  useEffect(() => {
    document.title = "Reset Password"
  }, [])

  const router = useRouter()

  const form = useForm<ResetPasswordFormType>({
    defaultValues: { email: "", newPassword: "" },
    resolver: zodResolver(resetPasswordSchema),
  })

  async function handleSubmit(values: ResetPasswordFormType) {
    try {
      await resetPasswordAction(values.email, values.newPassword)
      toast.success("Password reset successfully", { position: "top-center" })
      router.push("/login")
    } catch (error) {
      const errMsg =
        error instanceof Error
          ? error.message
          : "Failed to reset password. Please try again."
      toast.error(errMsg, { position: "top-center" })
    }
  }

  return (
    <div className="mx-auto my-12 w-full md:w-1/2 px-5 md:px-0">
      <h1 className="text-3xl font-bold text-center mb-5">Reset Password</h1>
      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(handleSubmit)}
          className="space-y-6"
        >
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Email</FormLabel>
                <FormControl>
                  <Input {...field} type="email" placeholder="Enter your email" />
                </FormControl>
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
                <FormControl>
                  <Input {...field} type="password" placeholder="Enter new password" />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <Button
            className="w-full"
            type="submit"
            disabled={form.formState.isSubmitting}
          >
            {form.formState.isSubmitting ? "Resetting..." : "Reset Password"}
          </Button>
        </form>
      </Form>
    </div>
  )
}
