import { useState } from "react"
import { getUsers } from "@/api/admin/user/get-users"
import { admin_users_columns } from "@/table-schemas/admin-users-schema"

import { useFilterOptions } from "@/hooks/useFilterOptions"
import { Button } from "@/components/ui/button"
import DataTable from "@/components/ui/data-table/DataTable"
import { Dialog, DialogTrigger } from "@/components/ui/dialog"
import AdminDashboardLayout from "@/components/admin/layouts/AdminDashboardLayout"
import { AddUserToOrganization } from "@/components/admin/modals/AddUserToOrganization"
import { Icons } from "@/components/icons"
import { AdminPageHeader } from "@/components/utility/PageHeaderContent"

const getExportFields = (kind: string) => {
  switch (kind) {
    case "admin-users":
      return [
        {
          key: "userName",
          label: "User Name",
          formatter: (_: any, row: any) =>
            `${row.firstName || ""} ${row.lastName || ""}`.trim(),
        },
        {
          key: "emailAddress",
          label: "Email",
          formatter: (value: string) => value || "N/A",
        },
        {
          key: "isActive",
          label: "Status",
          formatter: (value: boolean) =>
            value === true ? "Active" : "Inactive",
        },
        {
          key: "type",
          label: "Role",
          formatter: (value: string) => {
            if (!value) return "N/A"
            return value.charAt(0).toUpperCase() + value.slice(1)
          },
        },
        {
          key: "twoFaEnabled",
          label: "2FA",
          formatter: (value: boolean, row: any) => {
            if (value === true) {
              return row.twoFaVerified === true
                ? "Enabled & Verified"
                : "Enabled"
            }
            return "Disabled"
          },
        },
      ]
    default:
      return undefined
  }
}

export default function Users() {
  const { adminUserFilterOptions, setAdminUserFilterOptions } =
    useFilterOptions()
  const [addUserOpen, setAddUserOpen] = useState(false)
  return (
    <AdminDashboardLayout>
      <section className="mb-10">
        <AdminPageHeader title="Users" description="All users on CafeOne" />
      </section>
      <DataTable
        kind="admin-users"
        columns={admin_users_columns}
        setFilterOptions={setAdminUserFilterOptions}
        filterOptions={adminUserFilterOptions}
        fetchData={getUsers}
        queryKey={["admin", "users"]}
        searchKey="emailAddress"
        showExportBtn
        getExportFields={getExportFields}
      >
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
