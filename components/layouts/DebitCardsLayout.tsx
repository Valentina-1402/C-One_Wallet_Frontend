import React from "react"

import AdminDashboardLayout from "../admin/layouts/AdminDashboardLayout"
import Tabs from "../partials/Tabs"
import { AdminPageHeader } from "../utility/PageHeaderContent"

export default function DebitCardsLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const tabs = [
    { name: "All Debit Cards", href: "/admin/debit-cards", current: true },
    {
      name: "Debit Card Requests",
      href: "/admin/debit-cards/requests",
      current: true,
    },
  ]
  return (
    <AdminDashboardLayout>
      <section className="mb-10">
        <AdminPageHeader
          title="Debit Cards"
          description="All Debit cards requests initiated across all organizations on CafeOne"
        />
      </section>
      <Tabs tabs={tabs} />
      <section className="mt-10">{children}</section>
    </AdminDashboardLayout>
  )
}
