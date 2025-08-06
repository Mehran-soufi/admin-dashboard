import Head from '@/components/Head'
import { MemberTable } from '@/components/MemberTable'
import React from 'react'

export default function OrdersPage() {
  return (
    <div className="flex items-center gap-2 flex-col">
      <Head title="Orders" btn={true} />
      <div className="w-full">
        <MemberTable />
      </div>
    </div>
  )
}
