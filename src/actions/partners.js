'use server'

import prisma from '@/lib/prisma'
import { revalidatePath } from 'next/cache'

export async function createPartner(prevState, formData) {
  const name = formData.get('name')
  const logo = formData.get('logo')

  if (!name || !logo) {
    return { error: 'يرجى إدخال اسم الشركة والشعار' }
  }

  try {
    await prisma.partner.create({
      data: { name, logo }
    })
    revalidatePath('/admin/partners')
    return { success: 'تم إضافة الشريك بنجاح' }
  } catch (error) {
    console.error(error)
    return { error: 'حدث خطأ أثناء الإضافة' }
  }
}

export async function deletePartner(id) {
  try {
    await prisma.partner.delete({ where: { id } })
    revalidatePath('/admin/partners')
    return { success: true }
  } catch (error) {
    return { error: 'حدث خطأ أثناء الحذف' }
  }
}
