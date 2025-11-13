import { useState } from "react"
import {
  WalletTier,
  useGetWalletTiers,
} from "@/api/admin/system-settings/get-wallet-tiers"

import { Button } from "@/components/ui/button"
import { Dialog } from "@/components/ui/dialog"
import Spinner from "@/components/Spinner"
import { Typography } from "@/components/Typography"
import AdminDashboardLayout from "@/components/admin/layouts/AdminDashboardLayout"
import AddWalletTier from "@/components/admin/modals/AddWalletTier"
import { WalletTierCard } from "@/components/admin/system-settings/WalletTierCard"
import { Icons } from "@/components/icons"
import { PageHeaderWithLink } from "@/components/utility/PageHeaderContent"

export default function WalletTiers() {
  const { data: walletTiers, isLoading } = useGetWalletTiers()
  const [isAddWalletTierOpen, setIsAddWalletTierOpen] = useState(false)

  return (
    <AdminDashboardLayout>
      <section className="my-11">
        <PageHeaderWithLink
          href="/admin/system-settings/configuration"
          title="Back to system settings"
        />
      </section>
      <section className="mb-16 space-y-10">
        <div className="flex items-center justify-between">
          <Typography variant="h3">Wallet Tiers</Typography>
          <Button
            className="flex items-center text-sm"
            variant="secondary"
            rounded="lg"
            onClick={() => setIsAddWalletTierOpen(true)}
          >
            <Icons.plus className="mr-3 h-3 w-3" />
            Add Wallet Tier
          </Button>
        </div>
        {isLoading ? (
          <Spinner />
        ) : (
          <WalletTierCard items={walletTiers as WalletTier[]} />
        )}
      </section>
      <Dialog open={isAddWalletTierOpen} onOpenChange={setIsAddWalletTierOpen}>
        <AddWalletTier close={() => setIsAddWalletTierOpen(false)} />
      </Dialog>
    </AdminDashboardLayout>
  )
}
