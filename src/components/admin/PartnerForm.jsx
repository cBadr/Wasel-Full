'use client'

import { useActionState } from 'react'
import { createPartner } from '@/actions/partners'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import ImageUpload from '@/components/ui/image-upload'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { useState } from 'react'

const initialState = { error: null, success: null }

export default function PartnerForm() {
  const [state, formAction, isPending] = useActionState(createPartner, initialState)
  const [logo, setLogo] = useState('')

  return (
    <Card>
      <CardHeader>
        <CardTitle>إضافة شريك جديد</CardTitle>
      </CardHeader>
      <CardContent>
        <form action={formAction} className="space-y-4">
          <input type="hidden" name="logo" value={logo} />
          
          {state?.error && <p className="text-red-500 text-sm">{state.error}</p>}
          {state?.success && <p className="text-green-500 text-sm">{state.success}</p>}

          <div className="space-y-2">
            <Label htmlFor="name">اسم الشركة</Label>
            <Input id="name" name="name" required placeholder="اسم الشركة" />
          </div>

          <div className="space-y-2">
            <Label>شعار الشركة</Label>
            <ImageUpload value={logo} onChange={setLogo} label="رفع الشعار" />
          </div>

          <Button type="submit" disabled={isPending || !logo} className="w-full">
            {isPending ? 'جاري الإضافة...' : 'إضافة'}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
