import { useState } from "react"
import { useGetWalletTransactionsQuery } from "@/api/wallet/get-wallet-transactions"
import { transaction_columns } from "@/table-schemas/transaction-schema"
import { Table } from "@tanstack/react-table"

import { Customer, Transaction } from "@/types/types"
import { cn } from "@/lib/utils"
import { useFilterOptions } from "@/hooks/useFilterOptions"
import BasicDataTable from "@/components/ui/data-table/basic-data-table"

import Spinner from "../Spinner"
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card"
import EmptyState from "../utility/EmptyState"
import Filter from "../utility/Filter"

interface CustomerTransactions {
  data: Customer
}
export default function CustomerTransactions({
  data: customer,
}: CustomerTransactions) {
  const { transactionFilterOptions, setTransactionFilterOptions } =
    useFilterOptions()
  const [table, _setTable] = useState<Table<Transaction>>()
  const { data: transactions, isLoading } = useGetWalletTransactionsQuery(
    customer?.userId as string
  )
  return (
    <section>
      <section className="mb-12">
        <Filter
          setFilterOptions={setTransactionFilterOptions}
          filterOptions={transactionFilterOptions}
          kind="transactions"
          table={table as Table<Transaction>}
          searchKey="customerName"
        />
      </section>

      <Card className="pt-8">
        {transactions?.data?.data?.length ? (
          <CardHeader className="pb-6 pt-0">
            <CardTitle>Transactions</CardTitle>
          </CardHeader>
        ) : null}
        <CardContent
          className={cn(
            "pb-12",
            transactions?.data?.data?.length ? "px-0" : "px-10"
          )}
        >
          {isLoading ? (
            <Spinner />
          ) : transactions?.data?.data?.length ? (
            <BasicDataTable
              kind="wallet-transaction"
              data={transactions?.data.data as Transaction[]}
              columns={transaction_columns}
              hasPagination
              total={transactions?.data?.totalRecords}
            />
          ) : (
            <EmptyState kind="wallet-transaction" />
          )}
        </CardContent>
      </Card>
    </section>
  )
}
