import { GetAdminWalletTransactionsResponse } from "@/api/admin/wallet/get-wallet-transactions"
import { ColumnDef } from "@tanstack/react-table"
import { format } from "date-fns"

import { AdminWalletTransaction, Transaction } from "@/types/types"
import {
  badgeColorMapper,
  convertCurrency,
  getCustomerName,
  removeUnderscore,
} from "@/lib/utils"
import { Badge } from "@/components/ui/badge"
import TransactionSchemaDropdown from "@/components/dropdown-menus/TransactionSchemaDropdown"

import { PaymentMethodIcon } from "./transaction-schema"

export const amountColor = (
  transaction: GetAdminWalletTransactionsResponse & AdminWalletTransaction
) => {
  if (transaction?.status === "pending") {
    return { color: "#71718e" }
  } else if (+transaction?.amount >= 0) {
    return { color: "#008375" }
  } else {
    return { color: "" }
  }
}

export const admin_wallet_transaction_columns: ColumnDef<GetAdminWalletTransactionsResponse>[] =
  [
    {
      header: "Date",
      accessorFn: (row) => format(new Date(row.createdAt), "PPP"),
    },
    {
      header: "To/From",
      cell: ({ row }) => {
        const transaction = row.original
        return (
          <span className="capitalize">{getCustomerName(transaction)}</span>
        )
      },
    },
    {
      header: "Amount",
      cell: ({ row }) => {
        const transaction = row.original
        return (
          <span style={amountColor(transaction)}>
            {convertCurrency(+transaction?.amount, true)}
          </span>
        )
      },
    },
    {
      header: "Payment Method",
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
      header: "Status",
      cell: ({ row }) => {
        const transaction = row.original

        return (
          <Badge variant={badgeColorMapper(transaction?.status)}>
            {transaction?.status}
          </Badge>
        )
      },
    },
    {
      id: "actions",
      cell: ({ row }) => {
        const transaction = row.original

        return (
          <TransactionSchemaDropdown
            transaction={
              transaction as Transaction & GetAdminWalletTransactionsResponse
            }
            kind="admin"
          />
        )
      },
    },
  ]
