import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import Link from 'next/link'

export const metadata = {
  title: 'أعمالنا - واصل للخدمات الإعلانية المتكاملة',
  description: 'نماذج من أعمالنا ومشاريعنا السابقة.',
}

export default function PortfolioPage() {
  const projects = [
    { title: 'متجر الأزياء العصرية', category: 'متاجر إلكترونية', image: null },
    { title: 'تطبيق توصيل طلبات', category: 'تطبيقات جوال', image: null },
    { title: 'موقع شركة عقارات', category: 'مواقع تعريفية', image: null },
    { title: 'هوية بصرية لمطعم', category: 'تصميم جرافيك', image: null },
    { title: 'حملة تسويقية لمنتج جديد', category: 'تسويق رقمي', image: null },
    { title: 'نظام إدارة عيادات', category: 'أنظمة ويب', image: null },
  ]

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-4">أعمالنا</h1>
        <p className="text-gray-600">نفخر بما قدمناه لعملائنا من نجاحات</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project, i) => (
          <Card key={i} className="overflow-hidden hover:shadow-xl transition-shadow group">
            <div className="h-48 bg-gray-200 flex items-center justify-center group-hover:bg-gray-300 transition-colors">
              <span className="text-gray-500">صورة المشروع</span>
            </div>
            <CardHeader>
              <div className="text-sm text-primary mb-2">{project.category}</div>
              <CardTitle>{project.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <Button variant="outline" className="w-full">عرض التفاصيل</Button>
            </CardContent>
          </Card>
        ))}
      </div>
      
      <div className="mt-16 text-center bg-primary/5 rounded-2xl p-12">
        <h2 className="text-2xl font-bold mb-4">لديك مشروع في بالك؟</h2>
        <p className="text-gray-600 mb-8">دعنا نساعدك في تحويل فكرتك إلى واقع ملموس</p>
        <Button size="lg" asChild>
          <Link href="/contact">تواصل معنا الآن</Link>
        </Button>
      </div>
    </div>
  )
}
