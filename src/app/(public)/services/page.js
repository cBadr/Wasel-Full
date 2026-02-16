import prisma from '@/lib/prisma'
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import Image from 'next/image'
import { Layers, Star, Clock } from 'lucide-react'
import { motion } from 'framer-motion'

function renderStars (rating) {
  const stars = []
  for (let i = 1; i <= 5; i++) {
    stars.push(
      <Star
        key={i}
        className={`w-4 h-4 ${
          i <= rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'
        }`}
      />
    )
  }
  return <div className='flex items-center'>{stars}</div>
}

export default async function ServicesPage () {
  const categories = await prisma.category.findMany({
    include: {
      services: {
        include: {
          orders: true
        }
      }
    }
  })

  return (
    <div className='container mx-auto px-4 py-12'>
      <div className='text-center mb-16'>
        <h1 className='text-4xl font-bold mb-4'>خدماتنا</h1>
        <p className='text-muted-foreground max-w-2xl mx-auto'>
          نقدم مجموعة متكاملة من الخدمات الرقمية لتلبية احتياجات نمو أعمالك
        </p>
      </div>
      
      {categories.map((category) => (
        category.services.length > 0 && (
          <div key={category.id} className='mb-16'>
            <div className='flex items-center gap-4 mb-8'>
              <div className='h-8 w-1 bg-primary rounded-full' />
              <h2 className='text-2xl font-bold'>{category.name}</h2>
            </div>
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
              {category.services.map((service, index) => (
                <motion.div
                  key={service.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                >
                  <Card className='flex flex-col h-full overflow-hidden hover:shadow-xl transition-all duration-300 border-primary/10 group bg-card'>
                    <div className="relative w-full h-48 bg-muted overflow-hidden">
                      {service.image ? (
                        <Image
                          src={service.image}
                          alt={service.title}
                          fill
                          className="object-cover transition-transform duration-500 group-hover:scale-110"
                        />
                      ) : (
                        <div className="flex items-center justify-center w-full h-full bg-primary/5 group-hover:bg-primary/10 transition-colors">
                          <Layers className='w-16 h-16 text-primary/40 group-hover:text-primary/60 transition-colors' />
                        </div>
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-4">
                        <Link href={`/services/${service.slug}`}>
                          <Button size='sm' variant='secondary' className="font-semibold">تصفح الخدمة</Button>
                        </Link>
                      </div>
                    </div>
                    
                    <CardHeader className='pb-2 pt-6'>
                      <CardTitle className='text-center text-xl group-hover:text-primary transition-colors'>
                        {service.title}
                      </CardTitle>
                    </CardHeader>
                    
                    <CardContent className='text-center text-muted-foreground text-sm flex-1 px-6'>
                      <p className="line-clamp-3 leading-relaxed mb-4">
                        {service.description}
                      </p>
                      <div className='flex items-center justify-center gap-2 mb-2'>
                        {renderStars(service.averageRating)}
                        <span className='text-xs text-gray-500'>({service.reviewsCount})</span>
                      </div>
                      {service.timeline && (
                        <div className='flex items-center justify-center gap-1 text-xs text-gray-500'>
                          <Clock className='w-3 h-3' />
                          <span>{service.timeline}</span>
                        </div>
                      )}
                      <div className='flex items-center justify-center gap-1 text-xs text-gray-500 mt-2'>
                        <span>{service.orders.length} طلبات</span>
                      </div>
                    </CardContent>
                    
                    <CardFooter className='justify-center pb-6 pt-0'>
                      <span className="text-primary font-bold text-lg">
                        {service.price} ريال
                      </span>
                    </CardFooter>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        )
      ))}
    </div>
  )
}
