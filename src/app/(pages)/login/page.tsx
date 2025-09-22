import React from 'react'
import { LoginForm } from './_Component/LoginForm/LoginForm'
import ForgotPassword from '../forgotPassword/page'
import VerifyResetCode from '../verifyResetCode/page'
import ChangePassword from '../changePassword/page'
import Link from 'next/link'



export default function Login() {
  return<>
  <div className='min-h-[60vh] flex flex-col justify-center items-center gap-8'>
    <h1 className='text-4xl font-bold'> Welcome Back!</h1>
    <LoginForm/>
    <Link href="/forgotPassword" className="text-sm text-blue-600 hover:underline">
forgotPassword
</Link>
   
  

  </div>
  </>
}
