'use server'

import prisma from '@/lib/prisma'
import { auth } from '@/auth'
import { revalidatePath } from 'next/cache'

export async function updateUserRole(userId, newRole) {
  const session = await auth()
  
  if (!session || session.user.role !== 'ADMIN') {
    throw new Error('غير مصرح لك بالقيام بهذا الإجراء')
  }

  if (userId === session.user.id) {
    throw new Error('لا يمكنك تغيير صلاحياتك الخاصة')
  }

  await prisma.user.update({
    where: { id: userId },
    data: { role: newRole }
  })

  revalidatePath('/admin/users')
}

export async function deleteUser(userId) {
  const session = await auth()
  
  if (!session || session.user.role !== 'ADMIN') {
    throw new Error('غير مصرح لك بالقيام بهذا الإجراء')
  }

  if (userId === session.user.id) {
    throw new Error('لا يمكنك حذف حسابك الخاص')
  }

  await prisma.user.delete({
    where: { id: userId }
  })

  revalidatePath('/admin/users')
}
