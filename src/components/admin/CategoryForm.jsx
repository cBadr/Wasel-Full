'use client'
import { useActionState, useEffect } from 'react'
import { createCategory, updateCategory } from '@/actions/categories'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

const initialState = { success: null, error: null }

export default function CategoryForm({ category, onCancel, onSuccess }) {
  const action = category 
    ? updateCategory.bind(null, category.id)
    : createCategory

  const [state, formAction, isPending] = useActionState(action, initialState)

  useEffect(() => {
    if (state?.success && onSuccess) {
      // Small delay to show success message before clearing
      const timer = setTimeout(() => {
        onSuccess()
      }, 1000)
      return () => clearTimeout(timer)
    }
  }, [state?.success, onSuccess])

  return (
    <Card>
      <CardHeader>
        <CardTitle>{category ? 'تعديل القسم' : 'إضافة قسم جديد'}</CardTitle>
      </CardHeader>
      <CardContent>
        <form action={formAction} className="space-y-4">
          {state?.success && <p className="text-green-600 text-sm">{state.success}</p>}
          {state?.error && <p className="text-red-600 text-sm">{state.error}</p>}
          
          <div className="space-y-2">
            <Label htmlFor="name">اسم القسم</Label>
            <Input 
              id="name" 
              name="name" 
              required 
              placeholder="مثال: تطوير المواقع" 
              defaultValue={category?.name || ''}
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="slug">الرابط (Slug)</Label>
            <Input 
              id="slug" 
              name="slug" 
              required 
              placeholder="example: web-dev" 
              defaultValue={category?.slug || ''}
            />
          </div>

          <div className="flex gap-2">
            <Button type="submit" className="flex-1" disabled={isPending}>
              {isPending ? 'جاري الحفظ...' : (category ? 'تحديث' : 'إضافة')}
            </Button>
            {category && (
              <Button type="button" variant="outline" onClick={onCancel} disabled={isPending}>
                إلغاء
              </Button>
            )}
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
