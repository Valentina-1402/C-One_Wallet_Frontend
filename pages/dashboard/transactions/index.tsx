import { useContext } from "react"
import { useExportTransactions } from "@/api/transactions/export-transactions"
import { getOrganizationTransactions } from "@/api/transactions/get-organization-transactions"
import { OrganizationContext } from "@/context/OrganizationContext"
import { organization_transaction_columns } from "@/table-schemas/organization-transaction-schema"

import { useFilterOptions } from "@/hooks/useFilterOptions"
import { Button } from "@/components/ui/button"
import DataTable from "@/components/ui/data-table/DataTable"
import Spinner from "@/components/Spinner"
import { Typography } from "@/components/Typography"
import { Icons } from "@/components/icons"
import DashboardLayout from "@/components/layouts/DashboardLayout"
import { PageHeader } from "@/components/utility/PageHeaderContent"

export default function Transactions() {
  const { currentOrganization: organization } = useContext(OrganizationContext)
  const { exportTransactions, pdfRef, isLoading } = useExportTransactions(
    organization?.id as string
  )

  const { transactionFilterOptions, setTransactionFilterOptions } =
    useFilterOptions()
  return (
    <DashboardLayout header={<PageHeader title="Transactions" />}>
      <section className="mb-10">
        <Typography variant="h2" className="mb-3 text-primary-foreground">
          All Transactions
        </Typography>
        <Typography className="text-base text-primary-alternate">
          All existing transactions of attributed customers, wallets will be
          displayed here.
        </Typography>
      </section>
      {!organization?.id ? null : <DataTable
        kind="organization-transaction"
        columns={organization_transaction_columns}
        filterOptions={transactionFilterOptions}
        setFilterOptions={setTransactionFilterOptions}
        fetchData={getOrganizationTransactions}
        queryKey={["transactions", organization?.id as string]}
        queryId={organization?.id}
        searchKey="customerName"
      >
        <Button
          className="ml-3 flex items-center text-sm"
          variant="outline"
          rounded="lg"
          onClick={exportTransactions}
        >
          <Icons.download className="mr-3 h-3 w-3" />
          Export all
        </Button>
      </DataTable>}
      <a ref={pdfRef} style={{ display: "none" }} />
      {isLoading && <Spinner text="Preparing to export..." />}
    </DashboardLayout>
  )
}
