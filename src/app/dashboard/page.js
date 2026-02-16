import prisma from '@/lib/prisma'
import { auth } from '@/auth'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { ShoppingBag, Clock, CheckCircle } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'

export default async function DashboardPage() {
  const session = await auth()
  
  if (!session) return null

  const userId = session.user.id

  const stats = await prisma.order.groupBy({
    by: ['status'],
    where: { userId },
    _count: {
      _all: true
    },
  })

  const totalOrders = stats.reduce((acc, curr) => acc + curr._count._all, 0)
  const pendingOrders = stats.find(s => s.status === 'PENDING')?._count._all || 0
  const completedOrders = stats.find(s => s.status === 'COMPLETED')?._count._all || 0

  const recentOrders = await prisma.order.findMany({
    where: { userId },
    include: { service: true },
    orderBy: { createdAt: 'desc' },
    take: 5,
  })

  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">إجمالي الطلبات</CardTitle>
            <ShoppingBag className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalOrders}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">طلبات قيد الانتظار</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{pendingOrders}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">طلبات مكتملة</CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{completedOrders}</div>
          </CardContent>
        </Card>
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold">آخر الطلبات</h2>
          <Link href="/dashboard/orders">
            <Button variant="outline">عرض الكل</Button>
          </Link>
        </div>
        
        {recentOrders.length === 0 ? (
          <Card>
            <CardContent className="flex flex-col items-center justify-center py-8 text-center">
              <ShoppingBag className="h-12 w-12 text-muted-foreground mb-4" />
              <p className="text-lg font-medium text-gray-900">لا توجد طلبات حتى الآن</p>
              <p className="text-sm text-gray-500 mb-4">ابدأ بطلب خدمة جديدة الآن</p>
              <Link href="/dashboard/services">
                <Button>تصفح الخدمات</Button>
              </Link>
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-4">
            {recentOrders.map((order) => (
              <Card key={order.id} className="overflow-hidden">
                <div className="flex items-center p-4 gap-4">
                  <div className="h-16 w-16 relative bg-gray-100 rounded-md overflow-hidden flex-shrink-0">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img 
                      src={order.service.image || '/placeholder.png'} 
                      alt={order.service.title}
                      className="object-cover w-full h-full"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-lg font-semibold truncate">{order.service.title}</h3>
                    <p className="text-sm text-gray-500">
                      تاريخ الطلب: {new Date(order.createdAt).toLocaleDateString('ar-EG')}
                    </p>
                  </div>
                  <div className="flex flex-col items-end gap-2">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      order.status === 'COMPLETED' ? 'bg-green-100 text-green-700' :
                      order.status === 'PENDING' ? 'bg-yellow-100 text-yellow-700' :
                      'bg-gray-100 text-gray-700'
                    }`}>
                      {order.status === 'COMPLETED' ? 'مكتمل' :
                       order.status === 'PENDING' ? 'قيد الانتظار' :
                       order.status === 'PROCESSING' ? 'قيد التنفيذ' : 'ملغي'}
                    </span>
                    <span className="font-bold text-primary">
                      {order.amount ? `${order.amount} ج.م` : `${order.service.price} ج.م`}
                    </span>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
