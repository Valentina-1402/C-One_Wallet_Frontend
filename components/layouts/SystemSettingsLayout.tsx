import React, { useMemo } from "react"
import { useGetCurrentUser } from "@/api/user/get-current-user"

import Spinner from "../Spinner"
import AdminDashboardLayout from "../admin/layouts/AdminDashboardLayout"
import Tabs from "../partials/Tabs"
import { AdminPageHeader } from "../utility/PageHeaderContent"

export default function SystemSettingsLayout({
  children,
  length,
}: {
  children: React.ReactNode
  length?: number
}) {
  const tabs = useMemo(
    () => [
      {
        name: "Organization",
        href: "/admin/system-settings/organization",
        current: true,
      },
      {
        name: `Security`,
        href: "/admin/system-settings/security",
        current: true,
      },
      {
        name: `Plans and Billing`,
        href: "/admin/system-settings/plans-and-billing",
        current: true,
      },
      {
        name: `Configuration`,
        href: "/admin/system-settings/configuration",
        current: true,
      },
      {
        name: `Revenue Report`,
        href: "/admin/system-settings/revenue-report",
        current: true,
      },
    ],
    [length]
  )
  const { isLoading } = useGetCurrentUser()
  return (
    <AdminDashboardLayout>
      {isLoading ? <Spinner /> : null}
      <section className="mb-10">
        <AdminPageHeader
          title="Settings"
          description="All system settings and configurations"
        />
      </section>
      <Tabs tabs={tabs} />
      <section className="mt-10">{children}</section>
    </AdminDashboardLayout>
  )
}
