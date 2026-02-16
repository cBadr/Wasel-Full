'use client'

import { useActionState, useState } from 'react'
import { createTestimonial } from '@/actions/testimonials'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import ImageUpload from '@/components/ui/image-upload'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Star } from 'lucide-react'

const initialState = { error: null, success: null }

export default function TestimonialForm() {
  const [state, formAction, isPending] = useActionState(createTestimonial, initialState)
  const [avatar, setAvatar] = useState('')
  const [rating, setRating] = useState(5)

  return (
    <Card>
      <CardHeader>
        <CardTitle>إضافة رأي جديد</CardTitle>
      </CardHeader>
      <CardContent>
        <form action={formAction} className="space-y-4">
          <input type="hidden" name="avatar" value={avatar} />
          <input type="hidden" name="rating" value={rating} />
          
          {state?.error && <p className="text-red-500 text-sm">{state.error}</p>}
          {state?.success && <p className="text-green-500 text-sm">{state.success}</p>}

          <div className="space-y-2">
            <Label htmlFor="name">اسم العميل</Label>
            <Input id="name" name="name" required placeholder="اسم العميل" />
          </div>

          <div className="space-y-2">
            <Label htmlFor="role">المنصب / الشركة (اختياري)</Label>
            <Input id="role" name="role" placeholder="المدير التنفيذي لشركة..." />
          </div>

          <div className="space-y-2">
            <Label htmlFor="content">نص الرأي</Label>
            <Textarea id="content" name="content" required placeholder="رأي العميل في الخدمة..." rows={4} />
          </div>

          <div className="space-y-2">
            <Label>التقييم</Label>
            <div className="flex gap-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setRating(star)}
                  className={`p-1 rounded-full transition-colors ${rating >= star ? 'text-yellow-500' : 'text-gray-300'}`}
                >
                  <Star className="w-6 h-6 fill-current" />
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <Label>صورة العميل (اختياري)</Label>
            <ImageUpload value={avatar} onChange={setAvatar} label="رفع الصورة" />
          </div>

          <Button type="submit" disabled={isPending} className="w-full">
            {isPending ? 'جاري الإضافة...' : 'إضافة'}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
