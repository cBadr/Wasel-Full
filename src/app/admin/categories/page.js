import prisma from '@/lib/prisma'
import CategoriesManager from '@/components/admin/CategoriesManager'

export default async function CategoriesPage() {
  const categories = await prisma.category.findMany({
    orderBy: { createdAt: 'desc' },
    include: { _count: { select: { services: true } } }
  })

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">أقسام الخدمات</h1>
      <CategoriesManager categories={categories} />
    </div>
  )
}
