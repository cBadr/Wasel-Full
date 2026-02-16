'use client'

import Link from 'next/link'
import Image from 'next/image'
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Layers, Star, Clock } from 'lucide-react'
import { motion } from 'framer-motion'

export default function ServicesPreview ({ services = [] }) {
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

  return (
    <section className='py-20 bg-background'>
      <div className='container mx-auto px-4'>
        <div className='text-center mb-16'>
          <h2 className='text-3xl md:text-4xl font-bold mb-4'>خدماتنا المميزة</h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full mb-6" />
          <p className='text-muted-foreground max-w-2xl mx-auto text-lg'>
            نقدم مجموعة متكاملة من الخدمات الرقمية لتلبية احتياجات نمو أعمالك بأعلى معايير الجودة.
          </p>
        </div>
        
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8'>
          {services.length > 0 ? (
            services.map((service, index) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
              >
                <Card className='h-full flex flex-col overflow-hidden hover:shadow-xl transition-all duration-300 border-primary/10 group bg-card'>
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
                  </CardContent>
                  
                  <CardFooter className='justify-center pb-6 pt-0'>
                    <span className="text-primary font-bold text-lg">
                      {service.price} ج.م
                    </span>
                  </CardFooter>
                </Card>
              </motion.div>
            ))
          ) : (
            <p className="col-span-4 text-center text-gray-500 py-12">جاري إضافة الخدمات...</p>
          )}
        </div>
        
        <div className='mt-16 text-center'>
          <Link href='/services'>
            <Button size='lg' variant='outline' className="px-8 py-6 text-lg border-2 hover:bg-primary hover:text-primary-foreground transition-all">
              عرض كل الخدمات
            </Button>
          </Link>
        </div>
      </div>
    </section>
  )
}
