'use client'

import { useActionState } from 'react'
import { updateProfile } from '@/actions/profile'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

export default function ProfileForm({ user }) {
  const [state, formAction, isPending] = useActionState(updateProfile, null)

  return (
    <form action={formAction}>
      <Card>
        <CardHeader>
          <CardTitle>تعديل الملف الشخصي</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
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

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="name">الاسم الكامل</Label>
              <Input id="name" name="name" defaultValue={user.name} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">البريد الإلكتروني</Label>
              <Input id="email" name="email" defaultValue={user.email} disabled className="bg-gray-100" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone">رقم الهاتف</Label>
              <Input id="phone" name="phone" defaultValue={user.phone} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="company">الشركة</Label>
              <Input id="company" name="company" defaultValue={user.company} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="jobTitle">المسمى الوظيفي</Label>
              <Input id="jobTitle" name="jobTitle" defaultValue={user.jobTitle} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="address">العنوان</Label>
              <Input id="address" name="address" defaultValue={user.address} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="city">المدينة</Label>
              <Input id="city" name="city" defaultValue={user.city} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="country">الدولة</Label>
              <Input id="country" name="country" defaultValue={user.country} />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="bio">نبذة عني</Label>
            <Textarea id="bio" name="bio" defaultValue={user.bio} className="h-32" />
          </div>

          <Button type="submit" disabled={isPending}>
            {isPending ? 'جاري الحفظ...' : 'حفظ التغييرات'}
          </Button>
        </CardContent>
      </Card>
    </form>
  )
}
