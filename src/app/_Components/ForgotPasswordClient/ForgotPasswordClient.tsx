"use client";
import { useForm } from "react-hook-form";
import { Form, FormField, FormItem, FormLabel, FormControl, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { forgotPasswordAction } from "@/AuthActions/forgotPasswordAction";

type FormType = { email: string };

export default function ForgotPasswordClient() {
  const router = useRouter();
  const form = useForm<FormType>({ defaultValues: { email: "" } });

  async function handleSubmit(values: FormType) {
    try {
      await forgotPasswordAction(values.email);
      toast.success("Reset code sent to your email");
      router.push("/verifycode");
    } catch (error) {
      if (error instanceof Error) {
        toast.error(error.message);
      } else {
        toast.error("Something went wrong");
      }
    }
  }

  return (
    <div className="mx-auto my-12 w-full md:w-1/2">
      <h1 className="text-3xl font-bold text-center mb-5">Forgot Password</h1>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-6">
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
          <Button className="w-full" type="submit">
            Send Reset Code
          </Button>
        </form>
      </Form>
    </div>
  );
}
