import prisma from '@/lib/prisma'
import ServiceForm from '@/components/admin/ServiceForm'

export default async function NewServicePage () {
  const categories = await prisma.category.findMany()

  return (
    <div className='space-y-6'>
      <h1 className='text-3xl font-bold'>إضافة خدمة جديدة</h1>
      <ServiceForm categories={categories} />
    </div>
  )
}
