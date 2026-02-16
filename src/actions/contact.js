'use server'
import prisma from '@/lib/prisma'

export async function sendMessage(prevState, formData) {
  const name = formData.get('name')
  const email = formData.get('email')
  const phone = formData.get('phone')
  const subject = formData.get('subject')
  const content = formData.get('content')

  if (!name || !email || !content) {
    return { error: 'يرجى ملء الحقول المطلوبة' }
  }

  try {
    await prisma.message.create({
      data: { name, email, phone, subject, content }
    })
    return { success: 'تم إرسال رسالتك بنجاح، سنتواصل معك قريباً' }
  } catch (error) {
    console.error(error)
    return { error: 'حدث خطأ أثناء إرسال الرسالة' }
  }
}
