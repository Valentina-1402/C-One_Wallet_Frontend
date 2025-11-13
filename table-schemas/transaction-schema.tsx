import { ColumnDef } from "@tanstack/react-table"
import { format } from "date-fns"
import { LucideProps } from "lucide-react"

import { Transaction } from "@/types/types"
import { convertCurrency, formatAmount, getCustomerName, removeUnderscore } from "@/lib/utils"
import { Icons } from "@/components/icons"

export const PaymentMethodIcon = {
  bank_transfer: (props: LucideProps) => (
    <Icons.buildingColumns className="mr-3 h-4 w-4 text-grey" {...props} />
  ),
  card: (props: LucideProps) => (
    <Icons.creditCard
      className="mr-3 h-4 w-[18px] text-orange-alternate"
      {...props}
    />
  ),
  pos: (props: LucideProps) => (
    <Icons.terminal className="mr-3 h-4 w-5 text-grey" {...props} />
  ),
  wallet_to_wallet: (props: LucideProps) => (
    <Icons.transactions className="mr-3 h-4 w-4 text-grey" {...props} />
  ),
}

export const amountColor = (transaction: Transaction) => {
  if (transaction?.status === "pending") {
    return { color: "#71718e" }
  } else if (transaction?.amount >= 0) {
    return { color: "#008375" }
  } else {
    return { color: "" }
  }
}

export const transaction_columns: ColumnDef<Transaction>[] = [
  {
    accessorKey: "createdAt",
    header: "Date",
    accessorFn: (row) => format(new Date(row.createdAt), "PPP"),
  },
  {
    accessorKey: "customerName",
    header: "To/From",
    cell: ({ row }) => {
      const transaction = row.original
      return <span className="capitalize">{getCustomerName(transaction)}</span>
    },
  },
  {
    accessorKey: "amount",
    header: "Amount",
    cell: ({ row }) => {
      const transaction = row.original
      return (
        <span style={amountColor(transaction)}>
          {convertCurrency(+transaction?.amount)}
        </span>
      )
    },
  },
  {
    accessorKey: "paymentMethod",
    header: "Payment Method",
    cell: ({ row }) => {
      const transaction = row.original
      const IconComponent = PaymentMethodIcon[transaction.paymentMethod]
      return (
        <span className="flex items-center capitalize">
          {transaction?.paymentMethod ?<IconComponent /> : null}
          {removeUnderscore(transaction.paymentMethod)}
        </span>
      )
    },
  },
]
