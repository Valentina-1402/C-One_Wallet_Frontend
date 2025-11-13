import { useExportTransactions } from "@/api/admin/transaction/export-transactions"
import { getTransactions } from "@/api/admin/transaction/get-transactions"
import { admin_transaction_columns } from "@/table-schemas/admin-transaction-schema"

import { useFilterOptions } from "@/hooks/useFilterOptions"
import { Button } from "@/components/ui/button"
import DataTable from "@/components/ui/data-table/DataTable"
import Spinner from "@/components/Spinner"
import AdminDashboardLayout from "@/components/admin/layouts/AdminDashboardLayout"
import { Icons } from "@/components/icons"
import { AdminPageHeader } from "@/components/utility/PageHeaderContent"

export default function Transactions() {
  const { transactionFilterOptions, setTransactionFilterOptions } =
    useFilterOptions()
  const { exportTransactions, pdfRef, isLoading } = useExportTransactions()
  return (
    <AdminDashboardLayout>
      <section className="mb-10">
        <AdminPageHeader
          title="Transactions"
          description="All customer transactions initiated across all organizations on CafeOne"
        />
      </section>
      <DataTable
        filterOptions={transactionFilterOptions}
        setFilterOptions={setTransactionFilterOptions}
        queryKey={["admin", "transactions"]}
        searchKey="customerName"
        kind="admin-transactions"
        fetchData={getTransactions}
        columns={admin_transaction_columns}
      >
        <Button
          className="ml-3 flex items-center text-sm"
          variant="outline"
          rounded="lg"
          onClick={exportTransactions}
        >
          <Icons.download className="mr-3 h-3 w-3" />
          Export All
        </Button>
      </DataTable>
      <a ref={pdfRef} style={{ display: "none" }} />
      {isLoading && <Spinner text="Preparing to export..." />}
    </AdminDashboardLayout>
  )
}
