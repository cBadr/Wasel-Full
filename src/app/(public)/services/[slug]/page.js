import prisma from '@/lib/prisma'
import { notFound } from 'next/navigation'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { Badge } from '@/components/ui/badge'
import { Check, Clock, Settings, ArrowLeft } from 'lucide-react'
import { auth } from '@/auth'
import ServiceOrderModal from '@/components/public/ServiceOrderModal'

export async function generateMetadata({ params }) {
  const { slug } = await params
  const service = await prisma.service.findUnique({
    where: { slug },
  })

  if (!service) return {}

  return {
    title: service.seoTitle || service.title,
    description: service.seoDescription || service.description,
    keywords: service.keywords,
  }
}

export default async function ServiceDetailPage ({ params }) {
  const session = await auth()
  const { slug } = await params
  
  const service = await prisma.service.findUnique({
    where: { slug },
    include: { category: true }
  })

  if (!service) {
    notFound()
  }

  // Fetch similar services
  const similarServices = await prisma.service.findMany({
    where: {
      categoryId: service.categoryId,
      id: { not: service.id }
    },
    take: 3
  })

  return (
    <div className='container mx-auto px-4 py-12'>
      <div className='grid grid-cols-1 lg:grid-cols-2 gap-12 items-start mb-16'>
        {/* Visual Section */}
        <div className='relative aspect-video bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl overflow-hidden shadow-sm border'>
          {service.image ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={service.image} alt={service.title} className="w-full h-full object-cover" />
          ) : (
            <div className='absolute inset-0 flex items-center justify-center'>
              <span className='text-5xl font-black text-gray-200 select-none'>{service.title}</span>
            </div>
          )}
        </div>

        {/* Content Section */}
        <div className='space-y-6'>
          <div>
            <Badge variant='secondary' className='mb-4'>
              {service.category.name}
            </Badge>
            <h1 className='text-3xl lg:text-4xl font-bold tracking-tight mb-4 text-gray-900'>
              {service.title}
            </h1>
            <p className='text-lg text-gray-600 leading-relaxed'>
              {service.description}
            </p>
          </div>

          <div className='flex items-end gap-4 border-b pb-6'>
            <div className='text-3xl font-bold text-primary'>
              {service.price} <span className='text-lg font-normal text-muted-foreground'>ج.م</span>
            </div>
            {service.priceBeforeDiscount && (
              <div className='text-lg text-muted-foreground line-through mb-1'>
                {service.priceBeforeDiscount} ج.م
              </div>
            )}
          </div>

          <div className='flex flex-col sm:flex-row gap-4 pt-4'>
            <div className='flex-1'>
              <ServiceOrderModal service={service} session={session} />
            </div>
            <Link href='/services' className='flex-none'>
              <Button variant='outline' size='lg' className='w-full sm:w-auto h-12'>
                تصفح خدمات أخرى
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* Details Tabs/Sections */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-12">
          {/* Details */}
          {service.details && (
            <section className="bg-white rounded-xl p-8 shadow-sm border">
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                <Check className="w-6 h-6 text-primary" />
                تفاصيل الخدمة
              </h2>
              <div 
                className="prose prose-lg max-w-none prose-p:text-gray-600 prose-headings:text-gray-900"
                dangerouslySetInnerHTML={{ __html: service.details }}
              />
            </section>
          )}

          {/* Execution Steps */}
          {service.executionSteps && (
            <section className="bg-white rounded-xl p-8 shadow-sm border">
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                <Settings className="w-6 h-6 text-primary" />
                آلية التنفيذ
              </h2>
              <div 
                className="prose prose-lg max-w-none prose-p:text-gray-600 prose-headings:text-gray-900"
                dangerouslySetInnerHTML={{ __html: service.executionSteps }}
              />
            </section>
          )}

          {/* Timeline */}
          {service.timeline && (
            <section className="bg-white rounded-xl p-8 shadow-sm border">
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                <Clock className="w-6 h-6 text-primary" />
                الجدول الزمني
              </h2>
              <div 
                className="prose prose-lg max-w-none prose-p:text-gray-600 prose-headings:text-gray-900"
                dangerouslySetInnerHTML={{ __html: service.timeline }}
              />
            </section>
          )}
        </div>

        {/* Sidebar / Similar Services */}
        <div className="lg:col-span-1">
          <div className="bg-gray-50 rounded-xl p-6 border sticky top-24">
            <h3 className="text-xl font-bold mb-4">خدمات مشابهة</h3>
            <div className="space-y-4">
              {similarServices.length > 0 ? (
                similarServices.map((similar) => (
                  <Link 
                    key={similar.id} 
                    href={`/services/${similar.slug}`}
                    className="block group bg-white p-4 rounded-lg shadow-sm hover:shadow-md transition-shadow"
                  >
                    <h4 className="font-semibold text-gray-900 group-hover:text-primary transition-colors mb-1">
                      {similar.title}
                    </h4>
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-gray-500">{similar.category?.name}</span>
                      <span className="font-medium text-primary">{similar.price} ج.م</span>
                    </div>
                  </Link>
                ))
              ) : (
                <p className="text-gray-500 text-sm">لا توجد خدمات مشابهة حالياً</p>
              )}
            </div>
            
            <div className="mt-8 pt-6 border-t">
              <Link href="/services" className="flex items-center text-primary hover:underline gap-2">
                <ArrowLeft className="w-4 h-4" />
                عرض كل الخدمات
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
