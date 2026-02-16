'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { createOrder } from '@/actions/orders'
import { Loader2 } from 'lucide-react'

export default function ServiceOrderButton({ serviceId, price }) {
  const [loading, setLoading] = useState(false)

  const handleOrder = async () => {
    if (!confirm(`هل أنت متأكد من طلب هذه الخدمة بسعر ${price} ج.م؟`)) return

    setLoading(true)
    try {
      await createOrder(serviceId)
      // Redirect happens in server action
    } catch (error) {
      alert(error.message)
      setLoading(false)
    }
  }

  return (
    <Button onClick={handleOrder} disabled={loading} className="w-full">
      {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
      {loading ? 'جاري الطلب...' : 'طلب الخدمة'}
    </Button>
  )
}
