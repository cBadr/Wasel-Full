import prisma from '@/lib/prisma'
import MessageItem from '@/components/admin/MessageItem'

export default async function MessagesPage() {
  const messages = await prisma.message.findMany({
    orderBy: { createdAt: 'desc' }
  })

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">رسائل التواصل</h1>
      <div className="grid gap-4">
        {messages.length === 0 ? (
          <p className="text-gray-500 text-center py-8 bg-white rounded-lg border">لا توجد رسائل جديدة</p>
        ) : (
          messages.map((msg) => (
            <MessageItem key={msg.id} msg={msg} />
          ))
        )}
      </div>
    </div>
  )
}
