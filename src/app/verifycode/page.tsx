"use client"

import { useEffect } from "react"
import { useForm } from "react-hook-form"
import { z } from "zod"
import { zodResolver } from "@hookform/resolvers/zod"
import { Form, FormField, FormItem, FormLabel, FormControl, FormMessage } from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { toast } from "sonner"
import { useRouter } from "next/navigation"
import { verifyResetCodeAction } from "@/AuthActions/verifyResetCodeAction"

const verifyCodeSchema = z.object({
  code: z
    .string()
    .regex(/^\d{6}$/, "Code must be exactly 6 digits"),
})

type VerifyCodeFormType = z.infer<typeof verifyCodeSchema>

export default function VerifyCodePage() {
  useEffect(() => {
    document.title = "Verify Code"
  }, [])

  const router = useRouter()

  const form = useForm<VerifyCodeFormType>({
    defaultValues: { code: "" },
    resolver: zodResolver(verifyCodeSchema),
  })

  async function handleSubmit(values: VerifyCodeFormType) {
    try {
      await verifyResetCodeAction(values.code)
      toast.success("Code verified successfully", { position: "top-center" })
      router.push("/resetpassword")
    } catch (error) {
      const errMsg =
        error instanceof Error
          ? error.message
          : "Invalid code. Please try again."
      toast.error(errMsg, { position: "top-center" })
    }
  }

  return (
    <div className="mx-auto my-12 w-full md:w-1/2 px-5 md:px-0">
      <h1 className="text-3xl font-bold text-center mb-5">Verify Code</h1>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-6">
          <FormField
            control={form.control}
            name="code"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Enter 6-digit Code</FormLabel>
                <FormControl>
                  <Input
                    {...field}
                    placeholder="Enter the 6-digit code"
                    maxLength={6}
                    inputMode="numeric"
                  />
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
            {form.formState.isSubmitting ? "Verifying..." : "Verify Code"}
          </Button>
        </form>
      </Form>
    </div>
  )
}
