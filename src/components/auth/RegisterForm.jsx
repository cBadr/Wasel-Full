'use client'

import { useActionState } from 'react'
import { register } from '@/actions/auth'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import Link from 'next/link'
import { useState } from 'react'

export default function RegisterForm() {
  const [state, formAction, isPending] = useActionState(register, null)
  const [success, setSuccess] = useState(false)

  // Use useEffect to handle success redirect or state update if needed
  // For now, we'll just show the success message

  return (
    <form action={formAction} className="space-y-6">
      <div className="space-y-2">
        <Label htmlFor="name">الاسم الكامل</Label>
        <Input id="name" name="name" required placeholder="أحمد محمد" />
      </div>
      <div className="space-y-2">
        <Label htmlFor="email">البريد الإلكتروني</Label>
        <Input id="email" type="email" name="email" required placeholder="name@example.com" />
      </div>
      <div className="space-y-2">
        <Label htmlFor="phone">رقم الهاتف</Label>
        <Input id="phone" type="tel" name="phone" placeholder="010xxxxxxxxx" />
      </div>
      <div className="space-y-2">
        <Label htmlFor="password">كلمة المرور</Label>
        <Input id="password" type="password" name="password" required placeholder="••••••••" minLength={6} />
      </div>

      {state?.error && (
        <div className="bg-destructive/15 text-destructive text-sm p-3 rounded-md">
          {state.error}
        </div>
      )}
      
      {state?.success && (
        <div className="bg-green-100 text-green-700 text-sm p-3 rounded-md">
          {state.success}
          <div className="mt-2">
            <Link href="/login" className="font-bold hover:underline">
              اضغط هنا لتسجيل الدخول
            </Link>
          </div>
        </div>
      )}

      <Button type="submit" className="w-full" disabled={isPending}>
        {isPending ? 'جاري إنشاء الحساب...' : 'إنشاء حساب'}
      </Button>

      <div className="text-center text-sm">
        لديك حساب بالفعل؟{' '}
        <Link href="/login" className="font-medium text-primary hover:underline">
          تسجيل الدخول
        </Link>
      </div>
    </form>
  )
}
