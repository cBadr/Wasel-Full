const { PrismaClient } = require('@prisma/client')
require('dotenv').config()

const prisma = new PrismaClient()

async function main() {
  // Create Categories
  const categories = [
    { name: 'تطوير المواقع', slug: 'web-development' },
    { name: 'تطبيقات الجوال', slug: 'mobile-apps' },
    { name: 'التسويق الرقمي', slug: 'digital-marketing' },
    { name: 'تصميم الهوية', slug: 'branding' },
  ]

  for (const cat of categories) {
    await prisma.category.upsert({
      where: { slug: cat.slug },
      update: {},
      create: cat,
    })
  }

  const webCat = await prisma.category.findUnique({ where: { slug: 'web-development' } })

  // Create Services
  const services = [
    {
      title: 'موقع تعريفي للشركات',
      slug: 'business-website',
      description: 'موقع عصري يعرض خدمات شركتك بشكل احترافي.',
      price: 1500,
      categoryId: webCat.id,
      details: 'تصميم متجاوب، لوحة تحكم، لغتين، استضافة مجانية لمدة سنة.',
      timeline: '5-7 أيام عمل',
      averageRating: 4.5,
      reviewsCount: 10
    },
    {
      title: 'متجر إلكتروني متكامل',
      slug: 'e-commerce',
      description: 'بيع منتجاتك أونلاين بكل سهولة.',
      price: 3000,
      categoryId: webCat.id,
      details: 'عربة تسوق، بوابات دفع، إدارة مخزون، كوبونات خصم.',
      timeline: '10-14 يوم عمل',
      averageRating: 4.8,
      reviewsCount: 25
    }
  ]

  for (const service of services) {
    await prisma.service.upsert({
      where: { slug: service.slug },
      update: {},
      create: service,
    })
  }

  // Create Settings
  const settings = [
    { key: 'site_name', value: 'واصل للخدمات الإعلانية المتكاملة', group: 'general', type: 'text', label: 'اسم الموقع' },
    { key: 'site_description', value: 'شركة رائدة في مجال الحلول الرقمية والتسويق الإلكتروني', group: 'general', type: 'longtext', label: 'وصف الموقع' },
    { key: 'logo_url', value: '', group: 'general', type: 'image', label: 'شعار الموقع' },
    { key: 'logo_type', value: 'text', group: 'general', type: 'text', label: 'نوع الشعار (text/image)' },
    { key: 'phone', value: '+201016966066', group: 'contact', type: 'text', label: 'رقم الهاتف' },
    { key: 'whatsapp', value: '+201016866066', group: 'contact', type: 'text', label: 'رقم الواتساب' },
    { key: 'email', value: 'info@wasel.com', group: 'contact', type: 'text', label: 'البريد الإلكتروني' },
    { key: 'address', value: 'القاهرة، مصر', group: 'contact', type: 'text', label: 'العنوان' },
    { key: 'facebook', value: 'https://facebook.com/wasel', group: 'social', type: 'text', label: 'فيسبوك' },
    { key: 'twitter', value: 'https://twitter.com/wasel', group: 'social', type: 'text', label: 'تويتر' },
    { key: 'instagram', value: 'https://instagram.com/wasel', group: 'social', type: 'text', label: 'انستجرام' },
    { key: 'linkedin', value: 'https://linkedin.com/company/wasel', group: 'social', type: 'text', label: 'لينكد إن' },
  ]

  for (const setting of settings) {
    await prisma.setting.upsert({
      where: { key: setting.key },
      update: {
        value: setting.value,
        group: setting.group,
        type: setting.type,
        label: setting.label
      },
      create: setting,
    })
  }

  // Create Admin User
  const bcrypt = require('bcryptjs')
  const hashedPassword = await bcrypt.hash('admin123', 10)
  await prisma.user.upsert({
    where: { email: 'admin@wasel.com' },
    update: {},
    create: {
      name: 'Admin',
      email: 'admin@wasel.com',
      password: hashedPassword,
      role: 'ADMIN'
    }
  })
  
  console.log('Seed data created.')
}

main()
  .then(async () => {
    await prisma.$disconnect()
  })
  .catch(async (e) => {
    console.error(e)
    await prisma.$disconnect()
    process.exit(1)
  })
