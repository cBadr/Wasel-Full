'use client'

import { deleteTestimonial } from '@/actions/testimonials'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Trash2, Star, User } from 'lucide-react'
import Image from 'next/image'

export default function TestimonialsList({ testimonials }) {
  const handleDelete = async (id) => {
    if (confirm('هل أنت متأكد من حذف هذا الرأي؟')) {
      await deleteTestimonial(id)
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>قائمة الآراء</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {testimonials.length === 0 ? (
            <p className="text-gray-500 text-center py-4">لا توجد آراء مضافة</p>
          ) : (
            testimonials.map((testimonial) => (
              <div key={testimonial.id} className="border rounded-lg p-4 flex gap-4 items-start bg-white">
                <div className="flex-shrink-0">
                  {testimonial.avatar ? (
                    <div className="relative w-12 h-12 rounded-full overflow-hidden">
                      <Image
                        src={testimonial.avatar}
                        alt={testimonial.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                  ) : (
                    <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center">
                      <User className="w-6 h-6 text-gray-400" />
                    </div>
                  )}
                </div>
                
                <div className="flex-1">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-semibold">{testimonial.name}</h3>
                      {testimonial.role && <p className="text-sm text-gray-500">{testimonial.role}</p>}
                    </div>
                    <Button variant="ghost" size="icon" onClick={() => handleDelete(testimonial.id)} className="text-red-500 hover:bg-red-50">
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                  
                  <div className="flex gap-1 my-2">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${i < testimonial.rating ? 'text-yellow-500 fill-current' : 'text-gray-300'}`}
                      />
                    ))}
                  </div>
                  
                  <p className="text-gray-700 text-sm leading-relaxed">{testimonial.content}</p>
                </div>
              </div>
            ))
          )}
        </div>
      </CardContent>
    </Card>
  )
}
