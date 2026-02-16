'use client'

import { useActionState, useState } from 'react'
import { createPage, updatePage } from '@/actions/pages'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Switch } from '@/components/ui/switch'
import RichTextEditor from '@/components/ui/rich-text-editor'

const initialState = {
  error: null,
}

export default function PageForm({ page }) {
  const isEditing = !!page
  const action = isEditing ? updatePage.bind(null, page.id) : createPage
  const [state, formAction, isPending] = useActionState(action, initialState)
  
  const [content, setContent] = useState(page?.content || '')

  return (
    <form action={formAction} className="space-y-6 bg-white p-6 rounded-lg shadow-sm">
      <input type="hidden" name="content" value={content} />
      
      {state?.error && (
        <div className="bg-red-100 text-red-700 p-4 rounded-md mb-4 border border-red-200">
          {state.error}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <Label htmlFor="title">عنوان الصفحة</Label>
          <Input id="title" name="title" defaultValue={page?.title} required />
        </div>
        
        <div className="space-y-2">
          <Label htmlFor="slug">الرابط (Slug)</Label>
          <Input id="slug" name="slug" defaultValue={page?.slug} placeholder="يترك فارغاً للتوليد التلقائي" />
        </div>
      </div>

      <div className="space-y-2">
        <Label>محتوى الصفحة</Label>
        <RichTextEditor value={content} onChange={setContent} placeholder="اكتب محتوى الصفحة هنا..." />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-12">
        <div className="space-y-2">
          <Label htmlFor="seoTitle">عنوان SEO</Label>
          <Input id="seoTitle" name="seoTitle" defaultValue={page?.seoTitle} />
        </div>
        
        <div className="space-y-2">
          <Label htmlFor="seoDescription">وصف SEO</Label>
          <Textarea id="seoDescription" name="seoDescription" defaultValue={page?.seoDescription} />
        </div>
      </div>

      <div className="flex items-center gap-2">
        <Switch id="published" name="published" defaultChecked={page?.published ?? true} />
        <Label htmlFor="published">نشر الصفحة</Label>
      </div>

      <div className="flex justify-end gap-4">
        <Button type="button" variant="outline" onClick={() => window.history.back()}>
          إلغاء
        </Button>
        <Button type="submit" disabled={isPending}>
          {isPending ? 'جاري الحفظ...' : (isEditing ? 'تحديث الصفحة' : 'إنشاء الصفحة')}
        </Button>
      </div>
    </form>
  )
}
