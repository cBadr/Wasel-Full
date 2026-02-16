import prisma from '@/lib/prisma'
import TestimonialForm from '@/components/admin/TestimonialForm'
import TestimonialsList from '@/components/admin/TestimonialsList'

export default async function TestimonialsPage() {
  const testimonials = await prisma.testimonial.findMany({
    orderBy: { createdAt: 'desc' }
  })

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-bold mb-6">إدارة آراء العملاء</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-1">
          <TestimonialForm />
        </div>
        <div className="md:col-span-2">
          <TestimonialsList testimonials={testimonials} />
        </div>
      </div>
    </div>
  )
}
