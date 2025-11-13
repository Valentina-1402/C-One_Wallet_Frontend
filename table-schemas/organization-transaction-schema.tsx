import { ColumnDef } from "@tanstack/react-table"
import { format } from "date-fns"

import { AdminWalletTransaction, Transaction } from "@/types/types"
import { badgeColorMapper, convertCurrency, formatAmount, getCustomerName, removeUnderscore } from "@/lib/utils"
import { Typography } from "@/components/Typography"
import TransactionSchemaDropdown from "@/components/dropdown-menus/TransactionSchemaDropdown"

import { PaymentMethodIcon, amountColor } from "./transaction-schema"
import { Badge } from "@/components/ui/badge"

export const renderStatus = (status: string) => {
  switch (status) {
    case "failed":
      return (
        <Typography className="text-red-foreground underline">
          Failed
        </Typography>
      )
    case "pending":
      return <Typography className="text-accent">Pending...</Typography>
    case "successful":
      return <Typography className="text-success">Successful</Typography>
    default:
      return null
  }
}

export const organization_transaction_columns: ColumnDef<Transaction>[] = [
  {
    accessorKey: "createdAt",
    header: "Date",
    accessorFn: (row) => format(new Date(row.createdAt), "PPP"),
  },
  {
    accessorKey: "customerName",
    header: "Customer",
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
          {transaction?.paymentMethod ? <IconComponent /> : null}
          {removeUnderscore(transaction?.paymentMethod)}
        </span>
      )
    },
  },
  {
    accessorKey: "status",
    id: "status",
    cell: ({ row }) => {
      const transaction = row.original

      return <Badge variant={badgeColorMapper(transaction?.status)}>{transaction?.status}</Badge>
    },
  },
  {
    id: "actions",
    cell: ({ row }) => {
      const transaction = row.original

      return (
        <TransactionSchemaDropdown
          transaction={transaction as Transaction & AdminWalletTransaction}
        />
      )
    },
  },
]
