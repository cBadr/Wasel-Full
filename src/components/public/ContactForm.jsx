'use client'
import { useActionState } from 'react'
import { sendMessage } from '@/actions/contact'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'

const initialState = { success: null, error: null }

export default function ContactForm() {
  const [state, formAction, isPending] = useActionState(sendMessage, initialState)

  return (
    <form action={formAction} className="space-y-6">
      {state?.success && (
        <div className="bg-green-100 text-green-700 p-4 rounded-md">
          {state.success}
        </div>
      )}
      {state?.error && (
        <div className="bg-red-100 text-red-700 p-4 rounded-md">
          {state.error}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <Label htmlFor="name">الاسم</Label>
          <Input id="name" name="name" required />
        </div>
        <div className="space-y-2">
          <Label htmlFor="email">البريد الإلكتروني</Label>
          <Input id="email" name="email" type="email" required />
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <Label htmlFor="phone">رقم الهاتف</Label>
          <Input id="phone" name="phone" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="subject">الموضوع</Label>
          <Input id="subject" name="subject" />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="content">الرسالة</Label>
        <Textarea id="content" name="content" required className="min-h-[150px]" />
      </div>

      <Button type="submit" size="lg" className="w-full" disabled={isPending}>
        {isPending ? 'جاري الإرسال...' : 'إرسال الرسالة'}
      </Button>
    </form>
  )
}
