'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Button } from "@/components/ui/button"
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import { Loader2 } from "lucide-react"
import toast from 'react-hot-toast'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

const formSchema = z.object({
    email: z.string().email("Invalid email address").nonempty('Email is required'),
})

export default function ForgotPassword() {
    const [isLoading, setIsLoading] = useState(false)
    const [isSent, setIsSent] = useState(false)
    const router = useRouter()

    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            email: "",
        },
    })

    async function onSubmit(values: z.infer<typeof formSchema>) {
        setIsLoading(true)
        try {
            const response = await fetch('https://ecommerce.routemisr.com/api/v1/auth/forgotPasswords', {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    email: values.email
                })
            })

            const data = await response.json()
            console.log(data.message)
            console.log(data.status)


            if (
                data.status === 'success' ||
                data.message === 'Reset code sent to your email'
            ) {
                toast.success('Verification code has been sent to your email')
                setIsSent(true)
                console.log(data.message)
                 router.push('/verifyResetCode')

            } else if (data.status === undefined) {
                toast.error(data.message || 'Something went wrong')

            } else {
                toast.error('Unexpected error occurred')
            }

        } catch (error) {
            toast.error('Connection error occurred')
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <div className="min-h-screen flex flex-col justify-center items-center gap-8 p-4">
            <h1 className="text-4xl font-bold">Forgot Password</h1>

            <Card className="p-6 w-full max-w-md">
                 
                    <Form {...form}>
                        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                            <FormField
                                control={form.control}
                                name="email"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Email</FormLabel>
                                        <FormControl>
                                            <Input
                                                placeholder="example@email.com"
                                                type="email"
                                                {...field}
                                            />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />

                            <Button
                                disabled={isLoading}
                                type="submit"
                                className="w-full"
                            >
                                {isLoading && <Loader2 className="animate-spin mr-2" />}
                                Send Verification Code
                            </Button>

                           
                        </form>
                    </Form>
                
            </Card>
        </div>
    )
}