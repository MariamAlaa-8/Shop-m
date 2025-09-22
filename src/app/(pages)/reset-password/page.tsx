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
import { Loader2, ArrowLeft, Eye, EyeOff } from "lucide-react"
import toast from 'react-hot-toast'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

const formSchema = z.object({
  email: z.string()
    .email('Invalid email address')
    .nonempty('Email is required'),
  newPassword: z.string()
    .min(6, 'Password must be at least 6 characters')
    .regex(/^[A-Za-z][A-Za-z0-9]{5,8}$/, 'Invalid password')
    .nonempty('New password is required'),
})

export default function ResetPassword() {
  const [isLoading, setIsLoading] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const router = useRouter()

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
      newPassword: "",
    },
  })

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true)
    try {
      const resetCode = localStorage.getItem('resetCode')
      
      if (!resetCode) {
        toast.error('Verification code not found, please try again')
        router.push('/forgotPassword')
        return
      }

      const response = await fetch('https://ecommerce.routemisr.com/api/v1/auth/resetPassword', {
        method: "PUT",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          email: values.email,
          newPassword: values.newPassword
        })
      })

      const data = await response.json()

      if (data.token) {
        toast.success('Password has been reset successfully!')
        
        localStorage.removeItem('resetCode')
        
        router.push('/login')
      } else {
        toast.error(data.message || 'An error occurred while resetting the password')
      }
    } catch (error) {
      toast.error('An error occurred while connecting to the server')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex flex-col justify-center items-center gap-6 p-4">
      {/* Back button */}
      <Link href="/verify-reset-code" className="self-start mb-4 lg:absolute lg:top-8 lg:left-8">
        <Button variant="outline" className="flex items-center gap-2">
          <ArrowLeft size={16} />
          Back
        </Button>
      </Link>

      <div className="w-full max-w-md">
        <Card className="p-6 shadow-lg">
          <div className="text-center mb-6">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">🔑</span>
            </div>
            <h1 className="text-2xl font-bold text-gray-900">Reset Password</h1>
            <p className="text-gray-600 mt-2">
              Enter your email and new password
            </p>
          </div>

          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              {/* Email */}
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

              {/* New Password */}
              <FormField
                control={form.control}
                name="newPassword"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>New Password</FormLabel>
                    <div className="relative">
                      <FormControl>
                        <Input 
                          placeholder="Enter your new password" 
                          type={showPassword ? "text" : "password"}
                          {...field} 
                        />
                      </FormControl>
                      <button
                        type="button"
                        className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                        onClick={() => setShowPassword(!showPassword)}
                      >
                        {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                      </button>
                    </div>
                    <FormMessage />
                    <p className="text-xs text-gray-500 mt-1">
                      Password must contain: uppercase letter, lowercase letter, number, and special character
                    </p>
                  </FormItem>
                )}
              />
              
              <Button 
                disabled={isLoading} 
                type="submit" 
                className="w-full bg-green-600 hover:bg-green-700 mt-6"
                size="lg"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="animate-spin mr-2" size={16} />
                    Resetting...
                  </>
                ) : (
                  'Reset Password'
                )}
              </Button>
            </form>
          </Form>

          <div className="mt-6 text-center">
            <p className="text-sm text-gray-600">
              Remembered your password?{' '}
              <Link href="/login" className="text-green-600 hover:underline">
                Login
              </Link>
            </p>
          </div>
        </Card>

        {/* Extra Information */}
        <div className="mt-6 p-4 bg-blue-50 rounded-lg">
          <h3 className="font-semibold text-blue-800 mb-2">Important Information:</h3>
          <ul className="text-sm text-blue-600 space-y-1">
            <li>• Make sure you enter the correct email</li>
            <li>• Password should be strong and secure</li>
            <li>• After resetting, you can log in with your new password</li>
          </ul>
        </div>
      </div>
    </div>
  )
}