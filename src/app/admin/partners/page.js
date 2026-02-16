import prisma from '@/lib/prisma'
import PartnerForm from '@/components/admin/PartnerForm'
import PartnersList from '@/components/admin/PartnersList'

export default async function PartnersPage() {
  const partners = await prisma.partner.findMany({
    orderBy: { createdAt: 'desc' }
  })

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-bold mb-6">إدارة شركاء النجاح</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-1">
          <PartnerForm />
        </div>
        <div className="md:col-span-2">
          <PartnersList partners={partners} />
        </div>
      </div>
    </div>
  )
}
