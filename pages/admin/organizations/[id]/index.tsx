import { useState } from "react"
import { useRouter } from "next/router"
import { useGetOrganizationById } from "@/api/admin/organization/get-organization-by-id"
import { useGetOrganizationMembers } from "@/api/admin/organization/get-organization-members"
import { admin_organization_member_columns } from "@/table-schemas/admin-organization-members-schema"
import { renderOrganizationStatus } from "@/table-schemas/organization_schema"

import {
  AdminGetOrganizationMembers,
  AdminOrganizations,
  VerificationStatus,
} from "@/types/types"
import usePagination from "@/hooks/usePagination"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import BasicDataTable from "@/components/ui/data-table/basic-data-table"
import { Dialog, DialogTrigger } from "@/components/ui/dialog"
import Spinner from "@/components/Spinner"
import { Typography } from "@/components/Typography"
import AdminDashboardLayout from "@/components/admin/layouts/AdminDashboardLayout"
import { AddUserToOrganization } from "@/components/admin/modals/AddUserToOrganization"
import { OrganizationDetailsCard } from "@/components/admin/organization/OrganizationDetailsCard"
import { OrganizationInformation } from "@/components/admin/organization/OrganizationInformation"
import { VerifyKycDropdown } from "@/components/dropdown-menus/VerifyKycDropdown"
import { Icons } from "@/components/icons"
import {
  DetailsHeader,
  DetailsLeft,
  DetailsLeftIcon,
  DetailsLeftTexts,
  DetailsRight,
} from "@/components/layouts/DetailsHeader"
import { PageHeaderWithLink } from "@/components/utility/PageHeaderContent"

export default function Organization() {
  const { pageIndex, pageSize } = usePagination()
  const router = useRouter()
  const [isOpen, setIsOpen] = useState(false)
  const { id } = router.query
  const { data: organization, isLoading } = useGetOrganizationById(id as string)
  const { data: members, isLoading: fetchingMembers } =
    useGetOrganizationMembers({
      organizationId: id as string,
      fetchDataOptions: { pageIndex, pageSize },
    })
  return (
    <AdminDashboardLayout>
      {isLoading && <Spinner />}
      <section className="my-11">
        <PageHeaderWithLink
          href="/admin/organizations"
          title="Back to all organizations"
        />
      </section>
      <DetailsHeader className="mb-[58px]">
        <DetailsLeft>
          <DetailsLeftIcon className="rounded-full bg-accent-foreground">
            <Icons.buildings className="h-7 w-7 text-grey" />
          </DetailsLeftIcon>
          <DetailsLeftTexts>
            <Typography variant="h2">{organization?.data?.name}</Typography>
            <Typography className="mt-1 flex items-center gap-2 text-sm text-grey-alternate">
              KYC Status{" "}
              {renderOrganizationStatus(
                organization?.data?.verificationStatus as VerificationStatus
              )}
            </Typography>
          </DetailsLeftTexts>
        </DetailsLeft>
        <DetailsRight className="items-center">
          <VerifyKycDropdown
            organization={organization?.data as AdminOrganizations}
          />
        </DetailsRight>
      </DetailsHeader>
      <section className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <OrganizationInformation
          organization={organization?.data as AdminOrganizations}
        />
        <div className="grid grid-rows-3 gap-4">
          <OrganizationDetailsCard
            label="Total Transactions"
            path="#"
            value="-"
          />
          <OrganizationDetailsCard
            label="No. of Wallets Owned"
            path="#"
            value={organization?.data?.noOfWallets.toString() ?? "-"}
          />
          <OrganizationDetailsCard
            label="No. of Debit Cards Owned"
            path="#"
            value={organization?.data?.noDebitCardsOwned.toString() ?? "-"}
          />
        </div>
        <div className="grid grid-rows-3 gap-4">
          <OrganizationDetailsCard
            className="hidden"
            label="Total Bill Payment"
            path="#"
            value="N800,000.00"
          />
          <OrganizationDetailsCard
            label="No of Nuban Created"
            path="#"
            value={organization?.data?.noOfWallets.toString() ?? "-"}
          />
          <OrganizationDetailsCard
            className="hidden"
            label="No. of POS owned"
            path="#"
            value="89"
          />
        </div>
      </section>
      <section className="mt-6">
        <Card className="pt-8">
          <CardHeader className="px-10 pb-6 pt-0">
            <CardTitle>All Users</CardTitle>
          </CardHeader>
          <CardContent className="p-0 pb-12">
            {fetchingMembers ? (
              <Spinner />
            ) : (
              <BasicDataTable
                kind="admin-organization-members"
                data={members?.data?.data as AdminGetOrganizationMembers[]}
                columns={admin_organization_member_columns}
              />
            )}
            {members?.data?.data.length ? (
              <Dialog open={isOpen} onOpenChange={setIsOpen}>
                <DialogTrigger asChild>
                  <div className="mt-6 flex cursor-pointer items-center px-10">
                    <div className="mr-3 flex h-7 w-7 items-center justify-center rounded-full bg-stepper p-[9px]">
                      <Icons.plus className="h-3 w-3 text-primary-alternate" />
                    </div>
                    <Typography className="text-sm text-grey-alternate">
                      Add a New User
                    </Typography>
                  </div>
                </DialogTrigger>
                <AddUserToOrganization
                  close={() => setIsOpen(false)}
                  data={organization?.data}
                />
              </Dialog>
            ) : null}
          </CardContent>
        </Card>
      </section>
    </AdminDashboardLayout>
  )
}
