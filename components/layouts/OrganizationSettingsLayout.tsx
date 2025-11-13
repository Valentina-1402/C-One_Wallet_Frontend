import { Badge } from "@/components/ui/badge"
import { Typography } from "@/components/Typography"
import { Icons } from "@/components/icons"

import Tabs from "../partials/Tabs"

interface PropTypes {
  children: React.ReactNode
  access: boolean
}
export default function OrganizationSettingsLayout({
  children,
  access,
}: PropTypes) {
  const tabs = [
    { name: "Users", href: `/dashboard/organization-settings`, current: true },
    {
      name: "Settings",
      href: `/dashboard/organization-settings/settings`,
      current: false,
    },
  ]

  return (
    <>
      <Tabs tabs={tabs} />
      {access === false && (
        <Badge variant="warning" className="mb-3 mt-4 basis-3/5">
          <div className="flex">
            <Icons.info className="mr-3 w-5 text-orange-alternate" />
            <Typography className="text-sm text-primary-foreground">
              Your current role does not have permission to configure this page.
              Please contact your organization Administrator to get access.
            </Typography>
          </div>
        </Badge>
      )}

      <section className="mt-6">{children}</section>
    </>
  )
}
