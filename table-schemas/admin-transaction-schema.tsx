import { ColumnDef } from "@tanstack/react-table"

import { AdminWalletTransaction } from "@/types/types"
import {
  badgeColorMapper,
  convertCurrency,
  formatDate,
  getCustomerName,
  removeMinus,
  removeUnderscore,
} from "@/lib/utils"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { Typography } from "@/components/Typography"
import AdminTransactionSchemaDropdown from "@/components/dropdown-menus/AdminTransactionSchemaDropdown"
import { Icons } from "@/components/icons"
import { PaymentMethodIcon } from "./transaction-schema"
import { Badge } from "@/components/ui/badge"

export const admin_transaction_columns: ColumnDef<AdminWalletTransaction>[] = [
  {
    header: "Date",
    cell: ({ row }) => {
      const transaction = row.original
      return (
        <div className="flex items-center gap-4">
          {false ? (
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Icons.circleInfo className="h-4 w-4 text-grey-alternate" />
                </TooltipTrigger>
                <TooltipContent>
                  <Typography>
                    A dispute was logged for this transaction
                  </Typography>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
          ) : null}
          <span>{formatDate(new Date(transaction.createdAt), "long")}</span>
        </div>
      )
    },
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
    header: "Amount",
    cell: ({ row }) => {
      const transaction = row.original
      return <span>{convertCurrency(+transaction.amount, true)}</span>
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

      return <Badge variant={badgeColorMapper(transaction.status)}>{transaction?.status}</Badge>
    },
  },
  {
    id: "actions",
    cell: ({ row }) => {
      const transaction = row.original

      return <AdminTransactionSchemaDropdown transaction={transaction} />
    },
  },
]
