'use client'

import { useActionState } from 'react'
import { changePassword } from '@/actions/auth'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

export default function ChangePasswordForm({ userId }) {
  const [state, formAction, isPending] = useActionState(changePassword, null)

  return (
    <form action={formAction}>
      <input type="hidden" name="userId" value={userId} />
      <Card>
        <CardHeader>
          <CardTitle>تغيير كلمة المرور</CardTitle>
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

          <div className="space-y-2">
            <Label htmlFor="currentPassword">كلمة المرور الحالية</Label>
            <Input id="currentPassword" name="currentPassword" type="password" required />
          </div>

          <div className="space-y-2">
            <Label htmlFor="newPassword">كلمة المرور الجديدة</Label>
            <Input id="newPassword" name="newPassword" type="password" required />
          </div>

          <div className="space-y-2">
            <Label htmlFor="confirmPassword">تأكيد كلمة المرور الجديدة</Label>
            <Input id="confirmPassword" name="confirmPassword" type="password" required />
          </div>

          <Button type="submit" disabled={isPending}>
            {isPending ? 'جاري التغيير...' : 'تغيير كلمة المرور'}
          </Button>
        </CardContent>
      </Card>
    </form>
  )
}
