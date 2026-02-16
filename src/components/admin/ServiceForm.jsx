'use client'

import { useActionState, useState } from 'react'
import { createService, updateService } from '@/actions/services'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import ImageUpload from '@/components/ui/image-upload'
import RichTextEditor from '@/components/ui/rich-text-editor'
import { Switch } from '@/components/ui/switch'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

const initialState = {
  message: ''
}

export default function ServiceForm ({ categories, service }) {
  const action = service 
    ? updateService.bind(null, service.id) 
    : createService

  const [state, formAction, isPending] = useActionState(action, initialState)

  const [imageUrl, setImageUrl] = useState(service?.image || '')
  const [details, setDetails] = useState(service?.details || '')
  const [executionSteps, setExecutionSteps] = useState(service?.executionSteps || '')
  const [timeline, setTimeline] = useState(service?.timeline || '')
  const [isFeatured, setIsFeatured] = useState(service?.isFeatured || false)

  return (
    <form action={formAction} className='space-y-6 max-w-4xl'>
      <input type="hidden" name="image" value={imageUrl} />
      <input type="hidden" name="details" value={details} />
      <input type="hidden" name="executionSteps" value={executionSteps} />
      <input type="hidden" name="timeline" value={timeline} />
      <input type="hidden" name="isFeatured" value={isFeatured} />

      <Card>
        <CardHeader>
          <CardTitle>معلومات الخدمة الأساسية</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
            <div className='space-y-2'>
              <Label htmlFor='title'>اسم الخدمة</Label>
              <Input id='title' name='title' required placeholder='مثال: تصميم موقع' defaultValue={service?.title} />
            </div>

            <div className='space-y-2'>
              <Label htmlFor='slug'>الرابط المختصر (Slug)</Label>
              <Input id='slug' name='slug' required placeholder='website-design' defaultValue={service?.slug} />
            </div>
          </div>

          <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
            <div className='space-y-2'>
              <Label htmlFor='categoryId'>القسم</Label>
              <select
                id='categoryId'
                name='categoryId'
                required
                defaultValue={service?.categoryId}
                className='flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50'
              >
                <option value=''>اختر القسم</option>
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>
            
            <div className='grid grid-cols-2 gap-2'>
              <div className='space-y-2'>
                <Label htmlFor='price'>السعر (جنيه)</Label>
                <Input id='price' name='price' type='number' min='0' step='0.01' required defaultValue={service?.price} />
              </div>
              <div className='space-y-2'>
                <Label htmlFor='priceBeforeDiscount'>السعر قبل الخصم</Label>
                <Input id='priceBeforeDiscount' name='priceBeforeDiscount' type='number' min='0' step='0.01' defaultValue={service?.priceBeforeDiscount} />
              </div>
            </div>
          </div>

          <div className='flex items-center gap-4 border p-4 rounded-lg'>
             <div className="flex-1">
               <Label htmlFor="isFeatured" className="text-base font-medium">عرض في المميزة</Label>
               <p className="text-sm text-muted-foreground">تفعيل هذا الخيار سيظهر الخدمة في الصفحة الرئيسية</p>
             </div>
             <Switch 
               id="isFeatured" 
               checked={isFeatured} 
               onCheckedChange={setIsFeatured} 
             />
          </div>

          <div className='space-y-2'>
            <Label>صورة الخدمة</Label>
            <ImageUpload value={imageUrl} onChange={setImageUrl} label="رفع صورة الخدمة" />
          </div>

          <div className='space-y-2'>
            <Label htmlFor='description'>وصف مختصر</Label>
            <Textarea id='description' name='description' rows={3} required defaultValue={service?.description} />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>تفاصيل الخدمة</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className='space-y-2'>
            <Label>الوصف التفصيلي</Label>
            <RichTextEditor value={details} onChange={setDetails} placeholder="اكتب تفاصيل الخدمة..." />
          </div>

          <div className='space-y-2'>
            <Label>آلية التنفيذ</Label>
            <RichTextEditor value={executionSteps} onChange={setExecutionSteps} placeholder="اكتب خطوات تنفيذ الخدمة..." />
          </div>

          <div className='space-y-2'>
            <Label>الجدول الزمني</Label>
            <RichTextEditor value={timeline} onChange={setTimeline} placeholder="اكتب الجدول الزمني..." />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>تحسين محركات البحث (SEO)</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className='space-y-2'>
            <Label htmlFor='seoTitle'>عنوان الصفحة (Meta Title)</Label>
            <Input id='seoTitle' name='seoTitle' defaultValue={service?.seoTitle} />
          </div>

          <div className='space-y-2'>
            <Label htmlFor='seoDescription'>وصف الصفحة (Meta Description)</Label>
            <Textarea id='seoDescription' name='seoDescription' rows={3} defaultValue={service?.seoDescription} />
          </div>

          <div className='space-y-2'>
            <div className="flex justify-between items-center">
              <Label htmlFor='keywords'>الكلمات الدلالية (مفصولة بفواصل)</Label>
              <Button 
                type="button" 
                variant="outline" 
                size="sm"
                onClick={() => {
                  const title = document.getElementById('title').value;
                  const description = document.getElementById('description').value;
                  const categorySelect = document.getElementById('categoryId');
                  const category = categorySelect.options[categorySelect.selectedIndex]?.text || '';
                  
                  if (!title) return;

                  const words = [
                    ...title.split(' '),
                    category,
                    ...description.split(' ')
                  ].filter(w => w.length > 3)
                   .map(w => w.trim())
                   .filter((v, i, a) => a.indexOf(v) === i)
                   .slice(0, 10)
                   .join(', ');
                   
                  const keywordsInput = document.getElementById('keywords');
                  const currentKeywords = keywordsInput.value;
                  keywordsInput.value = currentKeywords ? `${currentKeywords}, ${words}` : words;
                }}
              >
                توليد تلقائي
              </Button>
            </div>
            <Input id='keywords' name='keywords' placeholder='تصميم, برمجة, تسويق' defaultValue={service?.keywords} />
          </div>
        </CardContent>
      </Card>

      {state?.error && (
        <div className='text-destructive text-sm bg-destructive/10 p-2 rounded text-center'>
          {state.error}
        </div>
      )}

      <div className="flex justify-end">
        <Button type='submit' className='w-full md:w-auto' disabled={isPending}>
          {isPending ? 'جاري الحفظ...' : (service ? 'تحديث الخدمة' : 'حفظ الخدمة')}
        </Button>
      </div>
    </form>
  )
}
