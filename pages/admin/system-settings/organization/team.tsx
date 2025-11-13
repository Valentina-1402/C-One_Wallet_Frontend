import { useGetTeamMembers } from "@/api/admin/system-settings/get-team-members"
import { admin_organization_member_columns } from "@/table-schemas/admin-organization-members-schema"

import { AdminGetOrganizationMembers } from "@/types/types"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import BasicDataTable from "@/components/ui/data-table/basic-data-table"
import { Separator } from "@/components/ui/separator"
import Spinner from "@/components/Spinner"
import { Typography } from "@/components/Typography"
import AdminDashboardLayout from "@/components/admin/layouts/AdminDashboardLayout"
import { Icons } from "@/components/icons"
import {
  DetailsHeader,
  DetailsLeft,
  DetailsLeftIcon,
  DetailsLeftTexts,
} from "@/components/layouts/DetailsHeader"
import { PageHeaderWithLink } from "@/components/utility/PageHeaderContent"

export default function Team() {
  const { data: teamMembers, isLoading } = useGetTeamMembers()
  return (
    <AdminDashboardLayout>
      <section className="my-11">
        <PageHeaderWithLink
          href="/admin/system-settings/organization"
          title="Back to system settings"
        />
      </section>
      <DetailsHeader className="mt-12">
        <DetailsLeft className="gap-x-4">
          <DetailsLeftIcon className="m-0 rounded-full bg-accent-foreground p-4">
            <Icons.buildingColumns className="h-5 w-5 text-grey" />
          </DetailsLeftIcon>
          <DetailsLeftTexts>
            <Typography variant="h3">Get Payed Technologies</Typography>
          </DetailsLeftTexts>
        </DetailsLeft>
      </DetailsHeader>
      <Separator className="my-6 bg-input" />
      <Card className="rounded-xl border border-input pt-8 shadow-card-lighter">
        <div className="flex items-center justify-between">
          <CardHeader className="px-10 pb-6 pt-0">
            <CardTitle className="text-lg">Users</CardTitle>
            <CardDescription className="text-base font-medium text-grey-alternate">
              These are people part of your organization
            </CardDescription>
          </CardHeader>
          <div className="px-10">
            <Button rounded="lg" variant="secondary">
              Invite Member
            </Button>
          </div>
        </div>

        <CardContent className="p-0">
          {isLoading ? (
            <Spinner />
          ) : (
            <BasicDataTable
              kind="admin-team-members"
              data={teamMembers as AdminGetOrganizationMembers[]}
              columns={admin_organization_member_columns}
            />
          )}
        </CardContent>
      </Card>
    </AdminDashboardLayout>
  )
}
