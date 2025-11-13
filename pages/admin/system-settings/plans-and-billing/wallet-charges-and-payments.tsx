import { useState } from "react"
import {
  WalletCharges,
  useGetWalletCharges,
} from "@/api/admin/system-settings/get-wallet-charges"
import { wallet_charges_and_payments_columns } from "@/table-schemas/wallet-charges-and-payments-schema"

import BasicDataTable from "@/components/ui/data-table/basic-data-table"
import { Dialog } from "@/components/ui/dialog"
import Spinner from "@/components/Spinner"
import { Typography } from "@/components/Typography"
import AdminDashboardLayout from "@/components/admin/layouts/AdminDashboardLayout"
import UpdateTransferChanges from "@/components/admin/modals/UpdateTransferCharges"
import { SystemSettingsCardWithButton } from "@/components/admin/system-settings/SystemSettingsCard"
import { PageHeaderWithLink } from "@/components/utility/PageHeaderContent"

export default function WalletChargesAndPayments() {
  const { data: walletCharges, isLoading } = useGetWalletCharges()
  const [isUpdateTransferChargesOpen, setIsUpdateTransferChargesOpen] =
    useState(false)
  const items = [
    {
      title: "Transfer",
      defaultAmount: "50,000.00",
      description:
        "This is the default transfer amount charged across all organization",
      action: () => setIsUpdateTransferChargesOpen(true),
    },
    {
      title: "Bill Payment",
      defaultAmount: "50,000.00",
      description:
        "This is the default bill payment amount charged across all organization",
      action: () => setIsUpdateTransferChargesOpen(true),
    },
    {
      title: "NUBAN Inflows",
      defaultAmount: "50,000.00",
      description:
        "This is the default bill payment amount charged across all organization",
      action: () => setIsUpdateTransferChargesOpen(true),
    },
    {
      title: "POS Transaction",
      defaultAmount: "50,000.00",
      description:
        "This is the default bill payment amount charged across all organization",
      action: () => setIsUpdateTransferChargesOpen(true),
    },
  ]
  return (
    <AdminDashboardLayout>
      <section className="my-11">
        <PageHeaderWithLink
          href="/admin/system-settings/plans-and-billing"
          title="Back to system settings"
        />
      </section>
      <section className="mb-16">
        <div className="space-y-8">
          <Typography className="text-base font-semibold">
            Default Charges & Payments
          </Typography>
          <div className="space-y-4">
            {items.map((item) => (
              <SystemSettingsCardWithButton key={item.title} item={item} />
            ))}
          </div>
        </div>
      </section>
      <section className="space-y-8">
        <Typography className="text-base font-semibold">
          Wallet Charges & Payments per Organization
        </Typography>
        {isLoading ? (
          <Spinner />
        ) : (
          <BasicDataTable
            kind="admin-wallet-charges"
            data={walletCharges as WalletCharges[]}
            columns={wallet_charges_and_payments_columns}
          />
        )}
      </section>
      <Dialog
        open={isUpdateTransferChargesOpen}
        onOpenChange={setIsUpdateTransferChargesOpen}
      >
        <UpdateTransferChanges
          close={() => setIsUpdateTransferChargesOpen(false)}
        />
      </Dialog>
    </AdminDashboardLayout>
  )
}
