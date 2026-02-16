'use client'

import { useState } from 'react'
import { Badge } from '@/components/ui/badge'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { updateOrderStatus } from '@/actions/orders'

export default function OrderRow({ order }) {
  const [isUpdating, setIsUpdating] = useState(false)

  const handleStatusChange = async (newStatus) => {
    setIsUpdating(true)
    await updateOrderStatus(order.id, newStatus)
    setIsUpdating(false)
  }

  const getStatusLabel = (status) => {
    switch (status) {
      case 'PENDING': return 'جاري الفحص'
      case 'IN_PROGRESS': return 'قيد التنفيذ'
      case 'COMPLETED': return 'تم إكمال الطلب'
      case 'CANCELLED': return 'تم إلغاء الطلب'
      default: return status
    }
  }

  const getStatusVariant = (status) => {
    switch (status) {
      case 'IN_PROGRESS': return 'default'
      case 'COMPLETED': return 'outline' // We'll add custom green style via className
      case 'CANCELLED': return 'destructive'
      default: return 'secondary' // PENDING
    }
  }

  const getStatusColor = (status) => {
    if (status === 'COMPLETED') return 'text-green-600 border-green-600 bg-green-50'
    return ''
  }

  return (
    <tr className="border-b hover:bg-gray-50 transition-colors">
      <td className="p-4 font-mono text-sm">{order.id.slice(-6)}</td>
      <td className="p-4">
        <div className="font-medium">{order.user?.name || 'مستخدم محذوف'}</div>
        <div className="text-xs text-gray-500">{order.user?.email}</div>
      </td>
      <td className="p-4">{order.service?.title || 'خدمة محذوفة'}</td>
      <td className="p-4">
        <Select 
          value={order.status} 
          onValueChange={handleStatusChange} 
          disabled={isUpdating}
        >
          <SelectTrigger className="w-[180px] h-9">
            <Badge 
              variant={getStatusVariant(order.status)} 
              className={`w-full justify-center ${getStatusColor(order.status)}`}
            >
              {getStatusLabel(order.status)}
            </Badge>
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="PENDING">جاري الفحص</SelectItem>
            <SelectItem value="IN_PROGRESS">قيد التنفيذ</SelectItem>
            <SelectItem value="COMPLETED">تم إكمال الطلب</SelectItem>
            <SelectItem value="CANCELLED">تم إلغاء الطلب</SelectItem>
          </SelectContent>
        </Select>
      </td>
      <td className="p-4 text-sm text-gray-500">
        {new Date(order.createdAt).toLocaleDateString('ar-EG')}
      </td>
    </tr>
  )
}
