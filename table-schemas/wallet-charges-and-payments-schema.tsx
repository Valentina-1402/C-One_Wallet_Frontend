import { GetBillPayments } from "@/api/admin/bill-payment/get-bill-payments"
import { WalletCharges } from "@/api/admin/system-settings/get-wallet-charges"
import { ColumnDef } from "@tanstack/react-table"
import { cva } from "class-variance-authority"
import { format } from "date-fns"

import { cn, formatAmount } from "@/lib/utils"
import { WalletChargesAction } from "@/components/admin/system-settings/WalletChargesAction"

const statusColors = cva("", {
  variants: {
    color: {
      active: "text-black-alternate",
      inactive: "text-grey-alternate",
    },
  },
})

export const wallet_charges_and_payments_columns: ColumnDef<WalletCharges>[] = [
  {
    header: "Organization Name",
    accessorFn: (row) => row.organizationName,
  },
  {
    header: "Status",
    cell: ({ row }) => {
      const walletCharges = row.original
      return (
        <span
          className={cn(
            "capitalize",
            statusColors({ color: walletCharges.status })
          )}
        >
          {walletCharges.status}
        </span>
      )
    },
  },
  {
    header: "Transfer",
    accessorFn: (row) => formatAmount(row.transfer),
  },
  {
    header: "Bill Payment",
    accessorFn: (row) => formatAmount(row.billPayment),
  },
  {
    header: "POS Transaction",
    accessorFn: (row) => formatAmount(row.posTransaction),
  },
  {
    id: "actions",
    cell: ({ row }) => {
      return <WalletChargesAction />
    },
  },
]
