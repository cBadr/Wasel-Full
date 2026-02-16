import prisma from '@/lib/prisma'
import HeroSection from '@/components/ui/hero-section'
import ServicesPreview from '@/components/home/ServicesPreview'
import Features from '@/components/home/Features'
import PartnersSection from '@/components/home/PartnersSection'
import TestimonialsSection from '@/components/home/TestimonialsSection'

export default async function Home () {
  const settings = await prisma.setting.findMany()
  const settingsMap = settings.reduce((acc, curr) => {
    acc[curr.key] = curr.value
    return acc
  }, {})

  const featuredServices = await prisma.service.findMany({
    where: { isFeatured: true },
    take: 4,
    orderBy: { createdAt: 'desc' },
    include: { 
      category: true,
      orders: true
    }
  })

  // Fallback to latest services if no featured ones
  const services = featuredServices.length > 0 
    ? featuredServices 
    : await prisma.service.findMany({
        take: 4,
        orderBy: { createdAt: 'desc' },
        include: { category: true }
      })

  const partners = await prisma.partner.findMany({
    orderBy: { createdAt: 'desc' }
  })

  const testimonials = await prisma.testimonial.findMany({
    orderBy: { createdAt: 'desc' },
    take: 6
  })

  return (
    <div className='flex flex-col gap-0'>
      <HeroSection />
      <PartnersSection partners={partners} />
      <ServicesPreview services={services} />
      <Features />
      <TestimonialsSection testimonials={testimonials} />
    </div>
  )
}
