import { getCustomers } from "@/api/admin/customer/get-customers"
import { customer_columns } from "@/table-schemas/customer-schema"

import { useFilterOptions } from "@/hooks/useFilterOptions"
import DataTable from "@/components/ui/data-table/DataTable"
import AdminDashboardLayout from "@/components/admin/layouts/AdminDashboardLayout"
import { AdminPageHeader } from "@/components/utility/PageHeaderContent"

const getExportFields = (kind: string) => {
  switch (kind) {
    case "admin-customers":
      return [
        { key: "firstName", label: "First Name" },
        { key: "lastName", label: "Last Name" },
        {
          key: "fullName",
          label: "Customer Name",
          formatter: (_: any, row: any) =>
            `${row.firstName || ""} ${row.lastName || ""}`.trim(),
        },
        {
          key: "organization.name",
          label: "Associated Organization",
        },
        { key: "email", label: "Customer Email" },
        {
          key: "phoneNumber",
          label: "Phone Number",
          formatter: (value: any, row: any) => {
            if (row.phone) {
              return `${row.phone.phoneCountryCode || ""}${
                row.phone.phoneNumber || ""
              }`
            }
            return value || ""
          },
        },
        { key: "tier", label: "Tier" },
      ]

    default:
      return undefined
  }
}

export default function Customers() {
  const { customerFilterOptions, setCustomerFilterOptions } = useFilterOptions()

  return (
    <AdminDashboardLayout>
      <section className="mb-10">
        <AdminPageHeader
          title="Customers"
          description="All customers onboarded across all organizations on CafeOne"
        />
      </section>
      <DataTable
        kind="admin-customers"
        columns={customer_columns}
        filterOptions={customerFilterOptions}
        setFilterOptions={setCustomerFilterOptions}
        fetchData={getCustomers}
        queryKey={["admin", "customers"]}
        searchKey="email"
        showExportBtn
        getExportFields={getExportFields}
      ></DataTable>
    </AdminDashboardLayout>
  )
}
