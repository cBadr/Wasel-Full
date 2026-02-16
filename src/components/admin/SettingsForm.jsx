'use client'

import { useActionState, useState } from 'react'
import { updateSettings } from '@/actions/settings'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import ImageUpload from '@/components/ui/image-upload'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'

const initialState = {
  success: null,
  error: null
}

export default function SettingsForm({ settings }) {
  const [state, formAction, isPending] = useActionState(updateSettings, initialState)
  const getVal = (key) => settings[key]?.value || ''
  
  const [logoType, setLogoType] = useState(getVal('logo_type') || 'text')
  const [logoUrl, setLogoUrl] = useState(getVal('logo_url'))

  return (
    <form action={formAction} className="space-y-6">
      <input type="hidden" name="logo_type" value={logoType} />
      <input type="hidden" name="logo_url" value={logoUrl} />

      {state?.success && (
        <div className="bg-green-100 text-green-700 p-4 rounded-md mb-4 border border-green-200">
          {state.success}
        </div>
      )}
      {state?.error && (
        <div className="bg-red-100 text-red-700 p-4 rounded-md mb-4 border border-red-200">
          {state.error}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>عام</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="site_name">اسم الموقع</Label>
              <Input id="site_name" name="site_name" defaultValue={getVal('site_name')} />
            </div>
            
            <div className="space-y-2">
              <Label>نوع الشعار</Label>
              <Select value={logoType} onValueChange={setLogoType}>
                <SelectTrigger>
                  <SelectValue placeholder="اختر نوع الشعار" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="text">نص (اسم الموقع)</SelectItem>
                  <SelectItem value="image">صورة (شعار)</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {logoType === 'image' && (
              <div className="space-y-2">
                <Label>شعار الموقع</Label>
                <ImageUpload value={logoUrl} onChange={setLogoUrl} label="رفع الشعار" />
              </div>
            )}

            <div className="space-y-2">
              <Label htmlFor="site_description">وصف الموقع</Label>
              <Textarea id="site_description" name="site_description" defaultValue={getVal('site_description')} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="about_us">من نحن (النص الكامل)</Label>
              <Textarea id="about_us" name="about_us" className="h-32" defaultValue={getVal('about_us')} />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>معلومات التواصل</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="phone">رقم الهاتف</Label>
              <Input id="phone" name="phone" defaultValue={getVal('phone')} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="whatsapp">واتساب</Label>
              <Input id="whatsapp" name="whatsapp" defaultValue={getVal('whatsapp')} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">البريد الإلكتروني</Label>
              <Input id="email" name="email" defaultValue={getVal('email')} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="address">العنوان</Label>
              <Input id="address" name="address" defaultValue={getVal('address')} />
            </div>
          </CardContent>
        </Card>

        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle>شبكات التواصل الاجتماعي</CardTitle>
          </CardHeader>
          <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="facebook">فيسبوك</Label>
              <Input id="facebook" name="facebook" defaultValue={getVal('facebook')} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="twitter">تويتر</Label>
              <Input id="twitter" name="twitter" defaultValue={getVal('twitter')} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="instagram">انستجرام</Label>
              <Input id="instagram" name="instagram" defaultValue={getVal('instagram')} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="linkedin">لينكد إن</Label>
              <Input id="linkedin" name="linkedin" defaultValue={getVal('linkedin')} />
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="flex justify-end">
        <Button type="submit" disabled={isPending}>
          {isPending ? 'جاري الحفظ...' : 'حفظ الإعدادات'}
        </Button>
      </div>
    </form>
  )
}
