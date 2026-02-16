import prisma from '@/lib/prisma'
import { Card, CardContent } from '@/components/ui/card'
import { CheckCircle2 } from 'lucide-react'

export async function generateMetadata() {
  const siteName = await prisma.setting.findUnique({ where: { key: 'site_name' } })
  return {
    title: `من نحن - ${siteName?.value || 'واصل للخدمات الإعلانية المتكاملة'}`,
    description: 'تعرف على شركة واصل ورؤيتنا في تقديم أفضل الحلول الرقمية.',
  }
}

export default async function AboutPage() {
  const settings = await prisma.setting.findMany()
  const settingsMap = settings.reduce((acc, curr) => {
    acc[curr.key] = curr.value
    return acc
  }, {})

  const aboutText = settingsMap.about_us || `نحن في "واصل" نؤمن بأن النجاح الرقمي يبدأ برؤية واضحة وتنفيذ متقن. 
  تأسست شركتنا لتكون شريكك الاستراتيجي في رحلة التحول الرقمي، حيث نجمع بين الإبداع والتقنية 
  لتقديم حلول متكاملة ترفع من قيمة علامتك التجارية.`

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <h1 className="text-4xl font-bold mb-6 text-primary">من نحن</h1>
        <p className="text-lg text-gray-600 leading-relaxed whitespace-pre-wrap">
          {aboutText}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-20">
        <div>
          <h2 className="text-3xl font-bold mb-6">رؤيتنا</h2>
          <p className="text-gray-600 mb-6 leading-relaxed">
            نسعى لأن نكون الخيار الأول للشركات والمؤسسات التي تبحث عن التميز في العالم الرقمي، 
            من خلال تقديم خدمات عالية الجودة تسبق توقعات عملائنا وتساهم في نمو أعمالهم.
          </p>
          <ul className="space-y-4">
            {[
              'الابتكار المستمر في الحلول المقدمة',
              'الالتزام بأعلى معايير الجودة',
              'بناء علاقات طويلة الأمد مع عملائنا',
              'دعم فني وتقني متواصل'
            ].map((item, index) => (
              <li key={index} className="flex items-center gap-3">
                <CheckCircle2 className="h-5 w-5 text-primary" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="bg-gray-100 rounded-2xl p-8 h-80 flex items-center justify-center">
          <span className="text-gray-400">صورة تعبيرية عن الشركة</span>
          {/* <Image src="/about-image.jpg" alt="About Wasel" width={500} height={400} className="rounded-2xl shadow-lg" /> */}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {[
          { title: 'فريق محترف', desc: 'يضم فريقنا نخبة من المطورين والمصممين والمسوقين ذوي الخبرة.' },
          { title: 'حلول مخصصة', desc: 'نقدم حلولاً مفصلة تناسب احتياجاتك وميزانيتك بدقة.' },
          { title: 'دعم 24/7', desc: 'نحن بجانبك دائماً لضمان سير عملك بدون توقف.' }
        ].map((feature, i) => (
          <Card key={i} className="text-center hover:shadow-lg transition-shadow">
            <CardContent className="pt-6">
              <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
              <p className="text-gray-500">{feature.desc}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
