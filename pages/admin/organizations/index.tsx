import { useState } from "react"
import { getOrganizations } from "@/api/admin/organization/get-organizations"
import { organization_columns } from "@/table-schemas/organization_schema"

import { useFilterOptions } from "@/hooks/useFilterOptions"
import { Button } from "@/components/ui/button"
import DataTable from "@/components/ui/data-table/DataTable"
import { Dialog, DialogTrigger } from "@/components/ui/dialog"
import AdminDashboardLayout from "@/components/admin/layouts/AdminDashboardLayout"
import { AddUserToOrganization } from "@/components/admin/modals/AddUserToOrganization"
import { Icons } from "@/components/icons"
import { AdminPageHeader } from "@/components/utility/PageHeaderContent"

export default function Organizations() {
  const { organizationFilterOptions, setOrganizationFilterOptions } =
    useFilterOptions()
  const [addUserOpen, setAddUserOpen] = useState(false)
  return (
    <AdminDashboardLayout>
      <section className="mb-10">
        <AdminPageHeader
          title="Organizations"
          description="All Organizations onboarded on CafeOne"
        />
      </section>
      <DataTable
        filterOptions={organizationFilterOptions}
        setFilterOptions={setOrganizationFilterOptions}
        fetchData={getOrganizations}
        kind="organization"
        queryKey={["admin", "organizations"]}
        columns={organization_columns}
        searchKey="name"
      >
        <Button
          className="ml-3 hidden items-center text-sm"
          variant="outline"
          rounded="lg"
        >
          <Icons.download className="mr-3 h-3 w-3" />
          Export All
        </Button>
        <Dialog open={addUserOpen} onOpenChange={setAddUserOpen}>
          <DialogTrigger asChild>
            <Button
              className="ml-3 flex items-center text-sm"
              variant="secondary"
              rounded="lg"
            >
              <Icons.plus className="mr-3 h-3 w-3" />
              Add a User
            </Button>
          </DialogTrigger>
          <AddUserToOrganization close={() => setAddUserOpen(false)} />
        </Dialog>
      </DataTable>
    </AdminDashboardLayout>
  )
}
