import prisma from '@/lib/prisma'
import ServiceForm from '@/components/admin/ServiceForm'
import { notFound } from 'next/navigation'

export default async function EditServicePage({ params }) {
  const { id } = await params
  const service = await prisma.service.findUnique({
    where: { id }
  })
  const categories = await prisma.category.findMany()

  if (!service) return notFound()

  return (
    <div className="max-w-2xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6">تعديل الخدمة</h1>
      <ServiceForm service={service} categories={categories} />
    </div>
  )
}
