import { ColumnDef } from "@tanstack/react-table"
import { format } from "date-fns"

import { AdminWalletTransaction } from "@/types/types"
import { formatAmount, removeUnderscore } from "@/lib/utils"

import { amountColor } from "./admin-wallet-transactions-schema"
import { PaymentMethodIcon } from "./transaction-schema"

export const card_transaction_columns: ColumnDef<AdminWalletTransaction>[] = [
  {
    header: "Date",
    cell: ({ row }) => {
      const transaction = row.original
      return <span>{format(new Date(transaction.createdAt), "PPP")}</span>
    },
  },
  {
    header: "To/From",
    cell: ({ row }) => {
      const transaction = row.original
      return <span className="capitalize">{transaction.customerName}</span>
    },
  },
  {
    header: "Amount",
    cell: ({ row }) => {
      const transaction = row.original
      return (
        <span style={amountColor(transaction)}>
          {formatAmount(+transaction.amount)}
        </span>
      )
    },
  },
  {
    header: "Description",
    cell: ({ row }) => {
      const transaction = row.original
      const IconComponent = PaymentMethodIcon[transaction.paymentMethod]
      return (
        <span className="flex items-center capitalize">
          {transaction?.paymentMethod ? <IconComponent /> : null}
          {removeUnderscore(transaction.paymentMethod)}
        </span>
      )
    },
  },
  {
    header: "Reference Id",
    cell: ({ row }) => {
      const transaction = row.original
      return <span>#87979979797</span>
    },
  },
]
