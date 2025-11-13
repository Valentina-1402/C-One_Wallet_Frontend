import React, { useMemo } from "react"

import AdminDashboardLayout from "../admin/layouts/AdminDashboardLayout"
import Tabs from "../partials/Tabs"
import { AdminPageHeader } from "../utility/PageHeaderContent"

export default function BillPaymentsLayout({
  children,
  length,
}: {
  children: React.ReactNode
  length?: number
}) {
  const tabs = useMemo(
    () => [
      {
        name: "All Bill Payment",
        href: "/admin/bill-payments",
        current: true,
      },
      {
        name: `Bill Payment Requests (10)`,
        href: "/admin/bill-payments/bill-payment-requests",
        current: true,
      },
    ],
    [length]
  )
  return (
    <AdminDashboardLayout>
      <section className="mb-10">
        <AdminPageHeader
          title="Bill Payment"
          description="All customer bank transfers initiated across all organizations on CafeOne"
        />
      </section>
      <Tabs tabs={tabs} />
      <section className="mt-10">{children}</section>
    </AdminDashboardLayout>
  )
}
