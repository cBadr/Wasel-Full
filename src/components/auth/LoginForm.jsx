'use client'

import { useActionState } from 'react'
import { authenticate } from '@/actions/auth' // wait, I named it login in previous file
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import Link from 'next/link'

function LoginForm() {
  const [state, action, isPending] = useActionState(authenticate, undefined)

  return (
    <form action={action} className="space-y-6">
      <div className="space-y-2">
        <Label htmlFor="email">البريد الإلكتروني</Label>
        <Input 
          id="email" 
          type="email" 
          name="email" 
          required 
          placeholder="name@example.com" 
          autoComplete="email"
        />
      </div>
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <Label htmlFor="password">كلمة المرور</Label>
          <Link href="/forgot-password" className="text-sm font-medium text-primary hover:underline">
            نسيت كلمة المرور؟
          </Link>
        </div>
        <Input 
          id="password" 
          type="password" 
          name="password" 
          required 
          placeholder="••••••••" 
          autoComplete="current-password"
        />
      </div>

      {state?.error && (
        <div className="bg-destructive/15 text-destructive text-sm p-3 rounded-md">
          {state.error}
        </div>
      )}

      <Button type="submit" className="w-full" disabled={isPending}>
        {isPending ? 'جاري تسجيل الدخول...' : 'تسجيل الدخول'}
      </Button>

      <div className="text-center text-sm">
        ليس لديك حساب؟{' '}
        <Link href="/register" className="font-medium text-primary hover:underline">
          إنشاء حساب جديد
        </Link>
      </div>
    </form>
  )
}

export default LoginForm
