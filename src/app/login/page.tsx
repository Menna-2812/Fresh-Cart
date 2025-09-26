"use client"
import React, { useEffect } from 'react'
import { zodResolver } from "@hookform/resolvers/zod"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { useForm } from 'react-hook-form'
import { LoginSchemaType, loginSchema } from '@/schema/login.schema'
import { toast } from "sonner"
import { signIn } from "next-auth/react"
import  Link  from 'next/link';



const Login = () => {

  useEffect(() => {
    document.title = "Login Now"  
  }, [])

  const form = useForm<LoginSchemaType>({
    defaultValues: {
      "email": "",
      "password": "",
    },
    resolver: zodResolver(loginSchema)
  })

  async function handleLogin(values: LoginSchemaType) {
    const res = await signIn("credentials", {
      email: values.email,
      password: values.password,
      redirect: false,
      callbackUrl: "/"
    })
    if (res?.ok) {
      toast.success("Login success", {
        position: 'top-center',
        duration: 1000
      })
      window.location.href = res.url || "/"
    }
    else {
      toast.error(res?.error, {
        position: 'top-center',
        duration: 1000
      })
    }
  }
  return (
    <div className='mx-auto px-5 md:px-0 w-full my-12 md:w-1/2'>
      <h1 className='text-3xl text-center font-bold mb-5'>Login</h1>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(handleLogin)} className="space-y-8">
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Email Address</FormLabel>
                <FormControl>
                  <Input type="email" placeholder="Enter your email" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="password"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Password</FormLabel>
                <FormControl>
                  <Input type="password" placeholder="Enter the password" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <div className="flex items-center justify-between">
            <p>Forget Password?
            <Link href={"/forgetpassword"} className="decoration-2 hover:text-green-700"> Change Password</Link>
            </p>
          <Button className='' type="submit">Login</Button>

          </div>
        </form>
      </Form>
    </div>
  )
}


export default Login
