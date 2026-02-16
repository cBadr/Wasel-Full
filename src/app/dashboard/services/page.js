import prisma from '@/lib/prisma'
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import ServiceOrderButton from '@/components/dashboard/ServiceOrderButton'
import { Badge } from '@/components/ui/badge'

export default async function ServicesPage() {
  const services = await prisma.service.findMany({
    include: { category: true },
    orderBy: { createdAt: 'desc' },
  })

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">طلب خدمة جديدة</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((service) => (
          <Card key={service.id} className="flex flex-col">
            <div className="relative h-48 w-full bg-gray-100">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img 
                src={service.image || '/placeholder.svg'} 
                alt={service.title}
                className="object-cover w-full h-full rounded-t-lg"
              />
            </div>
            <CardHeader>
              <div className="flex justify-between items-start">
                <CardTitle className="text-xl">{service.title}</CardTitle>
                <Badge variant="outline">{service.category.name}</Badge>
              </div>
            </CardHeader>
            <CardContent className="flex-1">
              <p className="text-muted-foreground line-clamp-3 mb-4">
                {service.description}
              </p>
              <div className="flex items-center gap-2">
                <span className="text-2xl font-bold text-primary">{service.price} ج.م</span>
                {service.priceBeforeDiscount && (
                  <span className="text-sm text-gray-400 line-through">
                    {service.priceBeforeDiscount} ج.م
                  </span>
                )}
              </div>
            </CardContent>
            <CardFooter>
              <ServiceOrderButton serviceId={service.id} price={service.price} />
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  )
}
