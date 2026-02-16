'use server'

import prisma from '@/lib/prisma'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'

export async function createService (prevState, formData) {
  const title = formData.get('title')
  const slug = formData.get('slug')
  const description = formData.get('description')
  const price = parseFloat(formData.get('price'))
  const priceBeforeDiscount = formData.get('priceBeforeDiscount') ? parseFloat(formData.get('priceBeforeDiscount')) : null
  const categoryId = formData.get('categoryId')
  const details = formData.get('details')
  const executionSteps = formData.get('executionSteps')
  const timeline = formData.get('timeline')
  const image = formData.get('image')
  const keywords = formData.get('keywords')
  const seoTitle = formData.get('seoTitle')
  const seoDescription = formData.get('seoDescription')
  const isFeatured = formData.get('isFeatured') === 'true'

  if (!title || !slug || !categoryId || isNaN(price)) {
    return { error: 'يرجى ملء جميع الحقول المطلوبة' }
  }

  try {
    await prisma.service.create({
      data: {
        title,
        slug,
        description,
        price,
        priceBeforeDiscount,
        categoryId,
        details,
        executionSteps,
        timeline,
        image,
        keywords,
        seoTitle,
        seoDescription,
        isFeatured
      }
    })
  } catch (error) {
    console.error('Failed to create service:', error)
    if (error.code === 'P2002') {
      return { error: 'هذا الرابط مستخدم بالفعل' }
    }
    return { error: 'حدث خطأ أثناء إضافة الخدمة' }
  }

  revalidatePath('/admin/services')
  redirect('/admin/services')
}

export async function updateService (id, prevState, formData) {
  const title = formData.get('title')
  const slug = formData.get('slug')
  const description = formData.get('description')
  const price = parseFloat(formData.get('price'))
  const priceBeforeDiscount = formData.get('priceBeforeDiscount') ? parseFloat(formData.get('priceBeforeDiscount')) : null
  const categoryId = formData.get('categoryId')
  const details = formData.get('details')
  const executionSteps = formData.get('executionSteps')
  const timeline = formData.get('timeline')
  const image = formData.get('image')
  const keywords = formData.get('keywords')
  const seoTitle = formData.get('seoTitle')
  const seoDescription = formData.get('seoDescription')
  const isFeatured = formData.get('isFeatured') === 'true'

  if (!title || !slug || !categoryId || isNaN(price)) {
    return { error: 'يرجى ملء جميع الحقول المطلوبة' }
  }

  try {
    await prisma.service.update({
      where: { id },
      data: {
        title,
        slug,
        description,
        price,
        priceBeforeDiscount,
        categoryId,
        details,
        executionSteps,
        timeline,
        image,
        keywords,
        seoTitle,
        seoDescription,
        isFeatured
      }
    })
  } catch (error) {
    console.error('Failed to update service:', error)
    if (error.code === 'P2002') {
      return { error: 'هذا الرابط مستخدم بالفعل' }
    }
    return { error: 'حدث خطأ أثناء تعديل الخدمة' }
  }

  revalidatePath('/admin/services')
  redirect('/admin/services')
}

export async function deleteService(id) {
  try {
    await prisma.service.delete({ where: { id } })
    revalidatePath('/admin/services')
    return { success: true }
  } catch (error) {
    return { error: 'حدث خطأ أثناء الحذف' }
  }
}
