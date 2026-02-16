import prisma from '@/lib/prisma'
import ContactForm from '@/components/public/ContactForm'
import { Card, CardContent } from '@/components/ui/card'
import { Phone, Mail, MapPin, Clock } from 'lucide-react'

export const metadata = {
  title: 'تواصل معنا - واصل للخدمات الإعلانية المتكاملة',
  description: 'تواصل معنا الآن للحصول على استشارة مجانية لمشروعك.',
}

export default async function ContactPage() {
  const settings = await prisma.setting.findMany()
  const settingsMap = settings.reduce((acc, curr) => {
    acc[curr.key] = curr.value
    return acc
  }, {})

  const phone = settingsMap.phone || '+201016966066'
  const email = settingsMap.email || 'info@wasel.com'
  const address = settingsMap.address || 'القاهرة، مصر'

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center mb-16">
        <h1 className="text-4xl font-bold mb-4">تواصل معنا</h1>
        <p className="text-gray-600">نحن هنا للإجابة على استفساراتك ومساعدتك في بدء مشروعك</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-1 space-y-6">
          <Card>
            <CardContent className="p-6 flex items-start gap-4">
              <div className="bg-primary/10 p-3 rounded-lg">
                <Phone className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="font-bold mb-2">اتصل بنا</h3>
                <p className="text-gray-600 text-sm mb-1">متاحين من 9 صباحاً - 5 مساءً</p>
                <a href={`tel:${phone}`} className="text-primary font-bold dir-ltr block">{phone}</a>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6 flex items-start gap-4">
              <div className="bg-primary/10 p-3 rounded-lg">
                <Mail className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="font-bold mb-2">راسلنا</h3>
                <p className="text-gray-600 text-sm mb-1">سنرد عليك في أقرب وقت</p>
                <a href={`mailto:${email}`} className="text-primary font-bold">{email}</a>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6 flex items-start gap-4">
              <div className="bg-primary/10 p-3 rounded-lg">
                <MapPin className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="font-bold mb-2">زورنا</h3>
                <p className="text-gray-600 text-sm">{address}</p>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-2">
          <Card>
            <CardContent className="p-8">
              <ContactForm />
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
