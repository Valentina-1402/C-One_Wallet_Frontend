import { useRouter } from "next/router"
import { admin_wallet_transaction_columns } from "@/table-schemas/admin-wallet-transactions-schema"

import { cn } from "@/lib/utils"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import DataTable from "@/components/ui/data-table/DataTable"
import AdminDashboardLayout from "@/components/admin/layouts/AdminDashboardLayout"
import { PageHeaderWithLink } from "@/components/utility/PageHeaderContent"
import { getAdminWalletTransactions } from "@/api/admin/wallet/get-wallet-transactions"

export default function WalletTransactions() {
  const router = useRouter()
  const { id } = router.query
  
  return (
    <AdminDashboardLayout>
      <section className="my-11">
        <PageHeaderWithLink
          href={`/admin/wallets/${id}`}
          title="Back to Wallet"
        />
      </section>
      <section>
        <Card className="pt-8">
          <CardHeader className="px-5 pb-6 pt-0">
            <CardTitle>All Transactions</CardTitle>
          </CardHeader>
          <CardContent
            className={cn(
              "px-0 pb-3",
            )}
          >
              {!id ? null : <DataTable
                kind="admin-wallet-transaction"
                columns={admin_wallet_transaction_columns}
                setFilterOptions={() => {}}
                filterOptions={[]}
                fetchData={getAdminWalletTransactions}
                queryId={id as string} 
                queryKey={["admin", "wallets"]}
                searchKey="accountName"
                showToolbar={false}
                showPagination={false}
              />}
          </CardContent>
        </Card>
      </section>
    </AdminDashboardLayout>
  )
}
