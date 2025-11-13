import React from "react"
import { useGetCurrentUser } from "@/api/user/get-current-user"

import { Typography } from "@/components/Typography"

import Spinner from "../Spinner"
import Tabs from "../partials/Tabs"
import { PageHeader } from "../utility/PageHeaderContent"
import DashboardLayout from "./DashboardLayout"

interface ProfileSettingsLayoutPropTypes {
  children: React.ReactNode
}
export default function ProfileSettingsLayout({
  children,
}: ProfileSettingsLayoutPropTypes) {
  const tabs = [
    { name: "Users", href: "/dashboard/profile-settings", current: true },
    {
      name: "Security",
      href: "/dashboard/profile-settings/security",
      current: true,
    },
  ]
  const { isLoading } = useGetCurrentUser()
  return (
    <DashboardLayout header={<PageHeader title="Profile Settings" />}>
      {isLoading ? <Spinner /> : null}
      <section className="mb-12">
        <Typography variant="h2" className="text-primary-foreground">
          Settings
        </Typography>
      </section>
      <Tabs tabs={tabs} />
      <section className="mt-10">{children}</section>
    </DashboardLayout>
  )
}
