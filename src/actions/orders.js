'use server'

import prisma from '@/lib/prisma'
import { auth } from '@/auth'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'

export async function createOrder(serviceId, details) {
  const session = await auth()
  
  if (!session) {
    throw new Error('يجب تسجيل الدخول أولاً')
  }

  const userId = session.user.id

  const service = await prisma.service.findUnique({
    where: { id: serviceId },
  })

  if (!service) {
    throw new Error('الخدمة غير موجودة')
  }

  const { notes, ...otherDetails } = details || {}

  const order = await prisma.order.create({
    data: {
      userId,
      serviceId,
      amount: service.price,
      status: 'PENDING',
      paymentStatus: 'UNPAID',
      notes: notes,
      details: Object.keys(otherDetails).length > 0 ? JSON.stringify(otherDetails) : null,
    },
  })

  revalidatePath('/dashboard')
  revalidatePath('/dashboard/orders')
  revalidatePath('/admin/orders')
  
  return { success: true, orderId: order.id }
}

export async function updateOrderStatus(orderId, status) {
  const session = await auth()

  if (!session || session.user.role !== 'ADMIN') {
    throw new Error('غير مصرح لك بالقيام بهذا الإجراء')
  }

  await prisma.order.update({
    where: { id: orderId },
    data: { status }
  })

  revalidatePath('/admin/orders')
  revalidatePath('/dashboard/orders')
}
