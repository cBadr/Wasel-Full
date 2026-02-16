'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { createOrder } from '@/actions/orders'
import { Loader2 } from 'lucide-react'
import { useRouter } from 'next/navigation'

export default function ServiceOrderModal({ service, session }) {
  const [open, setOpen] = useState(false)
  const [loading, setLoading] = useState(false)
  const [notes, setNotes] = useState('')
  const router = useRouter()

  const handleOrder = async () => {
    if (!session) {
      router.push('/login')
      return
    }

    setLoading(true)
    try {
      const result = await createOrder(service.id, { notes })
      if (result.success) {
        setOpen(false)
        router.push('/dashboard/orders')
      }
    } catch (error) {
      alert(error.message)
      setLoading(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button size="lg" className="w-full h-12 text-lg font-semibold bg-primary hover:bg-primary/90">
          اطلب الخدمة الآن
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>تأكيد طلب الخدمة</DialogTitle>
          <DialogDescription>
            أنت على وشك طلب خدمة "{service.title}" بسعر {service.price} ج.م.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="space-y-2">
            <Label htmlFor="notes">ملاحظات إضافية (اختياري)</Label>
            <Textarea
              id="notes"
              placeholder="اكتب أي تفاصيل إضافية أو متطلبات خاصة هنا..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="h-32"
            />
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => setOpen(false)} disabled={loading}>
            إلغاء
          </Button>
          <Button onClick={handleOrder} disabled={loading}>
            {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
            {loading ? 'جاري الطلب...' : 'تأكيد الطلب'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
