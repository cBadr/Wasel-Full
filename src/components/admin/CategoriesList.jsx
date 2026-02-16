'use client'
import { deleteCategory } from '@/actions/categories'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Trash2, Pencil } from 'lucide-react'

export default function CategoriesList({ categories, onEdit }) {
  const handleDelete = async (id) => {
    if (confirm('هل أنت متأكد من حذف هذا القسم؟')) {
      await deleteCategory(id)
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>قائمة الأقسام</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {categories.length === 0 ? (
            <p className="text-gray-500 text-center py-4">لا توجد أقسام مضافة</p>
          ) : (
            categories.map((cat) => (
              <div key={cat.id} className="flex items-center justify-between p-3 border rounded-lg">
                <div>
                  <h3 className="font-semibold">{cat.name}</h3>
                  <p className="text-sm text-gray-500">/{cat.slug}</p>
                  <p className="text-xs text-gray-400">{cat._count.services} خدمة</p>
                </div>
                <div className="flex gap-2">
                  <Button variant="ghost" size="icon" onClick={() => onEdit && onEdit(cat)} className="text-blue-500 hover:text-blue-700 hover:bg-blue-50">
                    <Pencil className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="icon" onClick={() => handleDelete(cat.id)} className="text-red-500 hover:text-red-700 hover:bg-red-50">
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            ))
          )}
        </div>
      </CardContent>
    </Card>
  )
}
