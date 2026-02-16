'use server'

import prisma from '@/lib/prisma'
import { revalidatePath } from 'next/cache'

export async function createTestimonial(prevState, formData) {
  const name = formData.get('name')
  const role = formData.get('role')
  const content = formData.get('content')
  const avatar = formData.get('avatar')
  const rating = parseInt(formData.get('rating') || '5')

  if (!name || !content) {
    return { error: 'الاسم والمحتوى حقول مطلوبة' }
  }

  try {
    await prisma.testimonial.create({
      data: { name, role, content, avatar, rating }
    })
    revalidatePath('/admin/testimonials')
    return { success: 'تم إضافة الرأي بنجاح' }
  } catch (error) {
    console.error(error)
    return { error: 'حدث خطأ أثناء الإضافة' }
  }
}

export async function deleteTestimonial(id) {
  try {
    await prisma.testimonial.delete({ where: { id } })
    revalidatePath('/admin/testimonials')
    return { success: true }
  } catch (error) {
    return { error: 'حدث خطأ أثناء الحذف' }
  }
}
