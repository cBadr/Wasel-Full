import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from '@/components/ui/table'
import prisma from '@/lib/prisma'
import { Eye, Pencil } from 'lucide-react'

export default async function ServicesPage () {
  const services = await prisma.service.findMany({
    orderBy: { createdAt: 'desc' }
  })

  return (
    <div className='space-y-6'>
      <div className='flex justify-between items-center'>
        <h1 className='text-3xl font-bold'>الخدمات</h1>
        <Link href='/admin/services/new'>
          <Button>إضافة خدمة</Button>
        </Link>
      </div>
      <div className='rounded-md border bg-white'>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className='text-right'>الاسم</TableHead>
              <TableHead className='text-right'>السعر</TableHead>
              <TableHead className='text-right'>التاريخ</TableHead>
              <TableHead className='text-right'>الإجراءات</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {services.length === 0 ? (
              <TableRow>
                <TableCell colSpan={4} className='text-center py-8 text-muted-foreground'>
                  لا توجد خدمات حالياً
                </TableCell>
              </TableRow>
            ) : (
              services.map((service) => (
                <TableRow key={service.id}>
                  <TableCell>{service.title}</TableCell>
                  <TableCell>
                    <div className="flex flex-col">
                      <span>{service.price} ج.م</span>
                      {service.priceBeforeDiscount && (
                        <span className="text-xs text-muted-foreground line-through">
                          {service.priceBeforeDiscount} ج.م
                        </span>
                      )}
                    </div>
                  </TableCell>
                  <TableCell>{new Date(service.createdAt).toLocaleDateString('ar-EG')}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-4">
                      <Link href={`/services/${service.slug}`} target="_blank" className='text-muted-foreground hover:text-primary transition-colors' title="مشاهدة">
                        <Eye className="w-4 h-4" />
                      </Link>
                      <Link href={`/admin/services/${service.id}/edit`} className='text-primary hover:text-primary/80 transition-colors' title="تعديل">
                        <Pencil className="w-4 h-4" />
                      </Link>
                    </div>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
