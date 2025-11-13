import { useGetNubanTransactions } from "@/api/admin/nuban/get-nuban-transactions"
import { nuban_columns } from "@/table-schemas/nuban-schema"

import { useFilterOptions } from "@/hooks/useFilterOptions"
import { Button } from "@/components/ui/button"
import DataTable from "@/components/ui/data-table/DataTable"
import Spinner from "@/components/Spinner"
import AdminDashboardLayout from "@/components/admin/layouts/AdminDashboardLayout"
import { Icons } from "@/components/icons"
import Filter from "@/components/utility/Filter"
import { AdminPageHeader } from "@/components/utility/PageHeaderContent"

export default function Nuban() {
  const { organizationFilterOptions, setOrganizationFilterOptions } =
    useFilterOptions()
  const { data: nuban, isLoading } = useGetNubanTransactions()
  return (
    <AdminDashboardLayout>
      <section className="mb-10">
        <AdminPageHeader
          title="Nuban"
          description="All customer bank transfers initiated across all organizations on CafeOne"
        />
      </section>
      {/* <section className="mb-12">
        <Filter
          setFilterOptions={setOrganizationFilterOptions}
          filterOptions={organizationFilterOptions}
          kind="nuban transactions"
        >
          <Button
            className="ml-3 flex items-center text-sm"
            variant="outline"
            rounded="lg"
          >
            <Icons.download className="mr-3 h-3 w-3" />
            Export All
          </Button>
        </Filter>
      </section>
      {isLoading ? (
        <Spinner />
      ) : (
        <DataTable kind="admin-nuban" data={nuban} columns={nuban_columns} />
      )} */}
    </AdminDashboardLayout>
  )
}
