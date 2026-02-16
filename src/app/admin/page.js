import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Users, ShoppingBag, FileText, DollarSign } from 'lucide-react'

export default function AdminDashboard () {
  const stats = [
    { title: 'إجمالي الطلبات', value: '12', icon: ShoppingBag, color: 'text-blue-500' },
    { title: 'الخدمات النشطة', value: '8', icon: FileText, color: 'text-green-500' },
    { title: 'المستخدمين', value: '24', icon: Users, color: 'text-orange-500' },
    { title: 'الإيرادات', value: '$1,200', icon: DollarSign, color: 'text-purple-500' }
  ]

  return (
    <div className='space-y-6'>
      <h1 className='text-3xl font-bold'>لوحة القيادة</h1>
      <div className='grid gap-4 md:grid-cols-2 lg:grid-cols-4'>
        {stats.map((stat, i) => {
          const Icon = stat.icon
          return (
            <Card key={i}>
              <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
                <CardTitle className='text-sm font-medium'>{stat.title}</CardTitle>
                <Icon className={`h-4 w-4 ${stat.color}`} />
              </CardHeader>
              <CardContent>
                <div className='text-2xl font-bold'>{stat.value}</div>
              </CardContent>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
