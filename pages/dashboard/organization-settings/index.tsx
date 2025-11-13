import { useEffect, useState } from "react"
import { useOrganizationMemberQuery } from "@/api/organization-member/get-organization-member"
import { useOrganizationMembersQuery } from "@/api/organization-member/get-organization-members"

import { OrganizationMember } from "@/types/types"
import { checkUserAccess } from "@/lib/utils"
import useCheckOrgVerification from "@/hooks/useCheckOrgVerification"
import Spinner from "@/components/Spinner"
import { Typography } from "@/components/Typography"
import DashboardLayout from "@/components/layouts/DashboardLayout"
import OrganizationSettingsLayout from "@/components/layouts/OrganizationSettingsLayout"
import Users from "@/components/organization-settings/Users"
import { PageHeader } from "@/components/utility/PageHeaderContent"

export default function OrganizationSettings() {
  const { data: currentMember } = useOrganizationMemberQuery()
  const { data: members, isLoading } = useOrganizationMembersQuery()
  const checkAccess = checkUserAccess(currentMember)
  const [sortedMembers, setSortedMembers] = useState<OrganizationMember[]>([])

  useCheckOrgVerification()
  useEffect(() => {
    if (members?.length && currentMember) {
      const newArray = members.sort((x) =>
        x.userId === currentMember?.userId ? -1 : 0
      )
      setSortedMembers(newArray)
    }
  }, [isLoading, currentMember, JSON.stringify(members)])

  return (
    <DashboardLayout header={<PageHeader title="Organization Settings" />}>
      <section className="mb-10">
        <Typography variant="h2" className="mb-3 text-primary-foreground">
          Organization
        </Typography>
      </section>
      <section className="mb-12">
        <OrganizationSettingsLayout access={checkAccess}>
          <Users
            data={sortedMembers ?? members}
            access={checkAccess}
            isLoading={isLoading}
          />
        </OrganizationSettingsLayout>
      </section>

      {isLoading && <Spinner />}
    </DashboardLayout>
  )
}
