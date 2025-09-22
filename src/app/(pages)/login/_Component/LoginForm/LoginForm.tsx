"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { email, z } from "zod"
import {signIn} from 'next-auth/react'
import { Button } from "@/components/ui/button"
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import { useSearchParams } from "next/navigation"
import { useState } from "react"
import { Loader2 } from "lucide-react"


const formSchema = z.object({
  email: z.email("invaild Email").nonempty('Email is Required'),
  password: z.string().nonempty('password is Required')
  .regex(/^[A-Za-z][A-Za-z0-9]{5,8}$/,'invaild password'),
  })


    export function LoginForm() {

        const [isLoading, setisLoading] = useState<boolean>(false)
        let searchParams=useSearchParams();
        const callback=searchParams.get('callback-url')
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
       email: "",
       password:''
    },
  })
 
  // 2. Define a submit handler.
  async function onSubmit(values: z.infer<typeof formSchema>) {
    setisLoading(true)
   const response= await signIn('credentials',{
    callbackUrl: callback??'/',
    redirect:true,
    email:values.email,
    password:values.password,
   });
   setisLoading(false)
  // console.log( response);
  }

  return (
    <Card className="p-6 w-sm">
        <Form {...form}>
            {searchParams.get('error')?<h1 className="text-destructive text-center text-2xl py-3">{searchParams.get('error')}</h1>:''}
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel> email</FormLabel>
              <FormControl>
                <Input placeholder="mariam@example.com" type="email" {...field} />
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
              <FormLabel> password</FormLabel>
              <FormControl>
                <Input placeholder="Mariam@123" type="password" {...field} />
              </FormControl>
              
              <FormMessage />
            </FormItem>
          )}
        />
        <Button disabled={isLoading} type="submit">{isLoading&&<Loader2/>}Submit</Button>
      </form>
    </Form></Card>
    
  )
}
