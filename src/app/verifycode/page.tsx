"use client"
import { useForm } from "react-hook-form"
import { Form, FormField, FormItem, FormLabel, FormControl, FormMessage } from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { toast } from "sonner"
import { useRouter } from "next/navigation"
import { verifyResetCodeAction } from "@/AuthActions/verifyResetCodeAction"
import { useEffect } from "react"

type FormType = { code: string }

export default function VerifyCodePage() {
   useEffect(() => {
    document.title = "Verify Code"  
  }, [])
  const router = useRouter()
  const form = useForm<FormType>({ defaultValues: { code: "" } })

  async function handleSubmit(values: FormType) {
    try {
      await verifyResetCodeAction(values.code)
      toast.success("Code verified successfully")
      router.push("/resetpassword") 
    } catch (error) {
      toast.error(error.message)
    }
  }

  return (
    <div className="mx-auto my-12 w-full md:w-1/2">
      <h1 className="text-3xl font-bold text-center mb-5">Verify Code</h1>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-6">
          <FormField
            control={form.control}
            name="code"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Enter Code</FormLabel>
                <FormControl><Input {...field} placeholder="Enter the code sent to your email" /></FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <Button className="w-full" type="submit">Verify Code</Button>
        </form>
      </Form>
    </div>
  )
}
