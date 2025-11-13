import React, { useMemo } from "react"

import AdminDashboardLayout from "../admin/layouts/AdminDashboardLayout"
import Tabs from "../partials/Tabs"
import { AdminPageHeader } from "../utility/PageHeaderContent"

export default function PosTerminalsLayout({
  children,
  length,
}: {
  children: React.ReactNode
  length?: number
}) {
  const tabs = useMemo(
    () => [
      {
        name: "All POS Terminals",
        href: "/admin/pos-terminals",
        current: true,
      },
      {
        name: `Terminal Requests (10)`,
        href: "/admin/pos-terminals/terminal-requests",
        current: true,
      },
    ],
    [length]
  )
  return (
    <AdminDashboardLayout>
      <section className="mb-10">
        <AdminPageHeader
          title="POS Terminals"
          description="All POS terminals and requests initiated across all organizations on CafeOne"
        />
      </section>
      <Tabs tabs={tabs} />
      <section className="mt-10">{children}</section>
    </AdminDashboardLayout>
  )
}
