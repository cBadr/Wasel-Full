import prisma from '@/lib/prisma'
import PageForm from '@/components/admin/PageForm'
import { notFound } from 'next/navigation'

export default async function EditPage({ params }) {
  const { id } = await params
  
  const page = await prisma.page.findUnique({
    where: { id }
  })

  if (!page) {
    notFound()
  }

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">تعديل الصفحة: {page.title}</h1>
      <PageForm page={page} />
    </div>
  )
}
