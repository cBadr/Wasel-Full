'use server'

import prisma from '@/lib/prisma'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import slugify from 'slugify'

export async function createPage(prevState, formData) {
  const title = formData.get('title')
  const content = formData.get('content')
  const seoTitle = formData.get('seoTitle')
  const seoDescription = formData.get('seoDescription')
  const published = formData.get('published') === 'on'
  
  let slug = formData.get('slug')
  if (!slug) {
    slug = slugify(title, { lower: true, strict: true })
  }

  try {
    await prisma.page.create({
      data: {
        title,
        slug,
        content,
        seoTitle,
        seoDescription,
        published
      }
    })
  } catch (error) {
    if (error.code === 'P2002') {
      return { error: 'هذا الرابط مستخدم بالفعل' }
    }
    console.error('Failed to create page:', error)
    return { error: 'حدث خطأ أثناء إنشاء الصفحة' }
  }

  revalidatePath('/admin/pages')
  redirect('/admin/pages')
}

export async function updatePage(id, prevState, formData) {
  const title = formData.get('title')
  const content = formData.get('content')
  const seoTitle = formData.get('seoTitle')
  const seoDescription = formData.get('seoDescription')
  const published = formData.get('published') === 'on'
  const slug = formData.get('slug')

  try {
    await prisma.page.update({
      where: { id },
      data: {
        title,
        slug,
        content,
        seoTitle,
        seoDescription,
        published
      }
    })
  } catch (error) {
    if (error.code === 'P2002') {
      return { error: 'هذا الرابط مستخدم بالفعل' }
    }
    console.error('Failed to update page:', error)
    return { error: 'حدث خطأ أثناء تحديث الصفحة' }
  }

  revalidatePath('/admin/pages')
  redirect('/admin/pages')
}

export async function deletePage(id) {
  try {
    await prisma.page.delete({ where: { id } })
    revalidatePath('/admin/pages')
    return { success: true }
  } catch (error) {
    console.error('Failed to delete page:', error)
    return { error: 'حدث خطأ أثناء حذف الصفحة' }
  }
}
