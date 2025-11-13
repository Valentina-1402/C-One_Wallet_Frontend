import { useOrganizationMemberQuery } from "@/api/organization-member/get-organization-member"

import { checkUserAccess } from "@/lib/utils"
import useCheckOrgVerification from "@/hooks/useCheckOrgVerification"
import { Typography } from "@/components/Typography"
import DashboardLayout from "@/components/layouts/DashboardLayout"
import OrganizationSettingsLayout from "@/components/layouts/OrganizationSettingsLayout"
import Settings from "@/components/organization-settings/Settings"
import { PageHeader } from "@/components/utility/PageHeaderContent"

export default function OrganizationSettings() {
  const { data: currentMember } = useOrganizationMemberQuery()
  const checkAccess = checkUserAccess(currentMember)

  useCheckOrgVerification()
  return (
    <DashboardLayout header={<PageHeader title="Organization Settings" />}>
      <section className="mb-10">
        <Typography variant="h2" className="mb-3 text-primary-foreground">
          Organization
        </Typography>
      </section>
      <section className="mb-10">
        <OrganizationSettingsLayout access={checkAccess}>
          <Settings access={checkAccess} />
        </OrganizationSettingsLayout>
      </section>
    </DashboardLayout>
  )
}
