'use server'
import prisma from '@/lib/prisma'
import { revalidatePath } from 'next/cache'

export async function createCategory(prevState, formData) {
  const name = formData.get('name')
  const slug = formData.get('slug')
  
  if (!name || !slug) return { error: 'يرجى ملء جميع الحقول' }
  
  try {
    await prisma.category.create({
      data: { name, slug }
    })
    revalidatePath('/admin/categories')
    return { success: 'تم إضافة القسم بنجاح' }
  } catch (error) {
    console.error(error)
    return { error: 'حدث خطأ أثناء إضافة القسم (قد يكون الرابط مستخدم سابقاً)' }
  }
}

export async function updateCategory(id, formData) {
  const name = formData.get('name')
  const slug = formData.get('slug')
  
  if (!name || !slug) return { error: 'يرجى ملء جميع الحقول' }
  
  try {
    await prisma.category.update({
      where: { id },
      data: { name, slug }
    })
    revalidatePath('/admin/categories')
    return { success: 'تم تحديث القسم بنجاح' }
  } catch (error) {
    console.error(error)
    return { error: 'حدث خطأ أثناء تحديث القسم' }
  }
}

export async function deleteCategory(id) {
  try {
    await prisma.category.delete({ where: { id } })
    revalidatePath('/admin/categories')
    return { success: true }
  } catch (error) {
    return { error: 'لا يمكن حذف هذا القسم لأنه مرتبط بخدمات' }
  }
}
