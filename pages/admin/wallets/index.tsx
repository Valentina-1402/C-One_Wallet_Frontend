import { getAllWallets } from "@/api/admin/wallet/get-all-wallets"
import { admin_wallet_columns } from "@/table-schemas/admin-wallet-schema"

import { useFilterOptions } from "@/hooks/useFilterOptions"
import { Button } from "@/components/ui/button"
import DataTable from "@/components/ui/data-table/DataTable"
import AdminDashboardLayout from "@/components/admin/layouts/AdminDashboardLayout"
import { WalletChartCard } from "@/components/admin/wallet/WalletChartCard"
import { WalletOverviewCard } from "@/components/admin/wallet/WalletOverviewCard"
import { Icons } from "@/components/icons"
import { AdminPageHeader } from "@/components/utility/PageHeaderContent"

export default function Wallets() {
  const { walletFilterOptions, setWalletFilterOptions } = useFilterOptions()
  return (
    <AdminDashboardLayout>
      <section className="mb-10">
        <AdminPageHeader
          title="Accounts/Wallets"
          description="All customer wallets created across all organizations on CafeOne"
        />
      </section>
      <section className="mt-10 hidden">
        <div className="grid grid-cols-2 gap-4">
          <WalletOverviewCard />
          <WalletChartCard />
        </div>
      </section>
      <DataTable
        kind="admin-wallets"
        columns={admin_wallet_columns}
        setFilterOptions={setWalletFilterOptions}
        filterOptions={walletFilterOptions}
        fetchData={getAllWallets}
        queryKey={["admin", "wallets"]}
        searchKey="accountName"
      >
        <Button
          className="ml-3 flex items-center text-sm"
          variant="outline"
          rounded="lg"
        >
          <Icons.download className="mr-3 h-3 w-3" />
          Export All
        </Button>
      </DataTable>
    </AdminDashboardLayout>
  )
}
