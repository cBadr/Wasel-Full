'use client'

import { deletePartner } from '@/actions/partners'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Trash2 } from 'lucide-react'
import Image from 'next/image'

export default function PartnersList({ partners }) {
  const handleDelete = async (id) => {
    if (confirm('هل أنت متأكد من حذف هذا الشريك؟')) {
      await deletePartner(id)
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>قائمة الشركاء</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {partners.map((partner) => (
            <div key={partner.id} className="relative group border rounded-lg p-4 flex flex-col items-center gap-2 bg-white">
              <div className="relative w-full h-24">
                <Image
                  src={partner.logo}
                  alt={partner.name}
                  fill
                  className="object-contain"
                />
              </div>
              <p className="font-medium text-center">{partner.name}</p>
              <Button
                variant="destructive"
                size="icon"
                className="absolute top-2 left-2 opacity-0 group-hover:opacity-100 transition-opacity"
                onClick={() => handleDelete(partner.id)}
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          ))}
          {partners.length === 0 && (
            <div className="col-span-full text-center py-8 text-gray-500">
              لا يوجد شركاء مضافين حالياً
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
