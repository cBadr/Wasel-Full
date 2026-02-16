import prisma from '@/lib/prisma'
import { notFound } from 'next/navigation'

export async function generateMetadata({ params }) {
  const { slug } = await params
  const page = await prisma.page.findUnique({
    where: { slug },
  })

  if (!page || !page.published) return {}

  return {
    title: page.seoTitle || page.title,
    description: page.seoDescription,
  }
}

export default async function DynamicPage({ params }) {
  const { slug } = await params
  
  const page = await prisma.page.findUnique({
    where: { slug },
  })

  if (!page || !page.published) {
    notFound()
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold mb-8">{page.title}</h1>
      <div 
        className="prose prose-lg max-w-none prose-p:text-gray-600 prose-headings:text-gray-900"
        dangerouslySetInnerHTML={{ __html: page.content }}
      />
    </div>
  )
}
