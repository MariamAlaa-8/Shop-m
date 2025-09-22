'use client'

import { useState, useEffect } from 'react'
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
import { Loader2, ArrowLeft, User, Mail, Phone } from "lucide-react"
import toast from 'react-hot-toast'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { useSession } from 'next-auth/react'
import { getUserToken } from '@/Helpers/getUserToken/getUserToken'

const formSchema = z.object({
  name: z.string()
    .min(2, 'الاسم يجب أن يكون至少 حرفين')
    .nonempty('الاسم مطلوب'),
  email: z.string()
    .email('البريد الإلكتروني غير صحيح')
    .nonempty('البريد الإلكتروني مطلوب'),
  phone: z.string()
    .regex(/^01[0-2|5]{1}[0-9]{8}$/, 'رقم الهاتف يجب أن يكون 11 رقماً ويبدأ بـ 01')
    .nonempty('رقم الهاتف مطلوب'),
})

export default function UpdateProfile() {
  const [isLoading, setIsLoading] = useState(false)
  const [userData, setUserData] = useState<any>(null)
  const router = useRouter()
  const { data: session, update } = useSession()
  


  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
    },
  })

  

  async function onSubmit(values: z.infer<typeof formSchema>) {
     const token=await getUserToken()
      console.log('Token:', token)
    console.log('Data to send:', values)

    setIsLoading(true)
    try {
      const response = await fetch('https://ecommerce.routemisr.com/api/v1/users/updateMe/', {
        method: "PUT",
        headers: {
            token: token+'',
          "Content-Type": "application/json"
          
        },
        body: JSON.stringify({
          name: values.name,
          email: values.email,
          phone: values.phone
        })
      })

      const data = await response.json()

      if (data.status === 'success') {
        toast.success('تم تحديث البيانات بنجاح!')
        
        // تحديث الـ session بالبيانات الجديدة
        await update({
         
          user: {
           
            name: values.name,
            email: values.email,
            phone: values.phone
          }
        })
        
        router.push('/profile')
      } else {
        toast.error(data.message || 'حدث خطأ في تحديث البيانات')
        
      }
    } catch (error) {
      toast.error('حدث خطأ في الإتصال بالخادم')
    } finally {
      setIsLoading(false)
    }
  }

  

  return (
    <div className="min-h-screen flex flex-col justify-center items-center gap-6 p-4">
      {/* زر العودة */}
      <Link href="/profile" className="self-start mb-4 lg:absolute lg:top-8 lg:left-8">
        <Button variant="outline" className="flex items-center gap-2">
          <ArrowLeft size={16} />
          العودة للبروفايل
        </Button>
      </Link>

      <div className="w-full max-w-md">
        <Card className="p-6 shadow-lg">
          <div className="text-center mb-6">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <User size={24} className="text-blue-600" />
            </div>
            <h1 className="text-2xl font-bold text-gray-900">تحديث البيانات الشخصية</h1>
            <p className="text-gray-600 mt-2">
              قم بتحديث معلوماتك الشخصية
            </p>
          </div>

          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              {/* الاسم */}
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>الاسم</FormLabel>
                    <div className="relative">
                      <FormControl>
                        <Input 
                          placeholder="أدخل اسمك" 
                          {...field} 
                        />
                      </FormControl>
                      <User className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={16} />
                    </div>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* البريد الإلكتروني */}
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>البريد الإلكتروني</FormLabel>
                    <div className="relative">
                      <FormControl>
                        <Input 
                          placeholder="example@email.com" 
                          type="email"
                          {...field} 
                        />
                      </FormControl>
                      <Mail className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={16} />
                    </div>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* رقم الهاتف */}
              <FormField
                control={form.control}
                name="phone"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>رقم الهاتف</FormLabel>
                    <div className="relative">
                      <FormControl>
                        <Input 
                          placeholder="01XXXXXXXXX" 
                          type="tel"
                          {...field} 
                          onChange={(e) => {
                            // السماح فقط بالأرقام
                            const value = e.target.value.replace(/\D/g, '')
                            field.onChange(value)
                          }}
                        />
                      </FormControl>
                      <Phone className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={16} />
                    </div>
                    <FormMessage />
                    <p className="text-xs text-gray-500 mt-1">
                      رقم الهاتف يجب أن يكون 11 رقماً ويبدأ بـ 01
                    </p>
                  </FormItem>
                )}
              />
              
              <Button 
                disabled={isLoading} 
                type="submit" 
                className="w-full bg-blue-600 hover:bg-blue-700 mt-6"
                size="lg"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="animate-spin mr-2" size={16} />
                    جاري التحديث...
                  </>
                ) : (
                  'تحديث البيانات'
                )}
              </Button>
            </form>
          </Form>
        </Card>
      </div>
    </div>
  )
}